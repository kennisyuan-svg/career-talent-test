const modelModules = {
  riasec: {
    label: "RIASEC职业兴趣",
    theory: "RIASEC职业兴趣模型",
    dimensions: {
      R: "现实型",
      I: "研究型",
      A: "艺术型",
      S: "社会型",
      E: "企业型",
      C: "常规型"
    }
  },
  gallup: {
    label: "Gallup优势",
    theory: "Gallup优势理论",
    dimensions: {
      executing: "执行力",
      influencing: "影响力",
      relationship: "关系建立",
      thinking: "战略思维"
    }
  },
  super: {
    label: "Super职业价值观",
    theory: "Super职业价值观理论",
    dimensions: {
      achievement: "成就",
      independence: "自主",
      recognition: "认可",
      relationships: "关系",
      support: "支持",
      conditions: "工作条件"
    }
  },
  scct: {
    label: "SCCT职业发展",
    theory: "社会认知职业发展理论",
    dimensions: {
      selfEfficacy: "自我效能",
      outcome: "结果预期",
      goals: "目标行动",
      supports: "支持与阻碍"
    }
  },
  bigfive: {
    label: "Big Five人格",
    theory: "Big Five人格理论",
    dimensions: {
      openness: "开放性",
      conscientiousness: "尽责性",
      extraversion: "外向性",
      agreeableness: "宜人性",
      stability: "情绪稳定性"
    }
  }
};

const questions = [
  {
    id: "R1",
    module: "riasec",
    dimension: "R/I/A/S/E",
    text: "公司让你参加一个跨部门改进项目，你最愿意承担哪类任务？",
    options: [
      { label: "检查设备、流程或工具，找出实际卡点", score: { riasec: { R: 2 } } },
      { label: "分析数据和原因，提出验证假设", score: { riasec: { I: 2 } } },
      { label: "设计展示材料，让方案更清楚有吸引力", score: { riasec: { A: 2 } } },
      { label: "访谈使用者，整理他们的真实需求", score: { riasec: { S: 2 } } },
      { label: "推动会议决策，争取资源让项目落地", score: { riasec: { E: 2 } } }
    ]
  },
  {
    id: "R2",
    module: "riasec",
    dimension: "I/A/S/E/C",
    text: "周末有半天时间参加一个体验活动，你会优先选哪一个？",
    options: [
      { label: "参加一个数据侦探工作坊，解开真实案例", score: { riasec: { I: 2 } } },
      { label: "参加短视频脚本或视觉海报创作", score: { riasec: { A: 2 } } },
      { label: "去公益活动现场做接待和沟通支持", score: { riasec: { S: 2 } } },
      { label: "参加商业模拟赛，负责谈判和销售", score: { riasec: { E: 2 } } },
      { label: "学习一套高效表格和资料归档方法", score: { riasec: { C: 2 } } }
    ]
  },
  {
    id: "R3",
    module: "riasec",
    dimension: "R/I/A/C",
    text: "一个新岗位要求你试做半天任务，哪种任务会让你更快进入状态？",
    options: [
      { label: "动手整理样品、调试工具或解决现场问题", score: { riasec: { R: 2 } } },
      { label: "阅读资料后写出判断依据和风险点", score: { riasec: { I: 2 } } },
      { label: "把复杂信息改写成易懂的图文说明", score: { riasec: { A: 2 } } },
      { label: "按照清单核对数据、合同或流程细节", score: { riasec: { C: 2 } } },
      { label: "先观察全局，再决定自己补位在哪里", score: { riasec: { I: 1, C: 1 } } }
    ]
  },
  {
    id: "R4",
    module: "riasec",
    dimension: "S/E/C/R",
    text: "团队准备上线一项新服务，你认为自己最能贡献什么？",
    options: [
      { label: "培训同事或用户，让大家更顺利上手", score: { riasec: { S: 2 } } },
      { label: "对外介绍价值，推动客户或伙伴接受", score: { riasec: { E: 2 } } },
      { label: "制定检查表，确保上线过程不遗漏", score: { riasec: { C: 2 } } },
      { label: "现场排查实际使用问题并快速修正", score: { riasec: { R: 2 } } },
      { label: "收集反馈后判断下一步优化方向", score: { riasec: { I: 1, S: 1 } } }
    ]
  },
  {
    id: "G1",
    module: "gallup",
    dimension: "executing/influencing/relationship/thinking",
    text: "项目只剩三天但进度落后，你通常会先做什么？",
    options: [
      { label: "列出剩余任务和负责人，先把交付节奏稳住", score: { gallup: { executing: 2 } } },
      { label: "和关键人沟通优先级，争取他们支持调整方案", score: { gallup: { influencing: 2 } } },
      { label: "确认每个人的压力点，重新安排配合方式", score: { gallup: { relationship: 2 } } },
      { label: "重新判断问题根因，删掉低价值动作", score: { gallup: { thinking: 2 } } },
      { label: "先做一个最小可交付版本，再边做边修正", score: { gallup: { executing: 1, thinking: 1 } } }
    ]
  },
  {
    id: "G2",
    module: "gallup",
    dimension: "thinking/influencing/relationship/executing",
    text: "你要向领导汇报一个新想法，准备时最重视什么？",
    options: [
      { label: "把逻辑、证据和备选方案准备完整", score: { gallup: { thinking: 2 } } },
      { label: "设计一个有说服力的开场和关键表达", score: { gallup: { influencing: 2 } } },
      { label: "提前了解相关人的担心和期待", score: { gallup: { relationship: 2 } } },
      { label: "准备时间表、资源清单和落地步骤", score: { gallup: { executing: 2 } } },
      { label: "先找一位可信同事试讲，收集反馈", score: { gallup: { relationship: 1, influencing: 1 } } }
    ]
  },
  {
    id: "G3",
    module: "gallup",
    dimension: "relationship/executing/thinking/influencing",
    text: "新人加入团队后，你最自然会提供哪类帮助？",
    options: [
      { label: "介绍团队习惯和关键联系人，帮对方融入", score: { gallup: { relationship: 2 } } },
      { label: "给一份任务清单和常见问题处理步骤", score: { gallup: { executing: 2 } } },
      { label: "解释业务背景，让对方理解为什么这样做", score: { gallup: { thinking: 2 } } },
      { label: "带对方参加重要会议，帮他获得可见度", score: { gallup: { influencing: 2 } } },
      { label: "先观察对方风格，再匹配合适的支持方式", score: { gallup: { relationship: 1, thinking: 1 } } }
    ]
  },
  {
    id: "G4",
    module: "gallup",
    dimension: "executing/influencing/relationship/thinking",
    text: "你负责一个没有明确答案的新任务，第一周最可能怎样推进？",
    options: [
      { label: "设定每日小目标，先持续产出可检查成果", score: { gallup: { executing: 2 } } },
      { label: "快速约关键人访谈，找到推动突破口", score: { gallup: { influencing: 2 } } },
      { label: "建立协作群，把信息和人连接起来", score: { gallup: { relationship: 2 } } },
      { label: "搭建判断框架，比较几条可能路径", score: { gallup: { thinking: 2 } } },
      { label: "做一版粗略原型，用反馈决定下一步", score: { gallup: { executing: 1, influencing: 1 } } }
    ]
  },
  {
    id: "S1",
    module: "super",
    dimension: "achievement/independence/recognition/conditions",
    text: "如果两个岗位薪资接近，你会更看重哪项差异？",
    options: [
      { label: "能解决有挑战的问题，并看到能力成长", score: { super: { achievement: 2 } } },
      { label: "有较大自主权，可以决定做事方式", score: { super: { independence: 2 } } },
      { label: "成果容易被看见，也有明确晋升机会", score: { super: { recognition: 2 } } },
      { label: "工作节奏健康，通勤和作息更可控", score: { super: { conditions: 2 } } },
      { label: "团队愿意提供指导，试错成本较低", score: { super: { support: 2 } } }
    ]
  },
  {
    id: "S2",
    module: "super",
    dimension: "relationships/support/achievement/recognition",
    text: "一份工作进入第六个月，你最希望它已经带给你什么？",
    options: [
      { label: "和同事形成可靠合作，沟通顺畅", score: { super: { relationships: 2 } } },
      { label: "遇到难题时有人指导，有资源可用", score: { super: { support: 2 } } },
      { label: "完成了几个能证明能力的项目", score: { super: { achievement: 2 } } },
      { label: "获得清晰评价，让别人知道我的贡献", score: { super: { recognition: 2 } } },
      { label: "形成稳定节奏，不长期透支生活", score: { super: { conditions: 2 } } }
    ]
  },
  {
    id: "S3",
    module: "super",
    dimension: "independence/conditions/relationships/support",
    text: "面对一个你很想要但制度还不成熟的机会，你会如何判断？",
    options: [
      { label: "只要能自主探索，我愿意接受不完善", score: { super: { independence: 2 } } },
      { label: "先确认边界、作息和基本保障是否清楚", score: { super: { conditions: 2 } } },
      { label: "看团队是否坦诚协作，能不能一起补位", score: { super: { relationships: 2 } } },
      { label: "看是否有导师、预算或工具支持", score: { super: { support: 2 } } },
      { label: "看它是否能成为履历上的关键成果", score: { super: { achievement: 1, recognition: 1 } } }
    ]
  },
  {
    id: "S4",
    module: "super",
    dimension: "achievement/recognition/relationships/conditions",
    text: "年终复盘时，哪种收获最会让你觉得这一年值得？",
    options: [
      { label: "完成了一个以前觉得很难的目标", score: { super: { achievement: 2 } } },
      { label: "被正式认可，获得更大的职责或头衔", score: { super: { recognition: 2 } } },
      { label: "建立了长期互信的合作关系", score: { super: { relationships: 2 } } },
      { label: "收入、时间和生活状态更平衡", score: { super: { conditions: 2 } } },
      { label: "能按自己的方法做事，并沉淀了经验", score: { super: { independence: 2 } } }
    ]
  },
  {
    id: "C1",
    module: "scct",
    dimension: "selfEfficacy/outcome/goals/supports",
    text: "你考虑转向一个新职业方向，第一步通常是什么？",
    options: [
      { label: "先做一个小任务，确认自己能不能上手", score: { scct: { selfEfficacy: 2 } } },
      { label: "研究这个方向的收入、成长和岗位需求", score: { scct: { outcome: 2 } } },
      { label: "设定三个月计划，列出每周行动", score: { scct: { goals: 2 } } },
      { label: "找从业者聊聊，确认资源和门槛", score: { scct: { supports: 2 } } },
      { label: "先参加一次短课或体验营再决定", score: { scct: { selfEfficacy: 1, outcome: 1 } } }
    ]
  },
  {
    id: "C2",
    module: "scct",
    dimension: "supports/selfEfficacy/goals/outcome",
    text: "学习一项新技能两周后遇到瓶颈，你会优先怎么处理？",
    options: [
      { label: "请教有经验的人，弄清楚卡在哪里", score: { scct: { supports: 2 } } },
      { label: "拆成更小练习，先恢复可完成感", score: { scct: { selfEfficacy: 2 } } },
      { label: "调整学习计划，把目标改得更可执行", score: { scct: { goals: 2 } } },
      { label: "重新判断这项技能对职业结果是否值得", score: { scct: { outcome: 2 } } },
      { label: "找一个真实任务练手，用结果检验学习", score: { scct: { selfEfficacy: 1, goals: 1 } } }
    ]
  },
  {
    id: "C3",
    module: "scct",
    dimension: "outcome/goals/supports/selfEfficacy",
    text: "你收到一个看起来不错的岗位邀请，但需要补足新技能，你最关注什么？",
    options: [
      { label: "补足后是否能带来长期职业回报", score: { scct: { outcome: 2 } } },
      { label: "入职前后能否安排清晰学习路径", score: { scct: { goals: 2 } } },
      { label: "公司是否提供培训、导师或试错空间", score: { scct: { supports: 2 } } },
      { label: "自己过去是否有学会类似技能的证据", score: { scct: { selfEfficacy: 2 } } },
      { label: "先谈一个过渡期，用实际表现逐步承担", score: { scct: { supports: 1, goals: 1 } } }
    ]
  },
  {
    id: "C4",
    module: "scct",
    dimension: "goals/selfEfficacy/outcome/supports",
    text: "如果你决定半年内换到更合适的方向，最能推动你行动的是？",
    options: [
      { label: "明确每月里程碑，并定期检查进度", score: { scct: { goals: 2 } } },
      { label: "不断完成小作品，积累自己做得到的证据", score: { scct: { selfEfficacy: 2 } } },
      { label: "看到目标岗位的真实机会和回报", score: { scct: { outcome: 2 } } },
      { label: "有人提供信息、反馈或内推机会", score: { scct: { supports: 2 } } },
      { label: "把目标告诉可信的人，让自己保持承诺", score: { scct: { goals: 1, supports: 1 } } }
    ]
  },
  {
    id: "B1",
    module: "bigfive",
    dimension: "openness/conscientiousness/agreeableness/stability",
    text: "会议中突然出现一个和原计划不同的新方案，你通常会怎么做？",
    options: [
      { label: "先探索它可能带来的新机会", score: { bigfive: { openness: 2 } } },
      { label: "检查它对时间表和交付标准的影响", score: { bigfive: { conscientiousness: 2 } } },
      { label: "听各方意见，尽量找到大家都能接受的版本", score: { bigfive: { agreeableness: 2 } } },
      { label: "保持冷静，先区分事实和情绪", score: { bigfive: { stability: 2 } } },
      { label: "主动总结争议点，推动会议继续前进", score: { bigfive: { extraversion: 2 } } }
    ]
  },
  {
    id: "B2",
    module: "bigfive",
    dimension: "conscientiousness/openness/stability/agreeableness",
    text: "你接到一个模糊任务，截止时间也不远，你会先做什么？",
    options: [
      { label: "列出交付标准、时间节点和风险清单", score: { bigfive: { conscientiousness: 2 } } },
      { label: "找几个不同案例，看看有没有新做法", score: { bigfive: { openness: 2 } } },
      { label: "先稳定心态，把任务拆到今天能开始", score: { bigfive: { stability: 2 } } },
      { label: "问清楚相关人的期待，避免误解", score: { bigfive: { agreeableness: 2 } } },
      { label: "快速组织一次讨论，把信息收拢起来", score: { bigfive: { extraversion: 2 } } }
    ]
  },
  {
    id: "B3",
    module: "bigfive",
    dimension: "agreeableness/extraversion/conscientiousness/stability",
    text: "同事对你的方案提出尖锐反馈，你最可能的反应是？",
    options: [
      { label: "先确认对方真正担心的点", score: { bigfive: { agreeableness: 2 } } },
      { label: "现场回应关键问题，并邀请继续讨论", score: { bigfive: { extraversion: 2 } } },
      { label: "把反馈整理成修改清单逐项处理", score: { bigfive: { conscientiousness: 2 } } },
      { label: "不急着防御，等情绪平稳后再判断", score: { bigfive: { stability: 2 } } },
      { label: "把反馈当作重新设计方案的机会", score: { bigfive: { openness: 2 } } }
    ]
  },
  {
    id: "B4",
    module: "bigfive",
    dimension: "openness/extraversion/agreeableness/conscientiousness",
    text: "团队要从零开始做一个内部分享活动，你会自然承担哪部分？",
    options: [
      { label: "设计主题和新颖形式，让内容更有启发", score: { bigfive: { openness: 2 } } },
      { label: "担任主持或串联人，带动现场节奏", score: { bigfive: { extraversion: 2 } } },
      { label: "照顾参与者体验，让不同人都愿意参与", score: { bigfive: { agreeableness: 2 } } },
      { label: "负责流程、物料和时间控制", score: { bigfive: { conscientiousness: 2 } } },
      { label: "处理临场变化，保证活动不被意外打乱", score: { bigfive: { stability: 2 } } }
    ]
  }
];

const careerProfiles = [
  {
    key: "productStrategy",
    title: "产品策略与业务分析型",
    intro: "你更适合把复杂问题拆清楚，再把用户、业务和落地路径连接起来。",
    careers: [
      ["产品经理 / 产品策划", "把需求、资源和交付节奏组织成可执行方案。"],
      ["商业分析 / 数据分析", "用结构化分析支持判断和决策。"],
      ["运营策略 / 增长运营", "围绕目标设计实验、复盘并优化结果。"],
      ["行业研究 / 咨询助理", "将信息整理为清晰判断和建议。"]
    ],
    fit: ({ scores }) =>
      getPercent(scores, "riasec", "I") * 0.3 +
      getPercent(scores, "gallup", "thinking") * 0.3 +
      getPercent(scores, "scct", "goals") * 0.2 +
      getPercent(scores, "bigfive", "conscientiousness") * 0.15 +
      getPercent(scores, "super", "achievement") * 0.05
  },
  {
    key: "creativeContent",
    title: "创意内容与品牌表达型",
    intro: "你适合把观察、审美和观点转化为内容、体验或传播方案。",
    careers: [
      ["内容策划 / 新媒体运营", "将主题、受众和表达方式组合成持续内容。"],
      ["品牌策划 / 市场传播", "围绕定位、创意和传播节奏设计方案。"],
      ["用户体验写作 / 体验设计助理", "让信息、流程和表达更清楚易用。"],
      ["教育内容设计", "把知识组织成可理解、可传播的学习内容。"]
    ],
    fit: ({ scores }) =>
      getPercent(scores, "riasec", "A") * 0.3 +
      getPercent(scores, "bigfive", "openness") * 0.25 +
      getPercent(scores, "super", "independence") * 0.2 +
      getPercent(scores, "gallup", "influencing") * 0.15 +
      getPercent(scores, "scct", "selfEfficacy") * 0.1
  },
  {
    key: "peopleDevelopment",
    title: "人才发展与客户支持型",
    intro: "你适合在理解他人需求、建立信任和促进成长的场景中发挥价值。",
    careers: [
      ["人力资源 / 招聘与发展", "识别人岗匹配，支持个人和组织成长。"],
      ["培训 / 学习发展", "设计学习路径并帮助他人提升能力。"],
      ["客户成功 / 咨询顾问", "理解客户问题并推动长期解决方案。"],
      ["项目协调 / 社群运营", "连接信息、人和资源，维持协作节奏。"]
    ],
    fit: ({ scores }) =>
      getPercent(scores, "riasec", "S") * 0.3 +
      getPercent(scores, "gallup", "relationship") * 0.25 +
      getPercent(scores, "super", "relationships") * 0.2 +
      getPercent(scores, "bigfive", "agreeableness") * 0.15 +
      getPercent(scores, "scct", "supports") * 0.1
  },
  {
    key: "businessGrowth",
    title: "商业拓展与机会开拓型",
    intro: "你适合在目标清楚但路径需要主动争取的环境中推进机会和结果。",
    careers: [
      ["商务拓展 / 渠道合作", "寻找机会、建立合作并推动落地。"],
      ["销售顾问 / 解决方案顾问", "理解需求、提出方案并促成结果。"],
      ["市场运营 / 活动运营", "组织资源，扩大影响并验证转化效果。"],
      ["创业项目助理", "在多任务环境中快速补位和推进。"]
    ],
    fit: ({ scores }) =>
      getPercent(scores, "riasec", "E") * 0.3 +
      getPercent(scores, "gallup", "influencing") * 0.25 +
      getPercent(scores, "bigfive", "extraversion") * 0.2 +
      getPercent(scores, "super", "recognition") * 0.15 +
      getPercent(scores, "scct", "outcome") * 0.1
  },
  {
    key: "operationsControl",
    title: "运营管理与流程控制型",
    intro: "你适合在标准、节奏和细节要求较高的工作中建立可靠交付。",
    careers: [
      ["运营管理 / 项目执行", "把目标拆成流程，并稳定推进交付。"],
      ["财务 / 审计 / 风控", "处理数据、规则和风险控制。"],
      ["质量管理 / 流程优化", "发现流程问题并持续改进。"],
      ["行政运营 / 综合管理", "保障组织运行顺畅和细节准确。"]
    ],
    fit: ({ scores }) =>
      getPercent(scores, "riasec", "C") * 0.3 +
      getPercent(scores, "gallup", "executing") * 0.25 +
      getPercent(scores, "bigfive", "conscientiousness") * 0.2 +
      getPercent(scores, "super", "conditions") * 0.15 +
      getPercent(scores, "scct", "goals") * 0.1
  },
  {
    key: "technicalResearch",
    title: "技术研究与专业解决型",
    intro: "你适合通过动手验证、专业分析或持续学习解决具体而复杂的问题。",
    careers: [
      ["技术支持 / 解决方案工程", "用专业知识定位问题并提供可行方案。"],
      ["数据处理 / 研究助理", "围绕证据、资料和方法进行深入分析。"],
      ["工具流程优化", "改善工具、系统或现场操作效率。"],
      ["专业服务助理", "在明确领域内积累技能并解决实际问题。"]
    ],
    fit: ({ scores }) =>
      Math.max(getPercent(scores, "riasec", "R"), getPercent(scores, "riasec", "I")) * 0.3 +
      getPercent(scores, "gallup", "thinking") * 0.25 +
      getPercent(scores, "scct", "selfEfficacy") * 0.2 +
      getPercent(scores, "super", "achievement") * 0.15 +
      getPercent(scores, "bigfive", "stability") * 0.1
  }
];

const profilePlainText = {
  productStrategy: {
    oneLine: "你像是那种能把一团乱麻慢慢理顺，并找到下一步怎么走的人。",
    person: [
      "你不太满足于只接任务，更习惯先弄清楚事情背后的原因和优先级。",
      "当信息很多、意见不一致时，你通常能把问题拆开，找到比较稳的判断依据。"
    ],
    strengths: [
      "你的优势在于分析、归纳和推进决策，适合处理需要判断力的复杂问题。",
      "你能把想法落到路径、节奏和取舍上，不容易停留在空泛讨论。"
    ],
    environment: [
      "适合目标清楚、允许讨论和复盘的团队。",
      "如果工作能提供真实问题、数据反馈和一定自主空间，你会更容易发挥。"
    ]
  },
  creativeContent: {
    oneLine: "你像是能把普通信息变得更有意思、更好理解的人。",
    person: [
      "你对表达方式、内容结构和新鲜角度比较敏感，容易看到别人没说清楚的地方。",
      "你不只是想完成任务，也会在意作品有没有观点、质感和被理解的可能。"
    ],
    strengths: [
      "你的优势在于创意表达、信息转译和内容组织。",
      "你适合把观察、审美和用户感受转化成文字、视觉、活动或体验方案。"
    ],
    environment: [
      "适合有创作空间、允许试错、重视审美和表达质量的环境。",
      "如果团队只看流程不看想法，或者长期要求机械重复，你可能会消耗得比较快。"
    ]
  },
  peopleDevelopment: {
    oneLine: "你像是很会看见人、理解人，也愿意把关系变成支持力量的人。",
    person: [
      "你做事时会自然考虑别人的感受、需求和配合状态。",
      "你通常不是只盯着任务本身，也会在意这个过程里人是否被理解、被支持。"
    ],
    strengths: [
      "你的优势在于沟通、陪伴、协调和建立信任。",
      "你适合在需要倾听、反馈、服务、辅导或长期关系维护的工作里发挥。"
    ],
    environment: [
      "适合氛围开放、沟通真诚、重视协作的团队。",
      "如果工作里有清晰支持系统，也允许你和人建立稳定连接，你会更有能量。"
    ]
  },
  businessGrowth: {
    oneLine: "你像是看到机会后愿意主动往前推、把事情谈成的人。",
    person: [
      "你对目标、机会和外部反馈比较敏感，遇到不确定的事也愿意先试着打开局面。",
      "你不太适合长期只做后台支持，更需要看见自己推动了什么结果。"
    ],
    strengths: [
      "你的优势在于表达、说服、资源连接和结果推进。",
      "你适合面对客户、伙伴、市场或项目关键人，推动想法变成真实机会。"
    ],
    environment: [
      "适合目标明确、反馈快、能看到业务结果的环境。",
      "如果有一定授权和资源，你会比在层层审批的环境中更容易发挥。"
    ]
  },
  operationsControl: {
    oneLine: "你像是能让事情变得更有秩序、更可靠、更少出错的人。",
    person: [
      "你会自然关注流程、细节、风险和交付质量。",
      "相比临时发挥，你更相信清晰标准、稳定节奏和持续改进。"
    ],
    strengths: [
      "你的优势在于执行、整理、检查和把复杂流程变得可控。",
      "你适合承担需要责任感、准确性和长期稳定产出的工作。"
    ],
    environment: [
      "适合边界清楚、规则透明、反馈稳定的环境。",
      "如果目标总是变化但没人说明原因，你可能会觉得难以安心投入。"
    ]
  },
  technicalResearch: {
    oneLine: "你像是愿意钻进去，把问题弄明白并找到实际解法的人。",
    person: [
      "你面对问题时，通常会先观察证据、验证方法，再给出判断。",
      "你不太满足于表面答案，更愿意通过学习、测试或动手处理来建立把握。"
    ],
    strengths: [
      "你的优势在于研究、排查、学习和专业解决问题。",
      "你适合处理需要耐心、逻辑和专业积累的任务。"
    ],
    environment: [
      "适合有学习空间、问题足够具体、可以持续打磨技能的环境。",
      "如果工作允许你沉下去分析和验证，而不是一直被打断，你会表现更稳定。"
    ]
  }
};

const plainSignalLabels = {
  riasec: {
    R: "动手解决实际问题",
    I: "分析和研究问题",
    A: "创意表达",
    S: "理解和支持他人",
    E: "推动机会和结果",
    C: "整理流程和细节"
  },
  gallup: {
    executing: "把事情落地",
    influencing: "影响和推动别人",
    relationship: "建立信任关系",
    thinking: "想清楚策略"
  },
  super: {
    achievement: "看重成长和成就",
    independence: "需要自主空间",
    recognition: "希望贡献被看见",
    relationships: "重视合作关系",
    support: "需要支持和资源",
    conditions: "在意稳定条件"
  },
  scct: {
    selfEfficacy: "靠小成功建立信心",
    outcome: "会评估现实回报",
    goals: "适合目标拆解",
    supports: "需要外部支持"
  },
  bigfive: {
    openness: "愿意尝试新想法",
    conscientiousness: "做事可靠有条理",
    extraversion: "适合主动连接外部",
    agreeableness: "善于照顾合作关系",
    stability: "面对压力较稳"
  }
};

const careerTraitCopy = {
  riasec: {
    R: {
      title: "喜欢直接解决实际问题",
      description: "遇到任务时，你更愿意先看现场、看工具、看具体问题，然后用实际行动把卡点处理掉。"
    },
    I: {
      title: "习惯先把问题想明白",
      description: "面对复杂情况时，你通常不会急着下结论，而是会先找原因、看证据，再决定怎么做。"
    },
    A: {
      title: "擅长把内容变得更有表达力",
      description: "你容易注意到信息怎么说更清楚、怎么呈现更有吸引力，也愿意把想法做成作品。"
    },
    S: {
      title: "能看见别人的真实需要",
      description: "你做事时会自然考虑人的感受和需求，适合在沟通、支持和服务场景里发挥。"
    },
    E: {
      title: "愿意主动推动机会",
      description: "当事情需要往前走时，你更愿意去沟通、争取资源、促成合作，而不是只等安排。"
    },
    C: {
      title: "喜欢把事情理顺",
      description: "面对复杂任务时，你习惯先整理流程和步骤，让事情变得更清晰、更容易推进。"
    }
  },
  gallup: {
    executing: {
      title: "能把想法真正做出来",
      description: "很多人停留在想法阶段，而你更愿意落实、推进和交付，让事情真的发生。"
    },
    influencing: {
      title: "善于推动别人一起行动",
      description: "你不只是自己做事，也会尝试说清楚价值、争取支持，让更多人愿意参与进来。"
    },
    relationship: {
      title: "重视信任和长期合作",
      description: "你会在意合作是否顺畅，也愿意花时间建立关系，让团队更容易一起往前走。"
    },
    thinking: {
      title: "擅长找到更清楚的判断方式",
      description: "你习惯把信息放进一个框架里看，找到关键问题，再决定下一步怎么推进。"
    }
  },
  super: {
    achievement: {
      title: "需要看到自己在成长",
      description: "如果一件事能让你变强、做出成果，你通常会更愿意投入，也更容易坚持。"
    },
    independence: {
      title: "喜欢自己安排工作节奏",
      description: "当拥有一定自主空间时，你通常能够发挥得更好，也更容易做出自己的判断。"
    },
    recognition: {
      title: "希望自己的贡献被看见",
      description: "你会在意努力是否被理解和认可，清楚的反馈会让你更有动力继续投入。"
    },
    relationships: {
      title: "在舒服的合作关系里更有能量",
      description: "当团队关系稳定、彼此尊重时，你更容易安心投入，也更愿意持续贡献。"
    },
    support: {
      title: "有资源支持时更容易起步",
      description: "面对新任务时，如果有人能给信息、反馈或工具，你会更快进入状态。"
    },
    conditions: {
      title: "需要稳定清楚的工作边界",
      description: "当规则、节奏和期待比较清楚时，你会更安心，也更容易把事情做扎实。"
    }
  },
  scct: {
    selfEfficacy: {
      title: "靠小成功建立信心",
      description: "你通常会通过一次次具体尝试来确认自己做得到，然后逐渐扩大挑战范围。"
    },
    outcome: {
      title: "会认真评估投入是否值得",
      description: "做选择时，你会看这个方向是否真的带来成长、机会或更现实的回报。"
    },
    goals: {
      title: "擅长把大目标拆成小步骤",
      description: "面对复杂目标时，你通常会先制定计划，再一步一步推进。"
    },
    supports: {
      title: "需要有人提供信息和反馈",
      description: "当身边有靠谱的人能给建议、资源或提醒时，你更容易做出行动。"
    }
  },
  bigfive: {
    openness: {
      title: "愿意尝试新的做法",
      description: "你不太排斥变化，也会对新角度、新工具和新机会保持好奇。"
    },
    conscientiousness: {
      title: "做事有条理，也愿意负责到底",
      description: "你通常会关注细节、节奏和完成质量，不太喜欢事情乱糟糟地推进。"
    },
    extraversion: {
      title: "愿意主动认识人和建立合作",
      description: "相比单独完成任务，你更愿意通过沟通和协作推动事情进展。"
    },
    agreeableness: {
      title: "很会照顾合作中的感受",
      description: "你能注意到别人是否理解、是否舒服，也愿意让合作过程更顺畅。"
    },
    stability: {
      title: "遇到压力时比较能稳住",
      description: "事情变复杂或出现变化时，你更容易先把情绪放稳，再处理真正的问题。"
    }
  }
};

const careerPrototypeData = {
  productStrategy: {
    jobs: [
      "产品经理",
      "商业分析师",
      "数据分析师",
      "用户研究员",
      "战略运营专员"
    ],
    majors: [
      "信息管理与信息系统",
      "工商管理",
      "统计学",
      "数据科学与大数据技术",
      "市场营销"
    ],
    industries: [
      "互联网产品",
      "企业服务软件",
      "金融科技",
      "咨询服务",
      "智能硬件"
    ]
  },
  creativeContent: {
    jobs: [
      "内容策划",
      "品牌策划",
      "新媒体运营",
      "用户体验文案",
      "教育内容设计师"
    ],
    majors: [
      "广告学",
      "传播学",
      "汉语言文学",
      "数字媒体艺术",
      "视觉传达设计"
    ],
    industries: [
      "品牌营销",
      "文化传媒",
      "在线教育",
      "消费品",
      "文旅与生活方式"
    ]
  },
  peopleDevelopment: {
    jobs: [
      "招聘专员",
      "培训专员",
      "客户成功经理",
      "职业规划顾问",
      "社群运营"
    ],
    majors: [
      "人力资源管理",
      "心理学",
      "教育学",
      "社会工作",
      "公共事业管理"
    ],
    industries: [
      "人力资源服务",
      "教育培训",
      "企业服务",
      "医疗健康服务",
      "公益与社会组织"
    ]
  },
  businessGrowth: {
    jobs: [
      "商务拓展经理",
      "销售顾问",
      "渠道经理",
      "市场活动运营",
      "解决方案顾问"
    ],
    majors: [
      "市场营销",
      "国际经济与贸易",
      "工商管理",
      "电子商务",
      "商务英语"
    ],
    industries: [
      "企业服务",
      "互联网平台",
      "消费品零售",
      "金融服务",
      "跨境贸易"
    ]
  },
  operationsControl: {
    jobs: [
      "项目执行专员",
      "运营管理专员",
      "财务分析专员",
      "审计助理",
      "流程优化专员"
    ],
    majors: [
      "会计学",
      "财务管理",
      "物流管理",
      "工业工程",
      "行政管理"
    ],
    industries: [
      "制造业",
      "物流供应链",
      "金融与审计",
      "企业运营管理",
      "公共服务"
    ]
  },
  technicalResearch: {
    jobs: [
      "技术支持工程师",
      "数据处理专员",
      "测试工程师",
      "研究助理",
      "解决方案工程师"
    ],
    majors: [
      "计算机科学与技术",
      "软件工程",
      "电子信息工程",
      "自动化",
      "应用统计学"
    ],
    industries: [
      "软件与信息技术",
      "人工智能",
      "智能制造",
      "科研与检测服务",
      "通信与电子"
    ]
  }
};

const homePage = document.getElementById("homePage");
const testPage = document.getElementById("testPage");
const resultPage = document.getElementById("resultPage");
const quizForm = document.getElementById("quizForm");
const answeredCount = document.getElementById("answeredCount");
const formHint = document.getElementById("formHint");
let latestCopyText = "";

function points(items) {
  return items.reduce((sum, [condition, value]) => sum + (condition ? value : 0), 0);
}

function getPercent(scores, moduleKey, dimensionKey) {
  return scores.percentages?.[moduleKey]?.[dimensionKey] || 0;
}

function showPage(page) {
  [homePage, testPage, resultPage].forEach((section) => section.classList.add("hidden"));
  page.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestions() {
  quizForm.innerHTML = questions.map((question, index) => {
    const optionHtml = question.options.map((option, optionIndex) => `
      <label class="option">
        <input type="radio" name="q${index}" value="${optionIndex}">
        <span>${option.label}</span>
      </label>
    `).join("");

    return `
      <article class="question-card">
        <div class="question-title">
          <span class="question-number">${String(index + 1).padStart(2, "0")}</span>
          <span>${question.text}</span>
        </div>
        <div class="options">${optionHtml}</div>
      </article>
    `;
  }).join("");
}

function updateAnsweredCount() {
  const answered = new FormData(quizForm);
  answeredCount.textContent = Array.from(answered.keys()).length;
  formHint.classList.remove("warning");
  formHint.textContent = "请完成全部题目后提交。";
}

function createEmptyRawScores() {
  const raw = {};
  Object.entries(modelModules).forEach(([moduleKey, module]) => {
    raw[moduleKey] = {};
    Object.keys(module.dimensions).forEach((dimensionKey) => {
      raw[moduleKey][dimensionKey] = 0;
    });
  });
  return raw;
}

function getSelectedAnswers(formData) {
  return questions.map((question, index) => {
    const value = formData.get(`q${index}`);
    if (value === null) return null;

    const optionIndex = Number(value);
    const option = question.options[optionIndex];
    return {
      questionId: question.id,
      questionNumber: index + 1,
      module: question.module,
      optionIndex,
      optionText: option.label,
      score: option.score
    };
  });
}

function saveCurrentAnswers() {
  const formData = new FormData(quizForm);
  const selected = questions.map((_, index) => {
    const value = formData.get(`q${index}`);
    return value === null ? null : Number(value);
  });
  localStorage.setItem("careerTalentAnswersV3", JSON.stringify(selected));
}

function restoreSavedAnswers() {
  const saved = localStorage.getItem("careerTalentAnswersV3");
  if (!saved) return;

  try {
    const selected = JSON.parse(saved);
    selected.forEach((optionIndex, questionIndex) => {
      if (optionIndex === null || optionIndex === undefined) return;
      const input = quizForm.querySelector(`input[name="q${questionIndex}"][value="${optionIndex}"]`);
      if (input) input.checked = true;
    });
  } catch (error) {
    localStorage.removeItem("careerTalentAnswersV3");
  }
}

function calculateScores(formData) {
  const raw = createEmptyRawScores();
  const moduleMax = Object.fromEntries(Object.keys(modelModules).map((moduleKey) => [moduleKey, 0]));
  const answers = getSelectedAnswers(formData);

  answers.forEach((answer, index) => {
    if (!answer) return;
    const question = questions[index];
    moduleMax[question.module] = (moduleMax[question.module] || 0) + 2;

    Object.entries(answer.score).forEach(([moduleKey, dimensions]) => {
      Object.entries(dimensions).forEach(([dimensionKey, value]) => {
        raw[moduleKey][dimensionKey] += value;
      });
    });
  });

  const moduleScores = {};
  const percentages = {};
  Object.keys(modelModules).forEach((moduleKey) => {
    const max = moduleMax[moduleKey] || 1;
    percentages[moduleKey] = {};

    Object.entries(raw[moduleKey]).forEach(([dimensionKey, value]) => {
      percentages[moduleKey][dimensionKey] = Math.round((value / max) * 100);
    });

    const topPercent = Math.max(...Object.values(percentages[moduleKey]));
    moduleScores[moduleKey] = topPercent;
  });

  return { answers, raw, percentages, moduleScores };
}

function getTopSignals(scores) {
  const top = {};
  Object.entries(scores.percentages).forEach(([moduleKey, dimensions]) => {
    top[moduleKey] = Object.entries(dimensions)
      .sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        return scores.raw[moduleKey][b[0]] - scores.raw[moduleKey][a[0]];
      })[0][0];
  });
  return top;
}

function selectProfile(scores) {
  const top = getTopSignals(scores);
  const ranked = careerProfiles
    .map((profile) => ({ ...profile, fitScore: profile.fit({ top, scores }) }))
    .sort((a, b) => b.fitScore - a.fitScore);

  return { profile: ranked[0], top };
}

function labelFor(moduleKey, dimensionKey) {
  return modelModules[moduleKey].dimensions[dimensionKey];
}

function plainLabelFor(moduleKey, dimensionKey) {
  return plainSignalLabels[moduleKey][dimensionKey];
}

function prototypeFor(profile) {
  return careerPrototypeData[profile.key];
}

function getTopCareerTraits(scores, top) {
  return Object.keys(modelModules)
    .map((moduleKey) => {
      const dimensionKey = top[moduleKey];
      return {
        moduleKey,
        dimensionKey,
        score: scores.percentages[moduleKey][dimensionKey],
        raw: scores.raw[moduleKey][dimensionKey],
        ...careerTraitCopy[moduleKey][dimensionKey]
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.raw - a.raw;
    });
}

function numberBadge(index) {
  return ["①", "②", "③", "④", "⑤"][index];
}

function getScoreSignature(option) {
  return JSON.stringify(Object.entries(option.score)
    .map(([moduleKey, dimensions]) => [
      moduleKey,
      Object.entries(dimensions).sort(([a], [b]) => a.localeCompare(b))
    ])
    .sort(([a], [b]) => a.localeCompare(b)));
}

function validateScoringModel() {
  const duplicated = questions.flatMap((question) => {
    const signatures = question.options.map(getScoreSignature);
    const uniqueCount = new Set(signatures).size;
    return uniqueCount === signatures.length ? [] : [question.id];
  });

  if (duplicated.length > 0) {
    console.warn("以下题目的选项存在完全相同的评分映射，请检查：", duplicated);
  }
}

function renderResults(scores, profile, top) {
  const plain = profilePlainText[profile.key];
  const prototype = prototypeFor(profile);
  const topTraits = getTopCareerTraits(scores, top);
  document.getElementById("prototypeLead").textContent = `可以先从「${prototype.jobs[0]}」开始了解`;
  document.getElementById("prototypeJobs").innerHTML = prototype.jobs.map((job) => `
    <span>${job}</span>
  `).join("");

  document.getElementById("oneLineSummary").textContent = plain.oneLine;
  document.getElementById("careerIntro").textContent = profile.intro;

  document.getElementById("scoreOverview").innerHTML = topTraits.map((trait, index) => `
    <article class="trait-card">
      <div class="trait-badge">${numberBadge(index)}</div>
      <div>
        <h4>${trait.title}</h4>
        <p>${trait.description}</p>
      </div>
    </article>
  `).join("");

  document.getElementById("personList").innerHTML = plain.person.map((text) => `
    <article class="insight-item">${text}</article>
  `).join("");

  const strengthSignals = [
    ["你最擅长从哪里开始", plainLabelFor("riasec", top.riasec)],
    ["你最大的优势是什么", plainLabelFor("gallup", top.gallup)],
    ["什么情况下你表现最好", plainLabelFor("bigfive", top.bigfive)]
  ];
  const strengthTitles = ["你最拿手的事", "什么样的任务容易让你出成绩"];

  document.getElementById("strengthList").innerHTML = [
    ...plain.strengths.map((text, index) => [strengthTitles[index], text]),
    ...strengthSignals
  ].map(([title, text]) => `
    <article class="insight-item">
      <strong>${title}</strong>
      <span>${text}</span>
    </article>
  `).join("");

  const environmentSignals = [
    ["你会在意什么", plainLabelFor("super", top.super)],
    ["你需要别人怎么帮你", plainLabelFor("scct", top.scct)]
  ];
  const environmentTitles = ["什么样的团队适合你", "什么样的环境会消耗你"];

  document.getElementById("environmentList").innerHTML = [
    ...plain.environment.map((text, index) => [environmentTitles[index], text]),
    ...environmentSignals
  ].map(([title, text]) => `
    <article class="insight-item">
      <strong>${title}</strong>
      <span>${text}</span>
    </article>
  `).join("");

  document.getElementById("careerList").innerHTML = prototype.jobs.map((job) => `
    <article class="career-item">
      <h3>${job}</h3>
    </article>
  `).join("");

  document.getElementById("majorList").innerHTML = prototype.majors.map((major) => `
    <span class="tag-item">${major}</span>
  `).join("");

  document.getElementById("industryList").innerHTML = prototype.industries.map((industry) => `
    <span class="tag-item">${industry}</span>
  `).join("");

  document.getElementById("theoryDetails").innerHTML = Object.entries(modelModules).map(([moduleKey, module]) => `
    <article class="score-card">
      <strong>${module.label}</strong>
      <p>${plainLabelFor(moduleKey, top[moduleKey])}</p>
      <small>对应理论维度：${labelFor(moduleKey, top[moduleKey])}</small>
    </article>
  `).join("");

  document.getElementById("summaryText").value = buildSummary(scores, profile, top);
  latestCopyText = buildCopyResult(plain, topTraits, prototype);
}

function buildSummary(scores, profile, top) {
  const plain = profilePlainText[profile.key];
  const prototype = prototypeFor(profile);
  const signalText = Object.keys(modelModules)
    .map((moduleKey) => plainLabelFor(moduleKey, top[moduleKey]))
    .join("；");
  const careerText = prototype.jobs.join("、");
  const majorText = prototype.majors.join("、");
  const industryText = prototype.industries.join("、");

  return `${plain.oneLine} ${profile.intro} 从这次选择看，我的几个明显信号是：${signalText}。可以优先了解的具体职业包括：${careerText}。大学专业可以关注：${majorText}。适合了解的行业包括：${industryText}。下一步可以选择1-2个职业，通过从业者访谈、短期项目、作品积累或岗位信息调研进行验证。`;
}

function buildCopyResult(plain, topTraits, prototype) {
  const traitText = topTraits
    .map((trait, index) => `${numberBadge(index)} ${trait.title}\n${trait.description}`)
    .join("\n\n");
  const careerText = prototype.jobs.map((job) => `- ${job}`).join("\n");

  return `一句话总结\n${plain.oneLine}\n\n职业特征TOP5\n${traitText}\n\n推荐职业\n${careerText}`;
}

function saveResult(scores, profile, top) {
  localStorage.setItem("careerTalentResultV2", JSON.stringify({
    scores,
    profileKey: profile.key,
    top,
    savedAt: new Date().toISOString()
  }));
  localStorage.removeItem("careerTalentResult");
}

function logDebugResult(scores, profile) {
  const prototype = prototypeFor(profile);
  console.log("职业与天赋匹配测试调试输出", {
    用户选择的答案数组: scores.answers,
    每个维度的原始得分: scores.raw,
    每个维度的百分比: scores.percentages,
    五个模块展示分: scores.moduleScores,
    最终推荐职业: prototype.jobs
  });
}

document.getElementById("startButton").addEventListener("click", () => {
  showPage(testPage);
});

document.getElementById("resetButton").addEventListener("click", () => {
  localStorage.removeItem("careerTalentResult");
  localStorage.removeItem("careerTalentResultV2");
  localStorage.removeItem("careerTalentAnswersV3");
  latestCopyText = "";
  quizForm.reset();
  updateAnsweredCount();
  showPage(homePage);
});

document.getElementById("copyButton").addEventListener("click", async () => {
  const textToCopy = latestCopyText || document.getElementById("summaryText").value;

  try {
    await navigator.clipboard.writeText(textToCopy);
    document.getElementById("copyButton").textContent = "已复制";
    setTimeout(() => {
      document.getElementById("copyButton").textContent = "📋 复制我的结果";
    }, 1600);
  } catch (error) {
    const summaryText = document.getElementById("summaryText");
    summaryText.value = textToCopy;
    summaryText.select();
    document.execCommand("copy");
  }
});

document.querySelectorAll(".feedback-button").forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.setItem("careerTalentFeedback", button.dataset.feedback);
    document.getElementById("feedbackMessage").textContent = "感谢你的反馈！";
  });
});

document.getElementById("retestButton").addEventListener("click", () => {
  localStorage.removeItem("careerTalentResult");
  localStorage.removeItem("careerTalentResultV2");
  localStorage.removeItem("careerTalentAnswersV3");
  localStorage.removeItem("careerTalentFeedback");
  latestCopyText = "";
  quizForm.reset();
  updateAnsweredCount();
  document.getElementById("feedbackMessage").textContent = "";
  showPage(homePage);
});

quizForm.addEventListener("change", () => {
  updateAnsweredCount();
  saveCurrentAnswers();
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(quizForm);

  if (Array.from(formData.keys()).length < questions.length) {
    formHint.textContent = "还有题目未完成，请检查后再提交。";
    formHint.classList.add("warning");
    return;
  }

  const scores = calculateScores(formData);
  const { profile, top } = selectProfile(scores);
  logDebugResult(scores, profile);
  renderResults(scores, profile, top);
  saveResult(scores, profile, top);
  showPage(resultPage);
});

validateScoringModel();
renderQuestions();
restoreSavedAnswers();
updateAnsweredCount();
