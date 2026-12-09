---
title: "Context Engineering with Deep Agents: How To Remember Without Keeping Everything In Context"
source: LangChain
url: https://www.langchain.com/blog/context-engineering-deep-agents-remember
published: 2026-10-14
fetched: 2026-12-04
topic: 01-上下文与记忆
words: 2160
ai_kb_path: "01-文章/01-上下文与记忆/2026-10-14-context-engineering-deep-agents-remember.md"
ai_kb_id: "2026-10-14-context-engineering-deep-agents-remember"
status: 待读
---

> [!summary] 一句话结论
> 上下文腐化靠五种中间件治理：工具结果超 2 万 token 卸载成文件、用量到 85% 摘要压缩、技能按需加载、子代理隔离、文件长期记忆

> 来源：LangChain · 发布：2026-10-14 · 2160 词 · 主题：上下文与记忆
> [原文](https://www.langchain.com/blog/context-engineering-deep-agents-remember) · 本地源：`01-文章/01-上下文与记忆/2026-10-14-context-engineering-deep-agents-remember.md`

Deep Agents
Conceptual Guide
# Context Engineering: How Deep Agents Remember
Jess Weng
October 14, 2026
10
min
Go back to blog
Create agents
Create agents
Share
## Key Takeaways
- "Context rot" happens as long-running agents build up more context than the model can hold, resulting in accuracy drops.
- Deep Agents, LangChain's open source agent harness, uses five techniques to move context out of the active window (without deleting it) to prevent context rot.
- An agent's memory in Deep Agents is stored as plain files in storage you control, so you can switch models or providers while keeping everything it has learned.
If you've ever crammed for an exam the night before, you know the feeling: the more you study, the more the early chapters start to slip.
Agents have the same problem. As they take on longer tasks, they take on more and more information (instructions, tool results, files etc.); eventually this becomes far too much context to comfortably fit in a model's context window . The more history, noise, and tool output a model carries, the worse its accuracy and reasoning tend to get.
In the world of agent engineering, we call this context rot . This blog covers techniques to manage your agent’s context window and how the Deep Agents harness uses a concept called middleware to inject them into your agent’s run.
‍
### Understanding context engineering techniques
To simplify, an agent is just a model with a harness around it.
Harness = surrounds the model (LLM) The context engineering techniques at the agent’s disposal to address context rot primarily fall into two categories:
- Preventing unnecessary information from entering the context window
- Managing and filtering what’s already in the context window
The harness applies these methods strategically to get the model the right context at the right time for the given task ( retrieval ).
Now wiring up a harness that does this well is easier said than done, and requires a lot of work (maybe too much work if you are the kind of person who crams for exams the night before).
Deep Agents is LangChain’s open source harness. It wraps the model of your choice with techniques that move context out of the active window (into files, summaries, or a separate agent), so that the main agent carries only what it needs (and can recover the raw data if needed later):
- Offloading: large tool results and user messages are saved to the filesystem, and the model sees a preview.
- Summarization: when the conversation nears the context limit, older messages are condensed into a summary.
- Skills: task know-how loads only when the model decides it's relevant.
- Subagents: noisy work runs in a separate context window, and only the result comes back.
- Long-term memory: what the agent learns is saved to a file that carries over to the next conversation.
‍
## Applying context engineering to common use cases
Let’s see how the techniques above can be applied in a real-world use case: a competitive analysis agent. Every Monday, this agent researches five competitors and writes a report in the team's template. A single run looks something like this:
- Pull a market data export for Company A (tens of thousands of rows)
- Search the news, read a few articles, and take notes
- Repeat for Companies B through E
- Draft the report, revise it based on your feedback, and format it
By step 4, the agent has carried five raw exports, dozens of search results, and two stale drafts through every model call. Most of it is irrelevant for formatting the final report.
Retrieval methods ( RAG , or filesystem search) help the agent pull in only what it needs, but that still only solves half the problem. Even a precise agent accumulates unnecessary messages, tool results, and intermediate work, so the harness also has to manage what's already in and around the context window.
‍
## How to implement these techniques: middleware
An agent runs in a loop: the model decides what to do, calls a tool, reads the result, and repeats until the task is done. Middleware is code that plugs into specific points in that loop: such as before the agent starts, around each model call, or around each tool call.
- At each point it can read the context and change it before the next step runs.
- Every context engineering technique in this post is a piece of middleware hooked into one of those points.
- Most of this is built in, so you don't need to write any middleware to use these techniques (unless you want to customize something specific).
‍
## Offloading: keeping it out the context window
Our agent doesn’t always need to see all the data that’s returned from every tool call or human message, especially if it’s a large volume.
For example, each pull_market_report tool call returns a full data export (thousands of rows); however, the agent only needs a few numbers from it, so the model can be restricted to only see those rows.
Tool Result Offloading process (animated) FilesystemMiddleware runs every time a tool is called:
- When a tool result exceeds roughly 20,000 tokens, the full result is written to /large_tool_results/{tool_call_id} before it enters the conversation.
- The model sees only a short preview (the first and last few lines) plus the file path.
- When the agent later needs Company B's quarterly revenue, it pages through the file with read_file.
Oversized user/human messages, like a pasted call transcript, get the same treatment at a higher threshold (50,000 tokens) and are saved to /conversation_history/.
‍
## Summarization: compacting what's already there
Try as we may to offload verbose tool calls, context will gradually begin to pile up over a long run (e.g. five companies' worth of searches, notes, and drafts). Summarization can be used to condense our agent’s entire context window into a summary of what has transpired so far, to allow it to continue on with its research tasks.
Offloading stops the small spikes, while summarization “resets” the overall climb - The spikes are large tool results/human messages arriving; offloading swaps each one for a short preview before the model sees it, so context only grows by a little.
- Summarization handles the slow climb: once usage hits 85%, older messages are condensed into a summary and context drops back down.
SummarizationMiddleware checks token usage right before each model call:
- Once usage crosses a threshold (85% of the model's context window by default), a separate LLM call condenses older messages into a single summary
- Older messages are removed from the context window while the most recent messages are kept verbatim.
- The model now sees the summary first, then the recent messages (so nothing recent gets paraphrased).
Two important details:
- It's recoverable. The summarized messages are written to /conversation_history/{session_id}.md. If the agent needs a detail from Company A's research while drafting, it can read it back.
- It cycles. As the run continues, usage climbs again, and the next summary includes the previous one.
You can also summarize when the topic changes , not just at a certain token threshold. It can be helpful to customize the summarization prompt.
Our post on context management for Deep Agents covers both in more detail.
## Skills: load information only when it's needed
Say your sales team has a specific format for quarterly business reviews. The agent only needs those instructions once a quarter, so keeping them in the system prompt means paying for them (in tokens and response time) on every call. Instead, you can package this information as a skill.
A skill is a folder of instructions (with optional scripts and reference docs) that give an agent what it needs for a specialized task.
Anatomy of a skill folder The agent sees a short description up front and loads the full instructions for qbr-report only when a QBR comes up (other tasks never carry them).
Skills load context in layers, so the window stays small until something is actually relevant. This is called progressive disclosure: the model sees a “menu” up front and pulls in the full recipe when it needs it, so ten skills cost about as much context as ten one-liners.
Progressive Disclosure (animated) You point the agent at your skills, and SkillsMiddleware uses two hooks:
- Before the agent starts, it scans the skills folder and reads only the header of each SKILL.md.
- On every model call, it adds those names and descriptions to the system prompt.
The full instructions enter context only when the model decides a skill is relevant (and reads it with a read_file tool), so our agent researches without the template and only loads it once it's time to format a QBR.
‍
## Subagents: isolate the noisy work
Offloading effectively combats oversized results, but subagents are a good design choice for work you already know will be noisy (like researching a company across dozens of searches and pages). The subagent does that work in its own context window and returns only the final result so that the main agent never sees the “noise”.
SubAgentMiddleware allows us to customize the system prompt and tools available to our subagents.
market_researcher = {
"name" : "market-researcher" ,
"description" : "Researches a company and returns the 3 most notable developments." ,
"system_prompt" : "Use pull_market_report, then return 3 short bullet points. Do not return the raw report." ,
"tools" : [pull_market_report],
}
agent = create_deep_agent(model=model, subagents=[market_researcher])
In our case, the main agent hands each company to the market-researcher subagent.
The researcher subagent reads the full report in its own context and returns just three bullets, so the main agent only sees these three bullets (not even a preview of the raw report). Additionally, since subagent tasks tend to be small and well scoped, they can often run on a cheaper model and in parallel.
‍
## Long-term memory: persist across conversations
By the end, your agent will have learned a lot. Some of it useful, some of it not.
Say you tell your agent, "Use bullet points in the summary, not paragraphs." Without memory, you could be repeating that every week. In Deep Agents, long-term memory is a markdown file. You point the agent at it with one argument, and MemoryMiddleware handles the rest:
- Load: the file is read at the start of a run.
- Inject: its contents are added to the system prompt on every model call.
- Update: when the agent learns something worth keeping, like your formatting preference, it updates the file.
‍
## Swap the model, keep the memory
Deep Agents is provider agnostic, and that carries through to memory. Because memory is a plain file in your own store (not something a provider holds onto), you can point the same backend at a different model:
agent = create_deep_agent(
model= "openai:gpt-6" , # different provider, same memory
memory=[ "/memories/AGENTS.md" ],
backend=backend,
store=store,
)
Next week, a different model could read the same file and still write the summary in bullets.
## Context engineering strategies to keep in mind
Whether you build on Deep Agents, use another harness, or build one yourself, here are some things to look out for:
- Large inputs should be offloaded, not truncated. Truncation is lossy; offloading keeps it retrievable.
- Compaction should be recoverable. After summarization, the agent can still get back the detail it needs.
- Know-how should load on demand. Instructions for every task in the system prompt cost context on every call.
- Noisy work should be isolated. Subagents with their own context keep the main agent focused.
- You should own the memory. Memory in storage you control survives a model or provider switch.
- Defaults should be customizable. Thresholds that suit one task rarely suit every task.
## Try it
uv add deepagents
I covered this in a workshop HERE !
‍
Managing context is only half the story. The other half is getting the right information in to begin with. Read the retrieval blog next.
To go deeper on context engineering, check out our free, self-paced Deep Agents course on LangChain Academy.
### Related content
Harrison's In the Loop
Deep Agents
#### How to build a knowledge factory
Harrison Chase
November 21, 2026
8
min
Deep Agents
#### How our GTM Agent builds consistent, high-quality sales artifacts
Nick Bray
November 10, 2026
11
min
Deep Agents
Conceptual Guide
#### Why human insight is a strategic advantage for building better agents
Gowri Harish
Sineha Manivannan
November 3, 2026
8
min
Sign up for our newsletter to stay up to date
Thank you! Your submission has been received!
Oops! Something went wrong while submitting the form.
### See what your agent is really doing
LangSmith, our agent engineering platform, helps developers debug every agent decision, eval changes, and deploy in one click.
Try LangSmith
Get a demo
