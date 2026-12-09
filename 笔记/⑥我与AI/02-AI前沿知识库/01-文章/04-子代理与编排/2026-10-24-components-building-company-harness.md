---
title: "The five components of building a 'company harness'"
source: LangChain
url: https://www.langchain.com/blog/components-building-company-harness
published: 2026-10-24
fetched: 2026-12-04
topic: 04-子代理与编排
words: 1192
ai_kb_path: "01-文章/04-子代理与编排/2026-10-24-components-building-company-harness.md"
ai_kb_id: "2026-10-24-components-building-company-harness"
status: 待读
---

> [!summary] 一句话结论
> 公司级 harness 的五个原语：长在人们已在的地方（Slack）、身份区分代用户（OBO）与自有凭证、全局与用户两层记忆、沙箱执行代码、大量运行由定时或事件触发。

> 来源：LangChain · 发布：2026-10-24 · 1192 词 · 主题：子代理与编排
> [原文](https://www.langchain.com/blog/components-building-company-harness) · 本地源：`01-文章/04-子代理与编排/2026-10-24-components-building-company-harness.md`

Harrison's In the Loop
Deep Agents
# The five components of building a "company harness"
Harrison Chase
Caspar Broekhuizen
October 24, 2026
6
min
Go back to blog
Create agents
Create agents
Share
How do you build a company harness?
We've built internal agents at LangChain across marketing, sales, and engineering, and they have completely changed how those teams work. They weren't easy to get right. We spent a lot of time solving the problems that come with a multiplayer harness, and every team landed on the same core primitives:
- ‍ It lives where people already work (for us that's Slack)
- It knows who's asking and acts OBO that person for some services and with its own identity for others
- It has memory, scoped globally and/or at the user level
- Code runs in a sandbox and can make requests to services which require auth
- Large % of its runs are scheduled rather than explicitly invoked by someone (ambient agents!!)
Thank you to @caspar_br for help on this blog
## LangChain Internal Agents
To ground this discussion, a brief overview of the three main agents we have at LangChain:
GTM Agent : a proactive, always-on agent that assists with GTM activities. Monitors and responds to emails, to new qualified leads, sends daily briefs, can answer questions about accounts, can run outbound motions
OpenSWE : our engineering agent, can work on and draft PRs, but also runs code review over all PRs
Content Studio : our marketing agent, can draft assets (blogs, images, PowerPoints, videos) in our style and with knowledge of our positioning
All of these agents are built in the same way. We think this is a general recipe for building company harnesses.
## Problem: User Experience
All our agents live where people already work, which for us is Slack. They each have their own Slack apps , and can be DM’d or tagged in a channel. One benefit of working with these agents in channels is that others can see how people use it.
One nice thing we added was the concept of “breaking” out a conversation in Slack. Oftentimes, a great conversation would be happening and you’d want to add in your agent to get their opinion or get them to do something. But if they ran in that thread it would pollute the human conversation and distract. So we added an easy way for agents to “breakout” into their own thread in the channel.
There are some user experiences that are best NOT done in Slack. For example, when reviewing emails GTM Agent wants me to send, it's fine to do that in a one-off way in Slack, but if there is a big backlog it's not a fun experience at all to track those from Slack messages. For experiences like that, we did end up building a custom UI.
## Problem: Identity
The thorniest and trickiest problem we tackled was identity, specifically: when these agents take actions, who do they take actions on behalf of?
There are two main ways this is handled in the industry:
- ‍ On-behalf-of : the agent acts on behalf of the user invoking the agent ‍
- Fixed credentials : there is a fixed set of credentials that the agent uses no matter who is invoking it (eg a service account)
This is how we handled it for each agent (docs: Add identity to Managed Deep Agents , Manage connections ):
#### OpenSWE:
- When you message it, it acts on behalf of you (eg will open up PRs with your GitHub handle)
- When it runs in background (for example, as a code review agent) it acts with its own identity (GitHub app)
#### GTM Agent:
- It has some tools (eg Salesforce access) where it uses a fixed identity, so not everyone has to log in
- It has some tools (eg email) where it acts on behalf of the user invoking the agent. These tools are ONLY available in DMs. In shared channels, they are not available
#### Content Studio:
- It has some tools (eg Notion) where it acts on behalf of the user invoking the agent
- It has some tools (eg Twitter) where it uses a fixed set of credentials, in this case for our company Twitter account. Only a whitelisted set of users can invoke certain operations here though. Eg not everyone can post to Twitter (they may only be able to read/draft)
## Problem: Memory
All agents have two tiers of memory :
- Global memory: memory that applies to all users
- User memory: memory that only applies to the specific user
Agents decide which facts they want to remember to which level of memory.
This is probably the least explored area so far - we have a lot of work we want to do here!
## Problem: Code Execution
All three of our agents can write and execute code, and often need to in order to accomplish tasks. They all follow the pattern of running outside the sandbox, but connecting to it and executing code in there. They all have slightly different base images with different dependencies. OpenSWE (the most coding related agent) is intelligent about which base image it spins up (differs based on channel/user). They all take advantage of the secret proxy on LangSmith Sandboxes (see also Add a sandbox to Managed Deep Agents ) to let the agent connect to services in a safe and secure way from inside the sandbox itself.
## Problem: Scheduled Runs
A large percent of runs are scheduled or triggered in the background by events, rather than being directly kicked off by a user.
Some of these are set up by the developer of the agent. For example: OpenSWE listens for PRs and when a new one is created it reviews it.
Others of these are set up by the user asking the agent to do so. For example: I asked GTM agent to send me a daily brief, and it created its own cron to do so.
## All built on Managed Deep Agents
All of these agents are built on Managed Deep Agents , which sits on top of the open source Deep Agents harness. It provides infrastructure to solve all these problems (channels, crons, sandboxes, memory, identity) while providing enough flexibility to customize agent behavior as needed. Try it out today with the quickstart !
### Related content
Harrison's In the Loop
Deep Agents
#### How to build a knowledge factory
Harrison Chase
November 21, 2026
8
min
Harrison's In the Loop
#### From tasks to goals
Harrison Chase
November 16, 2026
5
min
Harrison's In the Loop
#### Goal Engineering: How to Design Goals
Harrison Chase
Mihir Garimella (Actively AI)
Anshul Gupta (Actively AI)
November 14, 2026
6
min
Sign up for our newsletter to stay up to date
Thank you! Your submission has been received!
Oops! Something went wrong while submitting the form.
### See what your agent is really doing
LangSmith, our agent engineering platform, helps developers debug every agent decision, eval changes, and deploy in one click.
Try LangSmith
Get a demo
