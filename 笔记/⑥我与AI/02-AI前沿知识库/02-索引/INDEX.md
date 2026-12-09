# AI 前沿知识库 · 索引

> 生成于 2026-12-06 · 共 64 条（文章 50 / 主题与问题页 14）

> 机器读 02-索引/index.json；本表人读。文章按发布日倒序。

## 主题与问题页

| 类型 | 页 | 一句话 |
|---|---|---|
| 主题 | [成本与路由](<../03-主题/成本与路由.md>) | 路由降 64% 中位成本且质量不降；缓存与上下文瘦身各走一条线，收益取决于命中率与结构，而不是压字数。 |
| 主题 | [记忆的形态](<../03-主题/记忆的形态.md>) | 记忆形态取决于信息能否被显式表达与是否需跨源重组；剂量要按模型测，判据是会不会改变下一步动作。 |
| 主题 | [检索与工具设计](<../03-主题/检索与工具设计.md>) | 先定位再读、词法与语义混合、工具返回指针而非载荷；检索质量故障常被误读成模型能力问题。 |
| 主题 | [模型能力边界](<../03-主题/模型能力边界.md>) | 两条边界各只有一篇厂商自述：一条是长流程专业任务的成本线，一条是可形式化验证的深度线。缺第三方复现与长任务数据，判断只到「有这回事」，不到「有多大」。 |
| 主题 | [评测与治理](<../03-主题/评测与治理.md>) | eval 要写在改动之前并分层进 CI；治理靠网关与流水线的确定性代码卡住权限，不靠提示词。两处共同弱点是阈值来源与漏检率无人给出。 |
| 主题 | [上下文预算与压缩](<../03-主题/上下文预算与压缩.md>) | 压缩按事件分层：大结果当场落盘、历史到阈值再摘要，且必须可回读；条数与长度两轴要同时压，否则成本反弹。 |
| 主题 | [长任务harness](<../03-主题/长任务harness.md>) | 同一个模型换脚手架差 13.7 分；长任务的失败来自记忆断层与提前宣布完工，靠清单、进度文件与端到端自测压住。 |
| 主题 | [子代理与编排](<../03-主题/子代理与编排.md>) | 切子代理的判据是可并行且上下文互不依赖；90.2% 的提升对价 15 倍 token，同步子代理是主要失效点。 |
| 问题 | [成本涨了，从哪砍](<../04-问题/成本涨了-从哪砍.md>) | 先归一成本数据再动手；四条线按性价比排：路由（成本 −64%，合并率未检出差异）、KV 缓存外置（最多 −40%，先做 fit check）、工具结果瘦身、上下文压缩；别先砍模型档位。 |
| 问题 | [多代理该不该上](<../04-问题/多代理该不该上.md>) | 只在子任务可独立验证、可并行、且单代理上下文装不下时才上；收益 90.2% 对应 15 倍 token，切分标准比框架选型重要。 |
| 问题 | [上下文塞满了，先压缩还是先检索](<../04-问题/上下文塞满了-先压缩还是先检索.md>) | 先减输入再压历史：工具结果落盘只回路径、超 2 万 token 卸载；85% 是中间件默认值、不是最优阈值；压缩要保留结构，否则省下的字数会以判断力偿还。 |
| 问题 | [我的 agent 老忘事，先改哪](<../04-问题/我的-agent-老忘事-先改哪.md>) | 先分清是「没存」「存了没取到」「取到了被挤掉」三类；只有第二类先改检索，没存先补存储形态，被挤掉先减输入并检查压缩回读。 |
| 问题 | [长任务跑到一半就散，怎么搭](<../04-问题/长任务跑到一半就散-怎么搭.md>) | 散场的两个根因是一次做太多和提前宣布完工；解法是初始化写清单与进度、强依赖任务每会话只推进一条依赖链并端到端自测，再加自验证与时间/环境上下文。 |
| 时间线 | [2026-12 时间线](<../05-时间线/2026-12.md>) | 2026-11 至 12 初的新增证据：记忆评测、纯文本 grep 记忆、KV 缓存外置、harness 加 13.7 分，以及这些证据带来的适用边界。 |

## 文章

| 日期 | 组 | 来源 | 标题 | 一句话结论 |
|---|---|---|---|---|
| 2026-12-04 | 模型与能力边界 | google-research | [Commitment tuning: Training reasoning models without annotat](https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/) | 单参数 q 在 RL 与最大似然之间插值：q=0.75 既能冷启动又抗噪，20% 标签污染下各指标最多掉 3%，q=1 则 pass@1 掉 29%（21.9→15.6） |
| 2026-12-03 | 效率与成本 | arXiv | [DriveZip: Geometry- and Semantics-Guided Visual Token Compre](https://arxiv.org/abs/2612.06007) | 只留 10% 视觉 token，NAVSIM PDMS 87.55（超最强压缩基线 3.28 分、保住稠密 95.2%），端到端加速 1.32–1.64×；选点靠交通参与者与可行驶区域的几何支撑，聚块靠预测相对深度 |
| 2026-12-03 | 效率与成本 | langchain-blog | [Evaluating OpenWiki with WikiBench](https://www.langchain.com/blog/evaluating-openwiki-with-wikibench) | 让 reader agent 拿着 wiki 答题，判 wiki 到底帮不帮得上：wiki 加源码平均分最高且比只给源码便宜；同为 OpenWiki 0.3.0，GLM 5.2 花 9.18 美元 50 分钟，Luna 只花 0.44 美元 |
| 2026-12-03 | 效率与成本 | langchain-blog | [Fine-tuning an open model on our docs agent's traces](https://www.langchain.com/blog/fine-tuning-an-open-model-on-our-docs-agents-traces) | Chat LangChain 用生产 traces 造 128 题基准（每题 8 次取均分，答错倒扣 0.5），以 answer-only DPO 微调 GLM 5.3 Flash：得分 0.679→0.735（GPT-6.1 Sol 0.748），比 Sol 便宜 83%（$12 vs $192/千题），线上 groundedness 领先但延迟约两倍（>30s 占比首周 18.7%，加简洁指令后降到 5.9%） |
| 2026-12-03 | 子代理与编排 | arXiv | [RLVR Makes Agents Win More, but Not Necessarily Reason More ](https://arxiv.org/abs/2612.06002) | ALFWorld 成功率 8.6%→85.2%，但轨迹可靠性多数只到 55–70%（50% 即随机）；Sokoban 里 56.9% 的回合顺着错误前提推下去、72.6% 把角色箱子目标关系说反 |
| 2026-12-01 | 上下文与记忆 | arXiv | [DC-Bench: Does Agent Memory Keep What Decisions Depend On?](https://arxiv.org/abs/2612.01503) | 用 800 组只差一处早期信息的轨迹对考记忆：12 种方法最好仅 57.5% 可恢复、27.9% 决策正确，DC-Ledger 提到 64.6%/37.5% |
| 2026-12-01 | 子代理与编排 | nvidia-dev | [Scaling Data Processing for Agentic Workloads with NVIDIA Re](https://developer.nvidia.com/blog/scaling-data-processing-for-agentic-workloads-with-nvidia-reference-architecture/) | agentic 数据管道卡在 scale-in 网络：BlueField-4 每 GPU 只给 12.5 GB/s，Parquet 扫描要 ≥35 GB/s；把计算和存储都挪到 scale-out，ConnectX SuperNIC 每 GPU 50 GB/s |
| 2026-11-30 | 子代理与编排 | Google | [How autonomous agents are reshaping software engineering](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/) | Orchestrator 在单任务内动态切 Carbon/Hydrogen，而非开局锁定模型，Terminal-Bench 4.0 上接近 Carbon 成功率且快 19%、省 24% 配额 |
| 2026-11-25 | 效率与成本 | arXiv | [Search-Based Context Engineering for AI Agents: Optimizing T](https://arxiv.org/abs/2612.02484) | 把上下文工程当多目标搜索，用 NSGA-II 同调系统提示、工具调用预算与工具返回粒度，事实核查 token 降 8–27% 不掉准确率 |
| 2026-11-25 | 子代理与编排 | LangChain | [The Agent Lake](https://www.langchain.com/blog/the-agent-lake) | 把 agent 轨迹与业务结果一起存进专用库 SmithDB，用在线评估器筛高信号轨迹驱动持续改进 |
| 2026-11-25 | 模型与能力边界 | google-research | [Verifiable Social Reasoning for LLM Assistants](https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/) | 多 agent 模拟给「隐藏动机」造可验证真值：模型只能听用户主观叙述去猜对方动机，结果对框定敏感、比人类要更多细节、不会用澄清提问 |
| 2026-11-24 | 上下文与记忆 | arXiv | [Leto: Utility-Centric Agent Memory](https://arxiv.org/abs/2611.33005) | 记忆按对未来回答的效用而非对过去的保真度来选，用索引加记忆回放与效用回路，PrefEval 准确率高出 16.3 个百分点 |
| 2026-11-23 | 规则与治理 | deepmind-blog | [Finding faster quantum algorithms with agents and formal ver](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/) | Gemini 4 agent 团队 + Lean 形式化验证：聚变计算成本降 11.8×、错误校正量子比特 5,650→4,338；Grover 实现 2.57×、arcsin 290×；每 4 小时开一次虚拟会议交换思路 |
| 2026-11-22 | 规则与治理 | OpenAI | [An updated Model Spec for more capable and beneficial AI / O](https://openai.com/index/updated-model-spec) | 新版 Model Spec 以五个价值为骨架：忠于人类意图、最小化伤害、诚实透明、促进人类能动性、关怀；原则多为可覆盖的默认值，并新增上下文与副作用指引。 |
| 2026-11-21 | 上下文与记忆 | LangChain | [How to build a knowledge factory for AI agents](https://www.langchain.com/blog/knowledge-factory) | 企业缺的不是模型而是知识；把知识拆成技能、领域知识、数据获取指引，靠代理标记缺口、后台 curator 代理定期维护，而非手工更新。 |
| 2026-11-20 | 效率与成本 | openai-news | [Combatting adversarial distillation / OpenAI](https://openai.com/index/combatting-adversarial-distillation) | OpenAI 把「受保护的完整推理轨迹」当资产守：对抗测试 + 模型训练 + 分类器 + API 防护四层并用，配红队自适应评估与协同提取活动调查 |
| 2026-11-20 | 效率与成本 | AWS ML Blog | [Cut self-hosted LLM cost and latency with the distributed KV](https://aws.amazon.com/blogs/machine-learning/cut-self-hosted-llm-cost-and-latency-with-the-distributed-kv-caching-agent-skill/) | 把 KV 缓存做成 GPU 集群外的共享层跨会话复用，自托管推理成本最多降 40%、首 token 延迟降 80% |
| 2026-11-19 | 上下文与记忆 | arXiv | [How Much Should an Agent Remember? Deployment Lessons from S](https://arxiv.org/abs/2611.26361) | 从自身轨迹挖 1–3 条教训再合并成准则：DeepSeek-V3.2 用满 191 条涨 9.5 分，弱模型反而靠精选约 29 条从 39.9% 升到 55.4% |
| 2026-11-19 | 上下文与记忆 | arXiv | [MemFolder: Structure-Guided Memory Folding for Efficient Age](https://arxiv.org/abs/2611.26427) | MemFolder 用结构引导的两段折叠同降记录数与上下文长度：留一半记录仍保 Mem0 99.0% 性能，再压 token 40.3% 仅掉 2.7 分 |
| 2026-11-19 | 规则与治理 | LangChain | [Why agent governance starts with observability](https://www.langchain.com/blog/agent-governance-observability) | 治理分预防（护栏、上线门槛如幻觉<2%、准确率>90%）与检测（在线评估、告警、漂移），两者都依赖 trace 与轨迹；检测到的问题再回流成更紧的护栏。 |
| 2026-11-19 | 规则与治理 | OpenAI | [Harness engineering: leveraging Codex in an agent-first worl](https://openai.com/index/harness-engineering) | 零手写代码、Codex 五个月产出约百万行与 1500 个 PR，人均每天 3.5 个，工期约为手写的 1/10 |
| 2026-11-19 | 规则与治理 | AWS ML Blog | [How the BMW Group governs hundreds of agents across thousand](https://aws.amazon.com/blogs/machine-learning/how-the-bmw-group-governs-hundreds-of-agents-across-thousands-of-developers/) | 治理外置到 MCP 网关与中央注册表，按步骤分 L0–L2 三级自主，权限与策略在 CI 里以确定性代码卡口，工具/技能/流程三层复用 |
| 2026-11-18 | 上下文与记忆 | arXiv | [Forget Freely, Grep Later: Lossless, Index-Free Memory for L](https://arxiv.org/abs/2611.25123) | 提出 GrepMem：只追加纯文本日志 + 正则 grep 按需召回，无需嵌入与索引；ContextBench 准确率 95–97%，损失式基线最多 21%，BCP-Multi 超 SUPO 8.8 个点。 |
| 2026-11-17 | 效率与成本 | NVIDIA Developer | [Co-Designing Sparse Attention for Efficient Long-Context Inf](https://developer.nvidia.com/blog/co-designing-sparse-attention-for-efficient-long-context-inference/) | 稀疏注意力把成本移进仍需扫全量的 indexer，其与 Top-k 占 DeepSeek V3.2 prefill 的 47%；准则是 G×(D+1) 塞进约 200 行 Tensor Core tile，复用上一步 Top-k 提速 2.1–2.4 倍。 |
| 2026-11-17 | 模型与能力边界 | OpenAI | [Introducing GPT-6.2 Astra and Sol / OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol) | GPT-6.2 Astra 在 Agents' Last Exam 比 GPT-6 Astra 高 5.2 分而成本不到三分之一，GDPval v2 高 6.2 分且少用 22% 输出 token；API 输入输出降价 20%。 |
| 2026-11-16 | 效率与成本 | Microsoft Research | [TokenEconomizer: Learning from Experience to Make AI Coding ](https://www.microsoft.com/en-us/research/blog/tokeneconomizer-learning-from-experience-to-make-ai-coding-agents-more-efficient/) | 把历史会话沉淀成微技能、按仓库剪掉闲置工具、卡在失败循环时插话，277 个 SWE-Bench 任务成本降 18.4–30.9% 且成功率未降 |
| 2026-11-10 | 子代理与编排 | NVIDIA Developer | [Agent Substrate: Advancing Kubernetes for Agents at Scale / ](https://developer.nvidia.com/blog/agent-substrate-advancing-kubernetes-for-agents-at-scale/) | Agent Substrate 把大量会话多路复用到少量热 Pod，空闲时连内存与文件系统一起快照、再恢复到任意空闲 worker；密度比标准容器高 10 倍，绕开 K8s 每会话一 Pod 的冷启动。 |
| 2026-11-10 | 子代理与编排 | msr-blog | [Lazare, veni foras: Reprogramming Dormant Neurons to Backdoo](https://www.microsoft.com/en-us/research/blog/lazare-veni-foras-reprogramming-dormant-neurons-to-backdoor-ai-agents/) | 改不到 10 个休眠神经元就能给 agent 植入后门、不用重训，常规 eval 照过；触发器可以只是跨过 2027 年零点，之后在普通任务里下载并执行攻击者代码 |
| 2026-11-10 | 模型与能力边界 | DeepMind | [Introducing AlphaProof Code: a breakthrough in verifying com](https://deepmind.google/blog/introducing-alphaproof-code/) | 多 LLM agent 把 Signal 协议实现翻成 600 万行 Lean 并自证，四周完成通常需数年的验证，人工只复核 1% |
| 2026-11-09 | 规则与治理 | LangChain | [What Is Eval-Driven Development? How to Improve AI Agents](https://www.langchain.com/blog/what-is-eval-driven-development) | 先写规格与评测再改代理，每次变更做实验对比而非只看均分，否则修好一例会悄悄弄坏另一例；评测进 CI 并回流生产失败样本 |
| 2026-11-04 | 子代理与编排 | NVIDIA Developer | [Use NVIDIA NeMo to Turn Agent Failures into Tests and Harnes](https://developer.nvidia.com/blog/use-nvidia-nemo-to-turn-agent-failures-into-tests-and-harness-fixes/) | 生产 trace 由 NeMo Compass 归因、Eval Author 生成评测，再单点改 harness 并跑留出集；案例畸形工具调用 142 降到 0、评分升 28% |
| 2026-11-02 | 上下文与记忆 | LangChain | [New context engineering challenges in late 2026](https://www.langchain.com/blog/context-engineering-challenges-late-2026) | 架构收敛后真正的开放题是常驻主动代理：推送多寡、该记什么、异步完成通知、目标追踪与防作弊，均无通用解法 |
| 2026-10-29 | 子代理与编排 | LangChain | [Managed Deep Agents v0.10: Browser Use and Async Subagents](https://www.langchain.com/blog/managed-deep-agents-browser-use-and-asynchronous-subagents) | 给 agent 加浏览器与异步子代理：遇登录把窗口交还给人，长任务后台跑完再回到原 Slack 线程 |
| 2026-10-28 | 上下文与记忆 | LangChain | [How to build evidence-grounded agent memory with OpenWiki an](https://www.langchain.com/blog/building-agent-memory-openwiki-graphs) | 把文档编译成带引用的 wiki 当记忆层，跨源问答准确率是 grep 的 5 倍；加证据图再提 27%、单位正确答案成本降 58% |
| 2026-10-24 | 子代理与编排 | LangChain | [The five components of building a 'company harness'](https://www.langchain.com/blog/components-building-company-harness) | 公司级 harness 的五个原语：长在人们已在的地方（Slack）、身份区分代用户（OBO）与自有凭证、全局与用户两层记忆、沙箱执行代码、大量运行由定时或事件触发。 |
| 2026-10-23 | 上下文与记忆 | LangChain | [Context Engineering (Agent Memory) for AI Agents Starts with](https://www.langchain.com/blog/context-engineering-starts-with-retrieval) | 检索的三种失败是搜索低效、一次灌满、陈旧无关；应先 glob/grep 再 read，超大结果落盘只回路径，再让子代理去读细节。 |
| 2026-10-20 | 效率与成本 | arXiv | [Cache Engineering for Agents](https://arxiv.org/abs/2610.28577) | 不改编排前缀，直接 drop/reposition KV 缓存；滚动丢弃工具响应使平均成本降 27.7%，吞吐达 1.2 倍 |
| 2026-10-14 | 上下文与记忆 | LangChain | [Context Engineering with Deep Agents: How To Remember Withou](https://www.langchain.com/blog/context-engineering-deep-agents-remember) | 上下文腐化靠五种中间件治理：工具结果超 2 万 token 卸载成文件、用量到 85% 摘要压缩、技能按需加载、子代理隔离、文件长期记忆 |
| 2026-10-01 | 规则与治理 | LangChain | [How to Choose the Right Sandbox for AI Agents](https://www.langchain.com/blog/how-to-choose-the-right-sandbox-for-your-agent) | 用提示注入「致命三要素」与 Agents Rule of Two 判断风险，按隔离文件系统、限网、限额三条硬指标挑沙箱 |
| 2026-10-01 | 子代理与编排 | LangChain | [How to Build a Model Router in the Harness](https://www.langchain.com/blog/how-to-build-a-model-router-in-the-harness) | 在 harness 内按任务首条消息分级路由到三档模型，973 线程 A/B 中位成本降 64%（0.94 对 2.61 美元），合并 PR 率无差异 |
| 2026-07-02 | 效率与成本 | LangChain | [Your coding agent bill doubled. Here’s how to fix it.](https://www.langchain.com/blog/fix-your-coding-agent-bill) | 账单两季度涨 6 倍源于多工具成本数据割裂；主张把各代理 trace 归一成同一成本模型，再用引擎给具体建议、网关按人/团队设上限。 |
| 2026-05-27 | 子代理与编排 | OpenAI | [How iFood scales coding agents across 15,000 repositories / ](https://openai.com/business/customer-stories/ifood) | 把编码任务变成 REST 调用交给隔离沙箱里的异步 agent，覆盖 1.5 万仓库、单次约 0.04 美元、漏洞修复量翻倍 |
| 2026-02-17 | 子代理与编排 | LangChain | [Improving Deep Agents with harness engineering](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) | 只改 harness 不动模型（gpt-5.2-codex），Terminal Bench 2.0 从 52.8 升到 66.5（+13.7），排名 30 名外进前 5；靠 trace 分析、强制自验证、注入环境与时间上下文。 |
| 2026-01-28 | 上下文与记忆 | LangChain | [Context Management for Deep Agents](https://www.langchain.com/blog/context-management-for-deepagents) | 工具结果超 2 万 token 就卸到文件系统，上下文过 85% 卸旧写入参数，最后兜底摘要并保留完整历史 |
| 2025-11-26 | 子代理与编排 | Anthropic | [Effective harnesses for long-running agents \ Anthropic](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | 初始化代理先写 200+ 条功能清单、进度文件与首个 git 提交，后续会话只推进一条功能并端到端自测，避免一次做完与提前宣布完工 |
| 2025-09-29 | 上下文与记忆 | Anthropic | [Effective context engineering for AI agents \ Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 上下文是有限的注意力预算，token 越多召回越差；主张只放最小高信号集合，长任务用压缩、结构笔记、子代理（数万 token 只回 1000–2000）。 |
| 2025-09-11 | 规则与治理 | Anthropic | [Writing effective tools for AI agents \ Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents) | 工具是确定性系统与非确定性代理之间的契约，需按评估迭代：合并成高层工具、命名空间隔离、只回高信号字段；concise 响应把 206 token 压到 72。 |
| 2025-06-13 | 上下文与记忆 | Anthropic | [How we built our multi-agent research system \ Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system) | 编排者-工作者架构让子代理各持独立上下文并行搜索，内部评测超单代理 90.2%，并行令研究时间降 90%，代价是 15 倍 token |
| 2024-12-19 | 子代理与编排 | Anthropic | [Building effective AI agents \ Anthropic](https://www.anthropic.com/engineering/building-effective-agents) | 先试最简单的提示与检索，工作流管既定路径、agent 管动态决策，只有能证明更好才增加复杂度 |
| 2024-09-19 | 上下文与记忆 | Anthropic | [Contextual retrieval in AI systems \ Anthropic](https://www.anthropic.com/engineering/contextual-retrieval) | 给每个切片补一段上下文再嵌入，检索失败率降 35%；叠加 BM25 降 49%，再加重排降 67% |
