window.SITE_CONFIG = {
  ownerName: "学习者",
  siteName: "拾章",
};

window.LEARNING_RECORDS = [
  {
    lesson: 1,
    noteId: "ai-intro",
    course: "人工智能应用课",
    status: "已完成",
    title: "初认识人工智能",
    summary: "从基本概念出发，认识人工智能能做什么、如何工作，以及它在真实任务中的能力和边界。",
    gain: "先理解问题，再选择 AI 工具；把人工智能看作协作伙伴，而不是替自己思考的答案机器。",
    points: ["人工智能基本概念", "常见应用场景", "能力与使用边界"],
    color: "coral",
    icon: "AI",
  },
  {
    lesson: 2,
    noteId: "codex-deepseek-website",
    course: "人工智能应用课",
    status: "已完成",
    title: "利用 Codex 接入 DeepSeek，辅助编写网站程序",
    summary: "把需求拆解、模型能力与代码实现连接起来，体验 AI 辅助完成网站程序从想法到页面的过程。",
    gain: "学会把目标描述成清晰任务，通过 Codex 修改代码、接入 DeepSeek，并逐步检查运行结果。",
    points: ["需求拆解", "Codex 协作编程", "DeepSeek 接入"],
    color: "green",
    icon: "⌘",
  },
  {
    lesson: 3,
    noteId: "github-practice",
    course: "人工智能应用课",
    status: "已完成",
    title: "学习 GitHub 与 Skill",
    summary: "使用 GitHub 管理并发布作品，同时学习用 Skill 把重复工作整理成可复用的 AI 工作流。",
    gain: "不仅完成了网站发布，也开始理解如何把一类任务写成 Skill，让 Codex 以后都能按照同一套方法执行。",
    points: ["仓库与提交", "GitHub Pages", "Skill 基础", "可复用工作流"],
    color: "blue",
    icon: "GH",
  },
];

window.NOTES = [
  {
    id: "ai-intro",
    title: "初认识人工智能：从能力边界开始理解 AI",
    summary: "建立人工智能、机器学习、深度学习与生成式 AI 的基本框架，学会判断一个任务是否适合交给 AI。",
    category: "人工智能",
    tags: ["人工智能", "生成式AI", "基础概念"],
    date: "2026-12-05",
    updated: "2026-12-07",
    readTime: 10,
    progress: 100,
    featured: true,
    icon: "AI",
    accent: "coral",
    body: `
      <p class="lead">学习人工智能应用，第一步不是立刻记住更多工具名称，而是建立一张概念地图：AI 能处理什么，它如何给出结果，以及哪些结果仍然必须由人判断。</p>

      <h2 id="what-is-ai">人工智能不是一个单一工具</h2>
      <p><strong>人工智能</strong>是一个很大的领域，目标是让机器表现出类似人类智能的能力。机器学习是实现人工智能的一类方法，它通过数据学习规律；深度学习又是机器学习中的一类方法，使用多层神经网络处理复杂模式；生成式 AI 则侧重于根据已有模式生成文字、图片、代码等内容。</p>
      <div class="article-note-grid">
        <div><strong>人工智能</strong><span>研究机器的智能行为与应用</span></div>
        <div><strong>机器学习</strong><span>从数据中学习规律并完成预测</span></div>
        <div><strong>生成式 AI</strong><span>生成文字、图片、代码等新内容</span></div>
        <div><strong>大语言模型</strong><span>理解与生成自然语言的重要模型类型</span></div>
      </div>
      <p>这些概念是包含关系，而不是彼此替代。理解层级关系以后，看到“AI 工具”“大模型”“机器学习平台”等词时，就不会把它们混成同一个东西。</p>

      <h2 id="how-it-works">它如何生成一个回答</h2>
      <p>大语言模型会根据输入的上下文，预测接下来最可能出现的词元组合。它并不是像人一样查到一个固定答案，而是基于训练中形成的统计规律，生成一段看起来连贯、符合语境的内容。</p>
      <p>这也解释了两个常见现象：回答可能非常流畅，却不一定真实；同一个问题换一种表达，可能得到不同结果。因此，<strong>表达清晰</strong>和<strong>结果核验</strong>是使用 AI 的两项基本能力。</p>

      <h2 id="capabilities">AI 擅长什么</h2>
      <ul>
        <li>快速整理、改写和概括信息。</li>
        <li>根据示例生成初稿、代码或多种方案。</li>
        <li>识别文本和图片中的常见模式。</li>
        <li>帮助拆解任务、检查遗漏和提供反馈。</li>
      </ul>
      <p>这些能力共同指向一件事：AI 非常适合处理“有明确输入、允许迭代、结果可以被检查”的任务。</p>

      <h2 id="boundaries">必须知道的能力边界</h2>
      <p>AI 可能生成看似合理但并不存在的事实，这类内容通常被称为“幻觉”。它也可能受到训练数据中的偏见影响，在专业医疗、法律、财务或安全决策中不能直接替代人的责任。</p>
      <div class="article-callout">
        <span>我的判断原则</span>
        <p>越是结果重要、事实密集或涉及隐私的任务，越需要来源核验、人工判断和更严格的权限控制。</p>
      </div>

      <h2 id="application-method">应用 AI 的四步方法</h2>
      <p>第一，说明真正要解决的问题；第二，提供必要背景和约束；第三，要求 AI 给出过程或依据；第四，对结果进行测试和核验。把 AI 当作可以反复讨论的协作者，而不是一次提问就交出最终答案的机器。</p>
      <pre><code>目标：为学习笔记网站设计首页
背景：使用者是学生，需要在手机上阅读
约束：第一屏要看到课程记录和继续学习入口
输出：先给结构方案，再解释设计理由</code></pre>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>人工智能的价值不在于替我们思考，而在于放大我们的思考速度；最终判断仍然属于使用者。</blockquote>
      <p>以后再接触一个新的 AI 工具，我会先问三个问题：它解决什么问题？输入需要什么？输出如何验证？这三问比单纯收藏工具更重要。</p>
    `,
  },
  {
    id: "codex-deepseek-website",
    title: "用 Codex 接入 DeepSeek，完成一个网站程序的开发闭环",
    summary: "从需求拆解、页面搭建到模型接入和调试，整理 AI 协作编程完成网站程序的完整流程。",
    category: "编程实践",
    tags: ["Codex", "DeepSeek", "网站开发"],
    date: "2026-12-06",
    updated: "2026-12-07",
    readTime: 14,
    progress: 100,
    featured: true,
    icon: "⌘",
    accent: "green",
    body: `
      <p class="lead">这一节课的重点不是让 AI 一次写出“完美代码”，而是学会把开发任务拆成可以描述、可以生成、也可以验证的小步骤。</p>

      <h2 id="roles">先分清 Codex 与 DeepSeek 的角色</h2>
      <p>Codex 是帮助阅读、修改和调试代码的 AI 编程协作者；DeepSeek 提供可调用的模型能力。前者参与开发过程，后者可以作为网站功能的一部分，为最终用户生成回答或处理内容。</p>
      <div class="article-note-grid">
        <div><strong>Codex</strong><span>理解项目、编写代码、定位错误</span></div>
        <div><strong>DeepSeek API</strong><span>为网站提供模型推理能力</span></div>
      </div>

      <h2 id="requirement">第一步：把想法写成开发需求</h2>
      <p>模糊地说“帮我做一个网站”，AI 很难知道真正目标。有效的需求至少说明页面用途、目标用户、主要功能、视觉方向和技术限制。</p>
      <pre><code>做一个学习笔记网站：
1. 首页展示课程进度和最近笔记
2. 笔记支持分类、标签和搜索
3. 手机端可以正常阅读
4. 整体风格安静、像纸质学习手册
5. 使用纯 HTML、CSS 和 JavaScript</code></pre>
      <p>需求越具体，生成结果越容易检查。验收标准也应该提前说出来，例如“搜索能在输入后即时过滤笔记”。</p>

      <h2 id="build">第二步：让 Codex 分模块实现</h2>
      <p>一个可维护的网站通常不是一个巨大的文件。更合理的结构是让 HTML 描述页面、CSS 控制视觉、JavaScript 管理数据和交互，再把笔记内容放进独立的数据文件。</p>
      <div class="article-callout">
        <span>协作技巧</span>
        <p>每次只让 Codex 修改一个明确问题，并在修改后立即运行检查。小步迭代比一次提出十几个需求更容易定位错误。</p>
      </div>

      <h2 id="deepseek">第三步：安全地接入 DeepSeek</h2>
      <p>模型接口需要 API Key。API Key 相当于服务凭证，不能直接写在浏览器端 JavaScript 中，否则任何访问者都可能从页面请求中看到并盗用。</p>
      <pre><code>用户输入
  ↓
网站前端
  ↓
自己的后端接口
  ↓（密钥保存在服务器环境变量）
DeepSeek API
  ↓
生成结果返回页面</code></pre>
      <p>因此真实项目至少需要一层后端代理。静态网站适合展示页面和学习成果；涉及模型密钥时，应增加云函数、Serverless API 或独立后端服务。</p>

      <h2 id="debug">第四步：调试与验收</h2>
      <p>代码能显示不等于功能正确。我会逐项检查：按钮能否点击、搜索是否过滤、手机是否溢出、错误请求是否提示、刷新后数据是否仍然存在。发现问题时，把浏览器报错、触发步骤和预期结果一起交给 Codex。</p>
      <ul>
        <li>先复现问题，再修改代码。</li>
        <li>一次只改一个原因，避免多个变化互相干扰。</li>
        <li>修改后重新测试正常路径和异常路径。</li>
        <li>不要在截图、日志或公开代码中出现真实密钥。</li>
      </ul>

      <h2 id="delivery">第五步：形成可交付作品</h2>
      <p>真正完成的网站需要具备清晰结构和说明文档，并能被其他人打开。写 README、整理文件、检查移动端和准备部署，都是开发闭环的一部分，而不是“上线前顺手做的事”。</p>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>AI 编程的上限不取决于提示词有多长，而取决于我们能否把问题描述清楚，并认真验证生成结果。</blockquote>
      <p>我学会了把网站拆成页面、样式、数据、交互和部署几个层次。Codex 可以加速实现，但需求判断、安全意识和最终验收仍由开发者负责。</p>
    `,
  },
  {
    id: "github-practice",
    title: "学习 GitHub 与 Skill：让作品可发布，也让方法可复用",
    summary: "理解仓库、提交、分支和 Pages 的作用，并学习用 SKILL.md 将重复任务整理成 Codex 可复用的工作流。",
    category: "发布部署",
    tags: ["GitHub", "GitHub Pages", "Codex Skill", "工作流"],
    date: "2026-12-07",
    updated: "2026-12-07",
    readTime: 14,
    progress: 100,
    featured: true,
    icon: "GH",
    accent: "blue",
    body: `
      <p class="lead">GitHub 让作品可以被管理和发布，Skill 则让一类工作方法可以被保存和重复使用。这两者共同解决的，是如何把一次完成的工作变成以后还能继续使用的能力。</p>

      <h2 id="repository">仓库是项目的家</h2>
      <p><strong>Repository</strong> 通常简称仓库，包含项目文件以及这些文件的历史记录。一个学习笔记网站可以有 HTML 页面、样式文件、交互脚本、笔记数据和说明文档。</p>
      <p>仓库可以是公开的，也可以是私有的。公开仓库适合展示作品、接收反馈和参与开源协作；包含账号信息、密钥或个人隐私的项目必须使用私有仓库。</p>

      <h2 id="commit">提交记录一次有意义的修改</h2>
      <p><strong>Commit</strong> 是一次版本快照。每完成一个独立变化，就应该提交一次，并用清楚的说明告诉未来的自己或协作者：这次改了什么，以及为什么改。</p>
      <div class="article-note-grid">
        <div><strong>不好的提交</strong><span>update、修改一下、最终版</span></div>
        <div><strong>清楚的提交</strong><span>add three course records</span></div>
      </div>
      <p>清晰的提交历史能帮助我们比较版本，也能在出现问题时定位是哪次修改造成影响。</p>

      <h2 id="branch">分支让修改彼此隔离</h2>
      <p>分支可以理解为一条平行的工作路线。主分支保存相对稳定的版本，新功能可以放到单独分支开发，确认后再合并。小项目即使不常用多分支，也应该理解分支的作用。</p>
      <pre><code>main       稳定版本
  └─ feature/course-notes
             新课程笔记
             检查完成
             ↳ 合并回 main</code></pre>

      <h2 id="pages">用 GitHub Pages 发布网站</h2>
      <p>GitHub Pages 可以把仓库中的静态文件构建成公开网站。对纯 HTML、CSS 和 JavaScript 项目来说，不需要单独购买服务器。</p>
      <ul>
        <li>准备一个可以独立打开的 <code>index.html</code>。</li>
        <li>把资源路径写成相对路径，确保部署在子目录时也能加载。</li>
        <li>在仓库设置中启用 Pages，并选择发布分支和目录。</li>
        <li>等待构建完成后，访问 Pages 地址检查页面和资源。</li>
      </ul>
      <div class="article-callout">
        <span>部署检查</span>
        <p>不要只看首页是否出现。还要检查样式、脚本、图片、手机布局和站内跳转是否都能正常访问。</p>
      </div>

      <h2 id="workflow">我的发布流程</h2>
      <p>先确认本地文件完整，再创建仓库并上传；随后配置 Pages，等待构建，最后用公开地址重新测试。以后修改课程内容时，更新对应文件并生成新的提交即可。</p>
      <pre><code>整理文件
  → 创建仓库
  → 提交代码
  → 启用 GitHub Pages
  → 等待构建
  → 验证线上页面</code></pre>

      <h2 id="what-is-skill">Skill 是什么</h2>
      <p><strong>Skill</strong> 可以理解为一套写给 AI 的专项任务说明书。它把某个工作流的适用范围、操作步骤、注意事项和可用资源放在一起；当用户的任务与 Skill 的描述匹配时，Codex 就会读取它，并按其中的方法完成工作。</p>
      <p>普通的提示词通常只服务当前这一次对话，而 Skill 保存在文件中，可以被反复找到和复用。它解决的是“这件事我每次都希望 AI 按相同标准来做”的问题。</p>
      <div class="article-note-grid">
        <div><strong>一次提示词</strong><span>解决当前这一个任务</span></div>
        <div><strong>一个 Skill</strong><span>保存一类可重复的工作流程</span></div>
      </div>

      <h2 id="skill-structure">一个 Skill 的核心结构</h2>
      <p>Skill 通常包含一个 <code>SKILL.md</code>。文件开头的元数据说明它叫什么、适合在什么任务中使用；后面的正文保存具体步骤。复杂任务还可以附带模板、脚本或参考文档。</p>
      <pre><code>---
name: course-note
description: 将课程内容整理为结构化学习笔记
---

1. 提取课程主题与核心概念
2. 保留事实，不虚构个人经历
3. 整理知识点、实践步骤和收获
4. 输出到统一的笔记模板</code></pre>
      <p><code>name</code> 和 <code>description</code> 帮助 Codex 判断何时使用这个 Skill，因此描述应该具体说明它能做什么、适用于什么场景。</p>

      <h2 id="skill-writing">怎样写出可用的 Skill</h2>
      <ul>
        <li>只解决一类边界清晰的问题，不要把所有工作都塞进一个 Skill。</li>
        <li>先写清输入、步骤和输出，再补充容易出错的细节。</li>
        <li>把固定模板或重复代码放进配套资源，减少每次重新描述。</li>
        <li>使用后检查结果，再根据真实问题持续修改说明。</li>
        <li>使用第三方 Skill 前先查看它的说明和脚本，确认权限与安全边界。</li>
      </ul>

      <h2 id="skill-application">Skill 与 GitHub 的关系</h2>
      <p>GitHub 保存网站和项目的历史版本，Skill 保存完成某类工作的经验。两者可以配合使用：把自建 Skill 放进仓库，就能像管理代码一样管理它的修改记录，也方便在不同设备或团队成员之间共享。</p>
      <div class="article-callout">
        <span>我的理解</span>
        <p>GitHub 管理“作品怎样变化”，Skill 管理“AI 怎样做事”。前者沉淀结果，后者沉淀过程。</p>
      </div>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>真正可复用的不只是代码，还有完成任务的方法。</blockquote>
      <p>通过 GitHub，我可以发布和回看网站；通过学习 Skill，我开始把“怎样整理课程笔记、怎样检查和发布网站”整理成可以重复执行的步骤。这比只得到一个成品更接近长期能力。</p>
    `,
  },
];
