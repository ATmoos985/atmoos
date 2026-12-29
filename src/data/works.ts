export interface WorkMetric {
  label: string
  value: string
  detail: string
}

export interface WorkCaption {
  tag: string
  title: string
  body: string
}

export interface CoreProject {
  id: string
  number: string
  shortTitle: string
  title: string
  subtitle: string
  role: string
  period: string
  domain: string
  intro: string
  metrics: WorkMetric[]
  captions: WorkCaption[]
  boundary: string
  stack: string[]
}

export interface SideWork {
  id: string
  category: string
  title: string
  period: string
  summary: string
  highlights: string[]
  url?: string
  urlLabel?: string
}

export const coreProjects: CoreProject[] = [
  {
    id: 'film-aps',
    number: '01',
    shortTitle: '功能性薄膜全链路 APS',
    title: '上市功能性薄膜企业全链路 APS 系统',
    subtitle: '连续流拉膜排产 · 动态扰动沙箱 · 宽幅分切闭环',
    role: '核心算法研发',
    period: '2025.01 – 2026.12',
    domain: '光学膜混合制造',
    intro:
      '针对光学膜工厂“连续流拉膜 + 定制宽幅分切”混合生产场景，打通母卷排产、临场扰动与宽幅分切的核心算法闭环，并建立排程与 ERP/MES 的解耦边界。',
    metrics: [
      { label: '宽幅分切换刀', value: '55 → 47–48 组', detail: '86 委托 / 462 卷真实大单' },
      { label: '母卷得率 / 超产', value: '95.2% · 0 超产', detail: '百单级稳降 9–11 组换刀' },
      { label: '需求预测 WAPE', value: '48.1% → 22.3%', detail: '42 个月无泄露回测 · 季度 19.7%' }
    ],
    captions: [
      {
        tag: '业务痛点',
        title: '高耦合连续流与换刀爆炸',
        body: '月排产需同时兼顾 2,100+ 有向换型、换滤硬窗、不断档与高库存红线；分切侧同宽异单不可混拼易导致换刀稀碎，临场插单常被 ERP 强耦合锁死。'
      },
      {
        tag: '我的贡献',
        title: '双引擎排产 · 偶车归拢 · 扰动 V2',
        body: '主导分切列生成 + 多阶段 MIP 与偶车归拢（后引入 CutPlan HiGHS 反向升级）；将母卷重构为 CP-SAT 联合规划 + 零脏库内存回退；独立端到端交付扰动 V2 沙箱与月中截点预测回测。'
      },
      {
        tag: '落地边界',
        title: '母卷先动 · 分切异步 · 不直调 ERP',
        body: '母卷、分切与 ERP/MES 主链闭环跑通；需求预测受新品冷启动边界约束，明确收口为计划员参考面板而非自动强覆盖。'
      }
    ],
    boundary: '主链已闭环运行；需求预测定位于计划员波动分级参考面板',
    stack: ['OR-Tools CP-SAT', 'Column Generation', 'HiGHS', 'What-If 内存沙箱', 'SAP/MES 异步节拍']
  },
  {
    id: 'cutplan',
    number: '02',
    shortTitle: 'CutPlan 智能排样',
    title: '跨行业 1D/2D/异形智能排样下料系统（CutPlan）',
    subtitle: '零依赖 1D SDK · 自研 C++20 2D 核 · 工业 AI/MCP 底座',
    role: '独立研发',
    period: '2026.01 – 2026.12',
    domain: '跨行业下料产品',
    intro:
      '由项目一光学膜宽幅分切抽象孵化出的独立工业排样产品，覆盖膜材、布艺、板材与型材，贯通“余料复用 → 整卷下料 → 净采购反推 → AI 草案人审”。',
    metrics: [
      { label: '1D→2D 离线对照', value: '69.8% → 97.1%', detail: '新增采购卷 5 支减至 2 支' },
      { label: 'C++20 异形 / 避疵', value: '84.7%–96.0%', detail: '610mm 避疵 10s → 2.7–3.6s' },
      { label: '万件直刀 / 内存', value: '5.8× · -94.3%', detail: '1D 联排降换刀 17%–25%' }
    ],
    captions: [
      {
        tag: '业务起源',
        title: '从单厂分切抽象为通用产品',
        body: '解决人工套料废料高、随机疵点避让、长卷步进续切错位、零头余料账实不符，以及 1D 分卷与 2D 裁切脱节导致无法反推净采购的共性难题。'
      },
      {
        tag: '我的贡献',
        title: '全栈内核 + C++20 + 26 工具 MCP',
        body: '独立完成 1D 零依赖双引擎 SDK（OR-Tools + HiGHS）、从零编写 C++20 2D/异形与 CAM 刀路核，并落地 26 工具工业 MCP Server 与服务端 403 禁直扣隔离。'
      },
      {
        tag: '验证口径',
        title: '台账闭环演练与多组基准对照',
        body: '在车规功能膜客户模板完成 3 轮 27/27 全链路 1D→2D 台账平衡演练，并将 1D 2.0 双引擎与幅宽探测反向回哺至项目一。'
      }
    ],
    boundary: 'AI 仅生成预测草案，服务端 403 硬隔离禁止直扣实物库存',
    stack: [
      'C++20 CutKernel',
      'Clipper2 / NFP',
      'HiGHS / OR-Tools',
      'MCP Server (26 Tools)',
      'CAM 刀路'
    ]
  },
  {
    id: 'timefold-bz',
    number: '03',
    shortTitle: '标准 APS & 自研内核',
    title: '标准 APS 离散排程引擎与自主内核（timefold-solver-bz）',
    subtitle: '通用离散排程重构 · 100% ABI 兼容源码级求解器内核',
    role: '核心研发',
    period: '2024.07 – 2026.12',
    domain: '离散制造 & 求解器内核',
    intro:
      '面向注塑、电池等离散车间重构公司标准 Timefold 排程引擎；业务建模触顶后，针对社区版 1.33 五大底层性能硬墙，独立打造源码级自主求解器内核。',
    metrics: [
      { label: '千单注塑 60s 准交', value: '117 → 488 单', detail: '较原贪心 4.1× · 换型 -36%' },
      { label: '动态规则编译提速', value: '183×', detail: 'Groovy 59 → 10,849 步/秒' },
      {
        label: '自研内核 DAG / 归因',
        value: '+98.5% · 7.5μs',
        detail: '3s 吞吐 +135% · 归因 -98.8%'
      }
    ],
    captions: [
      {
        tag: '演进因果',
        title: '业务重构触顶后撞上社区版硬墙',
        body: '原高代码贪心在千单注塑仅 117/1,514 准交；重构标准引擎提至 483–488 后，大单压测暴露社区版单线程锁死、DAG 环检占 CPU 43.9% 等五大底层瓶颈。'
      },
      {
        tag: '我的贡献',
        title: '19 约束标准引擎 + ABI 兼容源码改造',
        body: '主导标准离散引擎（两阶段交期保护、万级滚动分解、电池多策略排程），并独立研发 timefold-solver-bz：增量动态拓扑图、确定性多线程局搜、零关闭税剖析与原地热归因。'
      },
      {
        tag: '上线边界',
        title: '严守 5 领域独立基准门禁',
        body: '标准引擎已交付生产（175 实单达 118/118 满额）；自研内核稳定版验证通过，候选版待空闲窗口收齐完整 5 领域门禁，生产暂保持默认社区版。'
      }
    ],
    boundary: '标准引擎已交付；自研内核候选版待 5 领域全量门禁封版后放行',
    stack: [
      'Timefold 1.33 Fork',
      'Incremental DAG',
      'Deterministic Multithread',
      'Groovy Cache',
      'JFR 剖析'
    ]
  },
  {
    id: 'solver-plat',
    number: '04',
    shortTitle: 'Solver-Plat 编排平台',
    title: '多求解器协同编排平台（Solver-Plat）',
    subtitle: '引擎无关异步黑板 · 异构求解协同 · 对外 SDK 与零库 Studio 1.0',
    role: '核心研发',
    period: '2026.07 – 2026.12',
    domain: '多范式优化底座',
    intro:
      '单一元启发式内核推至极限后仍缺全局 LP 上界与局部精确传播。从零设计引擎无关的多求解器协同编排平台，统一融合线性规划、规则归因、零 GC 快核与约束规划。',
    metrics: [
      {
        label: '千单 60s 逼近上限',
        value: '508 / 542 (93.7%)',
        detail: '30s 达 506 · 超旧引擎 +18 单'
      },
      {
        label: '零 GC 快核 / 前期 LP',
        value: '>60k/s · 10.6×',
        detail: 'LP 2.75s → 0.26s · CP-SAT 0 超时'
      },
      { label: '60s 峰值堆内存', value: '-40% ~ -55%', detail: '2.4 → 0.64–1.1 GB · 0 漂移' }
    ],
    captions: [
      {
        tag: '破局动机',
        title: '跳出单一求解器范式天花板',
        body: '单一引擎既缺 LP 严格上界与影子价，又难在重冲突局部做精确传播，且不同行业（离散/连续/下料）接入成本高、代码侵入重。'
      },
      {
        tag: '我的贡献',
        title: '6 模块物理隔离 · 异步黑板 · Studio 1.0',
        body: '抽象无损 IR、异步黑板、MAP-Elites 池与 D-UCB 仲裁，协同 HiGHS、Timefold、自研零 GC 快核与纯 IR CP-SAT；交付 6 大自描述约束卡片 SDK 与零库一体工作台 Studio 1.0。'
      },
      {
        tag: '实证边界',
        title: '570+ 轮只读消融 · 灰度隔离 HOLD',
        body: '大型注塑只读库 570+ 轮全零违约/零漂移（合批 96.3% 上限、空档 -42.7%），713+ 后端与 265 前端测试全绿；当前保持灰度隔离，待热搜索封版与非劣门禁达标后放行。'
      }
    ],
    boundary: '570+ 轮消融零违约；当前严守上线门禁保持灰度隔离（HOLD）',
    stack: [
      'HiGHS / GLOP',
      'Zero-GC FastKernel',
      'OR-Tools CP-SAT',
      'MAP-Elites / D-UCB',
      'SDK + Studio 1.0'
    ]
  }
]

export const sideWorks: SideWork[] = [
  {
    id: 'ai-agent-workflow',
    category: 'AI 工程 · Agent 编排',
    title: 'CarAgent 工作流平台 & Spec-Driven 多 Agent 研发流',
    period: '2026',
    summary:
      '将运筹与工程治理思维迁移至 AI Agent 系统：一边做生产级编排内核，一边用工程门禁约束日常研发 Agent 质量。',
    highlights: [
      'CarAgent：DAG 环检、HITL 人工审批挂起恢复、pgvector RAG 与只读 NL2SQL',
      '双宿主安全护栏 Hooks：拦截误写核心目录、高危 Git 操作与非只读 SQL',
      'Skill 静态体检 + 匿名 A/B 盲测评测 + 自进化防错案例库'
    ]
  },
  {
    id: 'atmoos-site',
    category: 'Astro · 个人开源',
    title: 'Atmoos 个人网站与公开笔记',
    period: '持续维护',
    summary:
      '基于 Astro 构建的纸墨风个人技术网站，用来发布简历、工程图解、算法教程与运筹优化思考。',
    highlights: [
      '极简纸面排版系统与原生 SVG 交互工程图版',
      '集成 KaTeX 数学公式、Mermaid 流程图与 Obsidian 风格 Callout'
    ],
    url: 'https://github.com/ATmoos985/atmoos',
    urlLabel: 'GitHub 源码'
  }
]
