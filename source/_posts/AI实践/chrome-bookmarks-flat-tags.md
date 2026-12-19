---
title: Agent 时代，你的浏览器书签跟上了吗？用平铺标签和零 Token 脚本让人和 AI 共管 Chrome
date: 2026-12-17 20:42:54
tags:
  - AI
  - Agent
  - Chrome
  - 效率工具
categories:
  - AI实践
description: 用平铺标题标签与零 Token 确定性脚本改造原生 Chrome 书签，实现人和 AI 共管同一份书签。
cover: https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-comparison.png
cover_alt: 原生文件夹、外挂或专用浏览器与平铺标签脚本三种方案结构与体验对比
---

都 AI 时代了，为什么还要折腾浏览器书签？因为现在大量日常工作依然重度依赖浏览器。各种文档、工具后台、仪表盘和参考资料全在网页里，网址多到根本记不住。

怕下次找不到，就只能一路顺手点星收藏。时间一长，文件夹越套越深、换个词就搜不到，从聊天记录或文档里重新翻出来又顺手再存一遍，越堆越乱：

![传统文件夹书签失控：换词搜不到、目录越套越深与反复重复收藏](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-chaos.png)

*图 1：日常网页一多，传统文件夹书签的三个典型痛点：换词搜不到、目录越套越深、同一站点反复重复收藏。*

用上 AI Agent 之后，不少人想顺手让 AI 帮忙管链接，结果又多了两种新折腾。一种是另建一份 Markdown 外挂链接表，相当于人用 Chrome、Agent 用 Markdown，两边各维护一份，迟早不同步，平时在地址栏敲词还搜不到；另一种是给 Agent 单独起一个浏览器，登录态和书签全割裂了，协作反而更麻烦。

前阵子我把自己的 Chrome 书签重整了一遍，思路其实很简单：**不另建库，也不另开浏览器，把书签全部平铺在「其他书签」，把要点和受控标签直接写进标题，再配一个 585 行的零 Token 确定性脚本，让人和 AI 共管同一份原生 Chrome 书签**。

这套方式已经在我日常使用的 Chrome 里稳定跑了一段时间（具体实跑数据见文末）。人平时怎么用 Chrome 还是怎么用，地址栏搜索、登录态和云同步全复用；AI 也按同一份原生书签帮我收、帮我找，甚至找到后顺手把页面打开。代码和 Skill 已整理到 [chrome-bookmarks](https://github.com/samwei12/chrome-bookmarks)。

![Chrome「其他书签」全平铺实景：无嵌套文件夹，每条书签按「名称 · 要点 #标签」格式写入标题](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-real-flat.png)

*图 2：Chrome 书签管理器「其他书签」平铺实景，左侧无任何子文件夹层级，要点与 `#标签` 直接落在标题中。*

## 一、我怎么用：怎么存、怎么找、怎么打开

整套用法的核心只有一条约定：所有书签统一平铺在 Chrome 自带的「其他书签」（`Other Bookmarks`）根目录下，不建子文件夹，每条书签按统一格式写标题：

```text
名称 · 要点 #标签 #标签
```

- **名称**（≤30 字）：一眼认得出的站名或页面名，去掉网站自带的口号和长副标题。
- **要点**（≤40 字）：写清用途或收藏理由，补上网页原标题里没有、但以后搜索会想到的词。
- **标签**（1～5 个）：从现有受控词表里挑，ASCII 标签统一小写。

书签栏（`Bookmarks Bar`）留给人自己手动放高频入口，脚本不会擅自挪动它们，只靠 `lint` 提示。

### 1. 新增与整理：把链接丢给 Agent，先过脚本校验再按约定放行

平时碰到值得留存的网页，我不再手动点星标挑目录，直接把链接和一句收藏理由丢给 Agent 说“收进书签”。后面从读网页挑标签到过校验落盘，整条链路长这样：

![一条链接丢给 Agent，先过脚本硬校验再按 Skill 约定放行的对话收藏流程](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-add-flow.png)

*图 3：格式、词表与 URL 去重由本地 Python 脚本一次性校验并报全错误；扩词、删除和批量改动按 Skill 约定先停在预览等人确认。*

举个例子，带了不同 `utm_*` 跟踪参数的同一个页面，脚本归一化之后会直接认出来拦下，提示改走更新，不会越存越重。老书签想补要点或者调标签，同样一句话交给 Agent 改就行。

### 2. 日常检索与打开：人用 Chrome 原生能力，模糊记忆直接丢给 AI

书签按这套格式存进去以后，不只存起来省心，平时用也很顺手，人和 AI 各自走最直接的路径：

- **人自己找，直接靠 Chrome 原生能力**：不用换浏览器，也不用多装一套独立的书签管理软件。想找记不住域名的站点或文档时，直接在 Chrome 地址栏敲关键词，原生联想会同时匹配书签的名称、要点和标题里的标签词，选中就能进；想按 `#标签` 集中翻看时，装个解析标题标签的扩展（比如 Bookmark Tags）就能筛选，多端直接走 Chrome 云同步。
- **记不清名字，直接让 AI 帮你查、顺手打开**：脑子里只剩个模糊印象（比如“之前存的那个本地模型评测参考页在哪，帮我打开”）时，直接一句话丢给 Agent。它先用 `search` 按关键词和 `#标签` 组合查，搜不中再调 `list` 把几十上百条书签整表读进来做语义匹配。命中后不光报出链接和要点，还能让 Agent 经浏览器桥接在主 Chrome 里直接打开页面（脚本只管读写书签）。几十上百条的规模，整表读进上下文就够用了，没必要再搭一套向量检索。

![Chrome 地址栏输入关键词直接命中平铺书签的标题、要点与标签](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-real-omnibox.png)

*图 4：Chrome 地址栏输入「算法」后，原生联想直接命中书签名称、要点与标题中的 `#算法` 标签，无需进书签管理器就能直达 `/其他书签` 里的目标页面。*

## 二、为什么这样设计：几个关键取舍和踩过的坑

### 1. 为什么选平铺 + 标题标签，不建目录也不搞外挂

先看三种常见做法的结构和体验差异：

![原生文件夹、外挂或专用浏览器与平铺标签脚本三种方案结构与体验对比](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-comparison.png)

*图 5：从数据结构到人机日常体验，共用同一份原生平铺书签阻力最小。*

目录树最大的问题，是它要求你在收藏那一刻就押对以后不会变的分类，过半年关注重心一变，老目录立马变成包袱。外挂清单和专用浏览器虽然照顾了 Agent，但相当于人守着主浏览器、AI 守着另一套数据，两边迟早脱节。把要点和标签直接塞进原生书签标题，人用地址栏照常搜，Agent 一条正则就能拆回结构化字段，一份数据两边共用。

### 2. 为什么校验全沉到脚本，只把语义留给模型

如果直接让大模型手拼标题、自由起标签，用不了几天库里就会同时长出 `#工具`、`#tool`、`#实用工具` 几个近义标签，格式空格也会越改越散。

所以我把职责切得很干脆：**模型只管理解页面并填好字段；标题格式、词表约束和 URL 查重这类确定性校验，全沉到本地 Python 脚本里零 Token 拦住；高风险操作怎么确认，则写在 Skill 约定里配合兜底**：

- **受控词表防标签膨胀**：写入时只要出现词表外的新标签，脚本直接拒掉，并算出最相近的已有标签，连同最常用的 15 个标签一起打回给模型重选；真要扩词表必须显式加 `--new-tag` 声明。
- **默认预览、整批原子校验**：所有写命令默认只输出 dry-run 预览，显式加 `--apply` 才真正写入；批量修改里只要有一条超长、网址重复或标签不合规，整批全部拒掉，校验不过一条都不写。
- **按影响面做两级授权（Skill 约定）**：脚本这边保证默认不落盘、扩词必须显式声明，具体放行边界则写在 Skill 里。只用已有词表的单条新增和修改，校验通过直接落盘再汇报；新建标签、删除书签或批量改写，先停在预览清单等人确认再执行。

### 3. 读写链路选型和踩过的几个坑

这套脚本总共五百多行，核心读写架构如下：

![平铺标签与零 Token 确定性脚本直读写原生 Chrome 书签架构图](https://learner.oss-cn-hangzhou.aliyuncs.com/blog/chrome-bookmarks-flat-tags/chrome-bookmarks-architecture.png)

*图 6：只读命令离线直读本地 `Bookmarks` JSON，写入经主 Chrome 进程落盘并轮询回读确认。*

具体实现上，有三条踩过坑才定下来的选型经验：

- **读写分离，绝不直接改 `Bookmarks` 文件**：Chrome 跑着的时候内存里一直拿着书签树，外部硬改本地 JSON 文件很容易被 Chrome 覆盖掉，开了云同步云端也可能把本地修改盖回去。因此只读命令离线解析本地 `Bookmarks` JSON 做到秒开，写入则走 macOS `ScriptingBridge` 交给运行中的主 Chrome 自己落盘和同步，写前自动备份、写后轮询文件确认真正落盘。
- **按唯一主进程 PID 绑定，防止写偏**：机器上要是同时跑着带独立用户目录的后台自动化浏览器，按应用名调脚本很容易打到空白实例上；脚本会先过滤进程参数，锁定唯一主 Chrome 进程后再执行写入。
- **顺手兜住的浏览器怪脾气**：比如 Chrome 的 `move` 脚本接口一调用就会崩，脚本直接改成同批「先删后建」绕过；还有 macOS 目录权限适配、手机书签豁免这类底层踩坑记录，我都整理在仓库 [README](https://github.com/samwei12/chrome-bookmarks#实现细节与踩坑记录) 里了，需要二次开发时再按需翻就行。

## 三、实跑现状、边界和 30 秒上手

先交代实跑数据和适用边界：

- **库内状态**：写这篇时（2026-12），Chrome 里一共存着 **54 条书签、37 个标签**，`lint` 体检 **0 条不合规**，写前自动备份已留存 **12 份**历史快照。
- **代码体量**：主程序 `scripts/bookmarks.py` 单文件 **585 行**（仅依赖 `pyobjc-framework-ScriptingBridge`），配合 9 行包装脚本和 **16 条** pytest 单元测试。
- **平台与环境**：目前面向 macOS，装了 `uv` 就能跑；如果本机装了 Homebrew Python，包装脚本会优先切过去，避开部分环境下读不到 Chrome 目录的权限问题。只读查询离线可用；写入需要主 Chrome 在运行，并在 macOS 里给过“控制 Google Chrome”自动化权限。
- **定位边界**：适合几十到几百条“以后用到要能找到”的个人常用链接，用来替代难维护的书签文件夹。团队共享导航或临时稍后读清单不适合往里塞，没必要拿一个工具硬扛所有场景。

很多个人小数据其实不用为了迁就 AI 另起炉灶。把人平时用得顺手的原生工具守住，定一条简洁统一的格式，再用几百行零 Token 脚本管好边界，人和 Agent 各干各擅长的那一半就行。

### 30 秒上手

直接拉取 GitHub 仓库即可在命令行里跑一遍，或按仓库内的 `SKILL.md` 接入任意支持 Skill 的 Agent：

```bash
git clone https://github.com/samwei12/chrome-bookmarks.git
cd chrome-bookmarks

# 1. 只读查看现有标签词表与体检结果（不依赖 Chrome 启动）
./scripts/bookmarks tags
./scripts/bookmarks lint

# 2. 检索：关键词 + '#标签' 组合（Shell 下 # 须加引号），或全量输出给 Agent 语义判断
./scripts/bookmarks search docs '#工具'
./scripts/bookmarks list

# 3. 新增书签：默认只预览（dry-run），确认输出标题无误后在末尾加 --apply 真正写入
./scripts/bookmarks add \
  --url "https://example.com/docs" \
  --name "Example Docs" \
  --note "接口参数速查手册" \
  --tag 文档 --new-tag 文档
```

脚本默认读 Chrome `Local State` 里最近活跃的用户目录；要离线只读看其他 Profile 时加上 `CHROME_PROFILE="Profile 1"` 就行。`--apply` 写入只支持主 Chrome 当前活跃目录，跨目录会被脚本主动拦住。接入 Agent 时，把仓库里的 `SKILL.md` 和 `scripts/` 放进 Agent 的 Skill 目录，把入口路径指过去就能跑起来。

## 附录：开源仓库

- GitHub（代码、单测、Agent Skill 与底层踩坑记录）：https://github.com/samwei12/chrome-bookmarks
