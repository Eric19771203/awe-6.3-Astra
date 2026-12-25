# Awe 6.3 Astra · 作品案例展廊

> 精选 GPT-6.3 Astra 的视频、动画、3D 建模与实时交互案例。看作品、查原帖、学提示词与实现方法。

[在线展廊 / Live Gallery](https://eric19771203.github.io/awe-6.3-Astra/) · [案例数据 / Dataset](docs/cases.json) · [English](#english)

---

## 中文

### 项目简介

**Awe 6.3 Astra** 是一个独立运行的创意案例索引，面向 AI 影像创作者、三维设计师、开发者，以及研究代码驱动视觉内容的读者。它将分散在 X、GitHub 和作者作品网站上的公开展示整理成可搜索、可分类、可追溯的展廊。

重点不是单纯收集图片，而是把作品、提示词、技术栈和实现路径联系起来，帮助读者从有趣的演示找到可学习、可验证的制作思路。

### 在线访问

**[进入作品展廊](https://eric19771203.github.io/awe-6.3-Astra/)**

首个公开版本收录情况（2026 年 12 月 25 日 13:00 UTC 核查快照）：

| 类别 | 数量 | 内容 |
| --- | ---: | --- |
| 视频与动画 | 156 | 电影镜头、动画、科学可视化等 |
| 可玩 3D | 139 | 浏览器场景、模拟、游戏和交互体验 |
| 建模演示 | 52 | 模型、程序化几何、材质与渲染案例 |
| **合计** | **347** | 持续可扩展的历史档案 |

其中包含 340 个原始封面链接及 335 个原作者视频链接。页面顶部显示数据文件的最新核查时间和实时收录数量；上表仅记录首发快照。视频链接指向原作者发布的资源，部分内容可能因网络、地区、登录或原站策略而无法访问。

### 主要功能

- **可视化案例卡片：** 展示作品封面、类别、作者、日期和工具信息。
- **作品观看与试玩：** 打开原作者的视频、X 原帖、外部成品页或可玩场景。
- **全文关键词搜索：** 按作品名、作者、工具、提示词和实现说明查找案例。
- **分类浏览：** 全部、视频、可玩 3D、建模演示。视频筛选也包含建模演示。
- **提示词溯源：** 区分作者公开的原文或片段、摘要、未公开和未核实，不把推测写成原作者的提示词。
- **复现线索：** 标注 Three.js、WebGL、Blender、GLSL、C++、Unreal 等实际披露的技术，尽可能保留作者的源码、制作记录或演示链接。
- **独立部署：** 纯静态 HTML、CSS、JavaScript 和 JSON；浏览展廊无需 ChatGPT 账号、API Key、数据库或构建工具。

### 如何使用

1. 打开在线展廊，选择作品类别或搜索感兴趣的关键词。
2. 点击作品卡片查看详情。
3. 使用「打开成品」「进入可玩场景」「打开原作者视频」或「X 原帖」访问原始作品。
4. 查看「工具与入口」「提示词」「怎样复现」，结合原帖及作者资料学习。
5. 若提示词标为未公开或未核实，请将说明视为学习线索，而非作者的确切指令。

搜索建议：`Three.js`、`Blender`、`GLSL`、`雨夜`、`HDR`、`volumetric`、`C++`、`WebGPU`。可玩作品和离线渲染作品不要直接进行帧率对比。

### 项目结构

```text
awe-6.3-Astra/
├── README.md          # 中英文项目说明
└── docs/
    ├── index.html     # 展廊入口
    ├── gallery.js     # 数据加载、筛选、搜索和详情弹窗
    ├── style.css      # 视觉样式与响应式布局
    ├── cases.json     # 案例数据及核查时间
    └── .nojekyll      # GitHub Pages 直接发布静态文件
```

### 本地独立运行

确认安装了 Python 3（不需要额外 Python 包）：

```bash
git clone https://github.com/Eric19771203/awe-6.3-Astra.git
cd awe-6.3-Astra
python -m http.server 8000 --directory docs
```

Windows 如使用 Python Launcher，可执行 `py -m http.server 8000 --directory docs`。

在浏览器打开 **http://localhost:8000/**。请通过 HTTP 访问而不是双击 HTML 文件，因为浏览器可能限制 `file://` 页面加载本地 JSON。网站自身不需要外部服务，但封面、原作者视频与试玩页面仍需要访问对应的原站。

### 部署到 GitHub Pages

将仓库 fork 或克隆到自己的 GitHub 账号后：

1. 打开仓库的 **Settings（设置）→ Pages**。
2. 在 **Build and deployment（构建和部署）** 中，将 **Source（来源）** 设置为 **Deploy from a branch（从分支部署）**。
3. 选择 `main` 分支与 `/docs` 文件夹，保存。
4. 等待 Pages 部署完成，使用 GitHub 显示的公开网址访问。

项目使用相对路径加载资源，既支持域名根路径，也支持 `/<repository>/` 子路径部署。

### 案例数据与更新

`docs/cases.json` 顶层结构为 `checked`（最后核查时间，UTC ISO 8601）和 `cases`（案例数组）。

| 字段 | 说明 |
| --- | --- |
| `title` | 作品标题 |
| `author` | 原作者、组织或账号 |
| `date` | 原帖发布时间（UTC ISO 8601；界面以 JST 显示） |
| `kind` | `video`、`interactive` 或 `model` |
| `x` | 原始 X 帖子的链接，作为来源标识和去重依据 |
| `watch` | 主观看或试玩入口 |
| `mediaSource` | 原作者发布的视频链接，可选 |
| `poster` | 原站封面链接，可为空 |
| `source` | 作者资料、源码或其他核验来源 |
| `tools` | 已披露的工具与技术，字符串或字符串数组 |
| `promptStatus` | 提示词的公开与核验状态 |
| `prompt` | 可核实的原文、片段、摘要或未公开说明 |
| `how` | 实现细节与复现线索 |
| `relatedCase` / `relatedSource` / `relatedVideo` | 可选的相关作品、资料或早期版本链接 |

新增案例时，建议：

1. 确认原作者确实披露 Astra 的参与方式，保留模型组合与工程流程的区别。
2. 核验存在可观看视频或可玩的作品，记录原始发布日期。
3. 用原帖 status ID 和同一作品的标识去重，已有案例作为历史档案保留。
4. 只引用可确认的提示词；原文缺失时标明未公开或未核实。
5. 更新 `checked` 为实际核查时间，校验 JSON，再提交到 `main`。

```bash
python -m json.tool docs/cases.json > /dev/null
git add docs/cases.json
git commit -m "Update creative gallery cases"
git push
```

Windows PowerShell 可用 `python -m json.tool docs/cases.json > $null`。

**更新机制与站点运行是两回事。** GitHub Pages 随源码提交发布静态网站；此仓库不包含独立的 X 抓取器、模型调用密钥或已启用的自动采集工作流。若需要完全由 GitHub Actions 定时采集，需要另行配置获准的数据源、验证流程与发布策略。

### 收录原则、限制和贡献

- 优先作者原帖、作者演示与公开工程资料，保留出处。
- 作者自述的耗时、成本、模型与速度不等同于独立复现测试；不将不同条件下的案例作为统一基准测试。
- 外部作品由作者独立维护，本项目无法保证链接永久可访问或每个设备均可运行。
- 欢迎通过 [Issues](https://github.com/Eric19771203/awe-6.3-Astra/issues) 提出新案例、失效链接或信息修正。提交时附上原帖、作者、可观看入口及已公开的技术或提示词来源。
- 本仓库是公开资料索引，并非 OpenAI 或案例作者的官方产品。作品、商标、视频、图像与提示词的权利归相应权利人；公开链接不代表素材已获自由转载、下载或商业使用授权。本站不重新托管作者视频，也不声明第三方作品适用统一许可证。

---

## English

### Overview

**Awe 6.3 Astra** is an independently hosted visual index of creative work involving GPT-6.3 Astra, built for AI filmmakers, 3D artists, developers, and anyone studying code-driven visual production. The gallery organizes publicly available demonstrations from X, GitHub, and creator websites into a searchable collection with source attribution.

Its goal is to connect visible results with the prompts, implementation techniques and engineering decisions behind them, rather than simply collect screenshots.

### Live gallery

**[Open the live gallery](https://eric19771203.github.io/awe-6.3-Astra/)**

Initial public release snapshot, checked December 25, 2026 at 13:00 UTC:

| Category | Cases | Examples |
| --- | ---: | --- |
| Video & animation | 156 | Film shots, animation and scientific visualization |
| Playable 3D | 139 | Browser environments, games, simulations and interactive experiences |
| Modeling demos | 52 | Models, procedural geometry, materials and rendering |
| **Total** | **347** | An extensible historical archive |

The snapshot includes 340 original cover-image URLs and 335 creator video URLs. The gallery itself displays the current dataset count and last checked time. Videos and external interactive experiences are accessed at their original sources; availability may vary with network, region, sign-in requirements or publisher policies.

### Features

- **Visual case cards:** Covers, categories, creators, dates and disclosed tools.
- **Watch and explore:** Links to original videos, X posts, playable experiences and project pages.
- **Search:** Find cases by title, creator, tool, prompt or implementation notes.
- **Category filtering:** All, video, playable 3D and modeling demos. The video filter also includes modeling demos.
- **Prompt provenance:** Differentiates publicly disclosed prompts or excerpts from summaries, unpublished and unverified prompts.
- **Implementation references:** Where disclosed, preserves techniques such as Three.js, WebGL, Blender, GLSL, C++ and Unreal, together with source code or production notes.
- **Standalone hosting:** Static HTML, CSS, JavaScript and JSON; no ChatGPT account, API key, database or build tooling is required to browse the gallery.

### How to use

1. Open the gallery and choose a category or search for a topic.
2. Select a case card to open its details.
3. Follow the creator's work, video, playable scene or original X post.
4. Review the tools, prompt status and implementation notes with the linked source.
5. Treat unpublished or unverified prompts as research leads, not exact creator instructions.

Suggested searches: `Three.js`, `Blender`, `GLSL`, `HDR`, `volumetric`, `C++` or `WebGPU`. Avoid comparing offline renders and real-time browser demonstrations as if their runtime conditions were equivalent.

### Project structure

```text
awe-6.3-Astra/
├── README.md          # Bilingual documentation
└── docs/
    ├── index.html     # Gallery entry point
    ├── gallery.js     # Data loading, search, filters and detail dialogs
    ├── style.css      # Responsive visual styling
    ├── cases.json     # Dataset and verification timestamp
    └── .nojekyll      # Publish the static files directly on GitHub Pages
```

### Run locally

Install Python 3; no additional packages are necessary.

```bash
git clone https://github.com/Eric19771203/awe-6.3-Astra.git
cd awe-6.3-Astra
python -m http.server 8000 --directory docs
```

On Windows, `py -m http.server 8000 --directory docs` also works if the Python Launcher is installed.

Open **http://localhost:8000/** in your browser. Use HTTP rather than opening the HTML file directly, since browsers can restrict fetching local JSON from `file://` pages. Original covers, videos and playable scenes still require access to their external sources.

### Deploy on GitHub Pages

1. Fork the repository or create your own GitHub repository with these files.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set the source to **Deploy from a branch**.
4. Select the `main` branch and `/docs` folder, then save.
5. Wait for GitHub Pages to finish deploying and use the published URL.

Relative asset paths allow the website to work both at a domain root and under a repository subpath.

### Dataset and updates

The top-level object in `docs/cases.json` contains `checked` (the last verification time in UTC ISO 8601) and `cases` (an array of entries).

| Field | Description |
| --- | --- |
| `title` | Work title |
| `author` | Original creator, organization or account |
| `date` | Publication timestamp in UTC ISO 8601; displayed in JST |
| `kind` | `video`, `interactive` or `model` |
| `x` | Creator's original X post; provenance and deduplication key |
| `watch` | Primary viewing or playable link |
| `mediaSource` | Optional creator video URL |
| `poster` | Original cover-image URL, when available |
| `source` | Creator documentation, code repository or other verification source |
| `tools` | Disclosed tools and techniques; string or array of strings |
| `promptStatus` | Disclosure and verification status of the prompt |
| `prompt` | Verified wording, excerpt, summary or disclosure note |
| `how` | Implementation details and reproduction leads |
| `relatedCase` / `relatedSource` / `relatedVideo` | Optional related cases, resources or earlier versions |

For additions:

1. Confirm that the creator actually discloses Astra's role. Distinguish mixed-model workflows from single-model projects.
2. Verify a watchable or playable work and its original publication date.
3. Deduplicate using the original X status ID and the identity of the work; preserve older entries as an archive.
4. Clearly distinguish exact prompt quotations from excerpts, summaries and missing information.
5. Set `checked` to the actual verification time, validate JSON and commit to `main`.

```bash
python -m json.tool docs/cases.json > /dev/null
git add docs/cases.json
git commit -m "Update creative gallery cases"
git push
```

On Windows PowerShell, use `python -m json.tool docs/cases.json > $null` for validation.

**Data collection and site deployment are separate.** GitHub Pages publishes the static site when changes are committed. This repository does not include an independent X crawler, model API credentials, or an enabled automated collection workflow. An entirely autonomous GitHub Actions workflow would require separately authorized data sources, verification and publication policies.

### Editorial principles, limitations and contributions

- Prioritize first-hand creator posts, demos and engineering references.
- Creator-reported development time, spending, models and performance are not independently verified benchmark results unless explicitly stated.
- External works are maintained by their creators; this index cannot guarantee permanent link availability or compatibility on every device.
- [Open an issue](https://github.com/Eric19771203/awe-6.3-Astra/issues) to suggest a case, report a broken link or correct attribution. Include the original post, creator, watchable entry point and any publicly disclosed technical or prompt sources.
- This is an independent public-source index, not an official OpenAI or creator product. Third-party works, trademarks, videos, images and prompts belong to their respective rights holders. Public links do not grant unrestricted redistribution, downloading or commercial-use rights. The site does not rehost creator videos or assign a blanket license to third-party works.
