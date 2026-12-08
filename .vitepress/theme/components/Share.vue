<script lang="ts" setup>
import { useClipboard } from '@vueuse/core'
import { useData, useRoute } from 'vitepress'
import { computed } from 'vue'

// 短链由 scripts/shortlinks.ts 生成：每篇文档一个稳定编号，站点根目录的 vercel.json
// 把 /n/<编号> 重写到真实页面。原来的 Hyphen + /to/* 依赖 Netlify Function，
// 迁到 Vercel 后那条路是断的，这里改成自建的短链。
const { page } = useData()
const route = useRoute()

const shortId = computed(() => {
  const fm = page.value.frontmatter as { shortId?: number } | undefined
  return fm?.shortId
})

const { copy, copied: shareSuccess } = useClipboard()

function copyShareLink() {
  if (typeof window === 'undefined')
    return
  const id = shortId.value
  const url = id
    ? `${window.location.origin}/n/${id}`
    : `${window.location.origin}${route.path}`
  copy(url)
}
</script>

<template>
  <button
    h-full ws-nowrap px3 text-sm font-medium
    text="$vp-c-text-1"
    :class="[
      shareSuccess ? '!text-green-400' : '',
      'hover:sm:text-$vp-c-brand',
    ]"
    :disabled="shareSuccess"
    @click="copyShareLink()"
  >
    <Transition
      mode="out-in"
      enter-active-class="transition-all duration-250 ease-out"
      leave-active-class="transition-all duration-250 ease-out"
      enter-from-class="transform translate-y-30px opacity-0"
      leave-to-class="transform translate-y--30px opacity-0"
      enter-to-class="opacity-100"
      leave-from-class="opacity-100"
    >
      <span v-if="shareSuccess" flex items-center space-x-1>
        <span class="i-octicon:checkbox-16" />
        <span>已复制短链</span>
      </span>
      <span v-else flex items-center space-x-1>
        <span class="i-octicon:share-16" />
        <span>复制短链</span>
      </span>
    </Transition>
  </button>
  <div class="bg-$vp-c-divider-light" mx2 block h-24px w-1px md:hidden />
</template>
