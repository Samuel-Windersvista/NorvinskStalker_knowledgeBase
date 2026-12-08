#!/usr/bin/env tsx
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'fs-extra'
import fg from 'fast-glob'

export const DIR_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const DIR_VITEPRESS = resolve(DIR_ROOT, '.vitepress')
export const SHORTLINKS_FILE = join(DIR_VITEPRESS, 'shortlinks.json')
export const VERCEL_FILE = join(DIR_ROOT, 'vercel.json')

// 参与短链的目录：知识库正文 + 同人 + 根目录页面
const SCAN_GLOBS = ['笔记/**/*.md', 'fiction/**/*.md', '*.md']
const IGNORE = ['node_modules/**', 'docs/**', '.vitepress/**', '_*']

interface ShortlinkEntry {
  id: number
  path: string
}

async function listDocs(): Promise<string[]> {
  const files = await fg(SCAN_GLOBS, {
    cwd: DIR_ROOT,
    onlyFiles: true,
    ignore: IGNORE,
  })
  files.sort()
  return files
}

async function loadRegistry(): Promise<Record<string, number>> {
  if (!(await fs.pathExists(SHORTLINKS_FILE)))
    return {}
  const raw = await fs.readJSON(SHORTLINKS_FILE)
  // 兼容两种存储：{ "路径": 12 } 或 { "路径": { id, path } }
  const out: Record<string, number> = {}
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'number')
      out[key] = value
    else if (value && typeof value === 'object' && typeof (value as ShortlinkEntry).id === 'number')
      out[key] = (value as ShortlinkEntry).id
  }
  return out
}

function encodeRoute(mdPath: string): string {
  const route = `${mdPath.replace(/\.md$/u, '.html')}`
  // 逐段严格编码：Vercel 的 destination 里如果出现 ( ) 之类未编码的保留字符，
  // 会被当成 path-to-regexp 的可选分组而报 invalid-route-destination-segment。
  const encoded = route
    .split('/')
    .map(segment => encodeURIComponent(segment).replace(/[!'()*]/gu, ch => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`))
    .join('/')
  return `/${encoded}`
}

export async function updateShortlinks(): Promise<void> {
  const docs = await listDocs()
  const registry = await loadRegistry()

  let nextId = 1 + Math.max(0, ...Object.values(registry))
  const added: string[] = []
  for (const doc of docs) {
    if (registry[doc] === undefined) {
      registry[doc] = nextId++
      added.push(`${registry[doc]} <- ${doc}`)
    }
  }

  // 已删除的文件保留 id，防止复用；但不再出现在 vercel.json 里
  const sorted: Record<string, number> = {}
  for (const key of Object.keys(registry).sort())
    sorted[key] = registry[key]
  await fs.writeJSON(SHORTLINKS_FILE, sorted, { spaces: 2 })

  const rewrites = docs
    .filter(doc => registry[doc] !== undefined)
    .map(doc => ({
      source: `/n/${registry[doc]}`,
      destination: encodeRoute(doc),
    }))

  const vercelConfig = {
    rewrites,
  }
  await fs.writeJSON(VERCEL_FILE, vercelConfig, { spaces: 2 })

  const missing = docs.filter(doc => registry[doc] === undefined)
  console.warn(
    `[shortlinks] ${docs.length} 篇文档，新增 ${added.length} 条短链，共 ${rewrites.length} 条重写规则`,
  )
  if (added.length)
    console.warn(`[shortlinks] 新增：\n  ${added.join('\n  ')}`)
  if (missing.length)
    console.warn(`[shortlinks] 未分配短链：\n  ${missing.join('\n  ')}`)
}

if (process.argv[1] && process.argv[1].endsWith('shortlinks.ts')) {
  updateShortlinks().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
