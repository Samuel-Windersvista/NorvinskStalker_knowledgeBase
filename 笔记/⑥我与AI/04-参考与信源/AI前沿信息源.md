# AI 研发与应用前沿信息源清单

> 目标：让智能体持续捕捉 AI 研发与应用前沿信号，优先接入官方发布页、代码仓库 Release 流和技术报告，而不是依赖二手解读。  
> 原则：官方源优先；RSS / Atom 优先；GitHub Releases 作为隐藏一手富矿；社区与中文媒体用于交叉验证，不作为第一落点。

---

## 目录

- [一、前沿模型实验室](#一前沿模型实验室)
- [二、巨头与基础设施层](#二巨头与基础设施层)
- [三、Harness / 推理与 Agent 框架](#三harness--推理与-agent-框架)
- [四、聚合与社区信号](#四聚合与社区信号)
- [五、中文渠道](#五中文渠道)
- [六、智能体采集策略](#六智能体采集策略)
- [七、实现关键取舍](#七实现关键取舍)
- [八、信源优先级汇总表](#八信源优先级汇总表)

---

## 一、前沿模型实验室

这一层回答“模型能力边界在哪里”，优先级最高。

### OpenAI

- 官方 News RSS：`https://openai.com/news/rss.xml`
  - 旧 `blog/rss.xml` 会重定向，仍可用。
- Research 页面：`https://openai.com/research/`
  - o 系列、Deep Research 等方法的首发地。
- Codex releases Atom：`https://github.com/openai/codex/releases.atom`
  - 适合捕捉编码 Agent 的工程进展。

### Anthropic

- Anthropic 没有官方 RSS，需要走 sitemap diff：
  - `https://www.anthropic.com/sitemap.xml`
  - 过滤 `/news/` 路径，从 `<title>` 和 `og:description` 提取摘要。
- Engineering 博客社区维护 feed：
  - `https://raw.githubusercontent.com/conoro/anthropic-engineering-rss-feed/main/anthropic_engineering_rss.xml`
  - 标注：社区维护源，需核对官方页面。
  - 内容偏 Agent、Claude Code、上下文工程等一手工程实践。

### Google DeepMind / Google AI

- DeepMind Blog RSS：`https://deepmind.google/blog/rss.xml`
- Google AI Blog RSS：`https://blog.google/technology/ai/rss/`
- Google Research RSS：`https://research.google/blog/rss/`
  - 偏系统与基础研究。

### DeepSeek

DeepSeek 不走传统博客，核心第一手源是 GitHub 仓库 + 技术报告 PDF + API Change Log。

- GitHub 组织：`https://github.com/deepseek-ai`
  - 各模型仓库的 `README` 和 releases 是发布主阵地。
- API News：`https://api-docs.deepseek.com/news`
  - 用于捕捉 API 侧变更。
- 聚合仓库可辅助整理技术报告，例如 `awesome-deepseek` 中收录的 V3 Technical Report 等。
  - 标注：聚合仓库为辅助源，技术结论需回到官方技术报告核对。

### Meta AI (FAIR)

- 官方新闻 RSS：`https://about.fb.com/feed/`
- Meta AI Blog：`https://ai.meta.com/blog/`
- Meta AI Research：`https://ai.meta.com/research/`
  - Llama 系列和开源工具的一手页面。
- 工程博客 RSS：`https://engineering.fb.com/feed/`
  - 可再按 `/category/ai-research/` 过滤。

### Mistral / xAI / Qwen 等

- Mistral：
  - News RSS：`https://mistral.ai/news/rss`
  - 无 RSS 时可用 sitemap：`https://mistral.ai/sitemap.xml`，过滤 `/news/`。
- xAI：
  - 没有官方 RSS。
  - `https://x.ai/news` 是唯一官方公告页。
  - 需要容忍反爬限制，适合低频轮询或作为辅助源。
- Qwen：
  - sitemap：`https://qwenlm.github.io/en/sitemap.xml`，过滤 `/blog/`。
  - `https://qwen.ai/research`
  - 博客存档质量较高。

---

## 二、巨头与基础设施层

这一层决定“模型怎么跑起来、成本怎么降、Agent 怎么落地”。

### NVIDIA

- AI Blog RSS：`https://blogs.nvidia.com/feed/`
  - 偏硬件与软件 AI 发布。
- Developer Blog：`https://developer.nvidia.com/blog/feed`
  - 推理、kernel、TensorRT-LLM 的系统工程一手来源。
- TensorRT-LLM 专项 feed：
  - `https://developer.nvidia.com/blog/tag/tensorrtllm/feed/`

### Microsoft Research

- Blog RSS：`https://www.microsoft.com/en-us/research/blog/feed/`
  - Phi 小模型、系统与理论内容较多。

### AWS Machine Learning

- RSS：`https://aws.amazon.com/blogs/machine-learning/feed/`
  - SageMaker 与云上 ML 实践。

### Hugging Face

- Blog RSS：`https://huggingface.co/blog/feed.xml`
  - 开源复现、训练/推理实操的核心来源。
- Transformers Releases Atom：
  - `https://github.com/huggingface/transformers/releases.atom`

---

## 三、Harness / 推理与 Agent 框架

这一层是“应用侧 harness 团队”的一手动态，很多生产问题首先在 GitHub Release 和官方博客中暴露。

### LangChain / LangGraph

- LangChain Blog RSS：`https://www.langchain.com/blog/rss.xml`
- LangGraph releases Atom：`https://github.com/langchain-ai/langgraph/releases.atom`
  - 用于追踪编排层变更。

### LlamaIndex

- Releases Atom：`https://github.com/run-llama/llama_index/releases.atom`
  - RAG 检索增强的关键更新多在此。

### vLLM

- Blog：`https://vllm-project.github.io`
- GitHub：`https://github.com/vllm-project/vllm`
  - 推理吞吐和显存优化的第一手实践。

### SGLang / llama.cpp / LiteLLM 等

- 与 vLLM、TensorRT-LLM 一样，生产问题、KV cache、调度策略的讨论和修复往往优先出现在 GitHub issues / releases，而不是博客。
- 智能体可订阅各仓库的 releases Atom 作为轻量信号。
- 建议维护一个仓库列表，按 releases Atom 统一轮询，例如：
  - `https://github.com/<org>/<repo>/releases.atom`

### AI 编码工具

- Cursor Changelog RSS：`https://cursor.com/changelog/rss.xml`
- GitHub Copilot Changelog：`https://github.blog/changelog/label/copilot/feed/`
- Claude Code / Codex 等工具的发布同样优先走 GitHub releases 或平台 release notes，适合作为应用层信号补充。

---

## 四、聚合与社区信号

官方源覆盖“已经发布的东西”；社区信号覆盖“正在被试用、被争论、被复现的东西”。两者互补。

### arXiv

- API 按分类拉取：`cs.AI`、`cs.LG`、`cs.CL`、`cs.CV`。
- 适合做每日新论文摘要。
- 注意 arXiv 有速率限制，智能体应控制轮询频率，不要高频拉取全量。

### Hacker News

- 官方 Firebase API + Algolia 搜索 API：`https://hn.algolia.com/api`
- 可以按关键词过滤 AI 相关高热度帖子，并读取评论线程。
- 评论里常出现“我们在生产里试过”的真实信号。
- `Show HN` 适合捕捉个人和小团队刚刚 ship 出来的 AI 工具。

### GitHub Trending

- 可按 topic、stars、近期活跃度筛选 AI 仓库。
- 适合捕捉“工程师正在实际构建什么”。

### Lobste.rs

- 信噪比较低的 curated 技术社区。
- 可作为 Hacker News 的补充，过滤算法推荐带来的噪音。

---

## 五、中文渠道

中文 AI 媒体适合做事件确认和语境补充，但不应作为智能体的首发信号源。

- 机器之心
  - 偏学术报道和技术解读。
  - 顶会论文跟踪速度和覆盖面在中文媒体中靠前，适合补充论文脉络。
- 量子位
  - 对行业事件反应快。
  - 适合快速确认某发布是否已被广泛关注。
- 新智元
  - 更聚焦大公司要闻和行业重磅事件。

配置建议：

- 如果智能体需要中文摘要层，可以优先抓取这三家的 RSS。
- 配置上应设为低优先级、去重后使用，避免二手信息覆盖一手信号。

---

## 六、智能体采集策略

如果目标是“定期收集并解读到应用”，建议按优先级分层配置，而不是平铺所有源。

### P0 · 官方发布

**目标：每日轮询，直接触发解读。**

- OpenAI News RSS
- DeepMind Blog RSS
- Google AI Blog RSS
- NVIDIA Developer Blog
- Hugging Face Blog
- 各模型仓库的 Releases Atom
- Anthropic 和 xAI 用 sitemap diff 或低频页面差分补齐

### P1 · 工程实践

**目标：每日/隔日轮询。**

- LangChain Blog
- LlamaIndex Releases
- vLLM Blog / Releases
- TensorRT-LLM feed
- Cursor / Copilot Changelog

这一层直接对应“harness 团队”和“应用侧落地”，很多信号比论文更贴近可用性。

### P2 · 社区信号

**目标：每日摘要，不逐条展开。**

- arXiv 按分类拉取当日新论文标题 + 摘要
- Hacker News 按 AI 关键词过滤 top / Show HN
- GitHub Trending AI 仓库按 stars 增速排序

这一层的输出应是“候选信号列表”，由智能体判断是否值得升级到 P0/P1 的深度解读。

### P3 · 中文交叉验证

**目标：按需触发。**

- 当 P0/P1 出现重大发布时，再检索机器之心 / 量子位 / 新智元的中文解读。
- 用于补充背景和术语对照，而不是反向由中文媒体驱动发现。

---

## 七、实现关键取舍

1. **RSS / Atom 优先**
   - 机器可读、结构稳定、轮询成本低。
   - 没有 RSS 的官方页（Anthropic、xAI）用 sitemap diff 或社区维护 feed 补齐。
   - 社区源需在 prompt 中标注“社区源，需核对官方页面”。

2. **GitHub Releases 是隐藏的一手富矿**
   - 很多 harness 和推理框架的重大行为变更，Release Notes 比博客更早、更精确。

3. **去重与归并**
   - 同一事件会在官方博客、HN、中文媒体同时出现。
   - 智能体需要以官方 URL 为事件锚点，其他来源作为“扩散信号”而非独立事件。

4. **控制轮询频率**
   - 博客类 30 分钟一次已足够。
   - arXiv 和 HN API 要遵守速率限制，避免被封禁。

5. **建议的智能体解读流程**
   - 第一步：拉取 P0/P1 新条目。
   - 第二步：按 URL / 标题 / 实体做去重归并。
   - 第三步：判断事件类型：模型发布、能力更新、工程变更、API 变更、应用工具更新。
   - 第四步：对高优先级事件回到官方页面或技术报告核对。
   - 第五步：输出“事实摘要 + 影响判断 + 对应用侧的意义 + 待验证点”。

---

## 八、信源优先级汇总表

| 优先级 | 信源类型 | 代表源 | 轮询建议 | 用途 |
|---|---|---|---|---|
| P0 | 前沿模型实验室官方发布 | OpenAI News、DeepMind Blog、Google AI Blog、DeepSeek GitHub、Meta AI、Mistral News、Qwen sitemap | 每日 | 模型发布、研究方法、能力边界 |
| P0 | 基础设施官方工程博客 | NVIDIA Developer Blog、Hugging Face Blog | 每日 | 推理、训练、系统优化 |
| P0 | 模型与工具 Releases Atom | OpenAI Codex、Transformers、各模型仓库 | 每日 | 工程进展、行为变更 |
| P1 | Harness / Agent 框架 | LangChain、LangGraph、LlamaIndex、vLLM、TensorRT-LLM | 每日/隔日 | 编排、RAG、推理落地 |
| P1 | AI 编码工具 Changelog | Cursor、GitHub Copilot、Claude Code / Codex release notes | 每日/隔日 | 应用侧工具演进 |
| P2 | 社区与论文信号 | arXiv、Hacker News、GitHub Trending、Lobste.rs | 每日摘要 | 发现候选信号、实践讨论 |
| P3 | 中文交叉验证 | 机器之心、量子位、新智元 | 按需 | 事件确认、背景补充、术语对照 |

---

## 附：最小可用采集配置

如果只能先接一批源，建议从以下最小集合开始：

```text
P0:
https://openai.com/news/rss.xml
https://deepmind.google/blog/rss.xml
https://blog.google/technology/ai/rss/
https://huggingface.co/blog/feed.xml
https://developer.nvidia.com/blog/feed
https://github.com/openai/codex/releases.atom
https://github.com/huggingface/transformers/releases.atom
https://github.com/deepseek-ai/<repo>/releases.atom

P1:
https://www.langchain.com/blog/rss.xml
https://github.com/langchain-ai/langgraph/releases.atom
https://github.com/run-llama/llama_index/releases.atom
https://github.com/vllm-project/vllm/releases.atom
https://cursor.com/changelog/rss.xml
https://github.blog/changelog/label/copilot/feed/

P2:
https://hn.algolia.com/api
arXiv API（cs.AI / cs.LG / cs.CL / cs.CV）
GitHub Trending 页面或 API

P3:
机器之心 / 量子位 / 新智元 RSS（按需）