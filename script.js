let jobs = [
  {
    id: "lagou-1",
    title: "数据分析师",
    company: "字节跳动｜北京",
    track: "数据分析",
    summary: "负责抖音核心数据指标分析、用户增长模型研究，支持产品决策。",
    city: "北京",
    degree: "本科",
    skills: ["python", "sql", "tableau", "excel", "数据分析", "统计"],
    interests: ["数据分析", "增长", "商业分析"],
    keywords: ["用户增长", "指标体系", "留存分析", "报表", "可视化", "增长模型"],
    projects: ["数据分析", "增长", "分析"],
    salary: "25k-35k",
    preferredProfiles: ["dataAnalyst", "analyticalThinker"]
  },
  {
    id: "lagou-2",
    title: "产品经理",
    company: "腾讯｜深圳",
    track: "产品",
    summary: "负责某条产品线的整体规划、需求设计和上线运营，驱动增长。",
    city: "深圳",
    degree: "本科",
    skills: ["需求分析", "prd", "figma", "axure", "用户研究", "竞品分析"],
    interests: ["产品", "用户体验"],
    keywords: ["需求分析", "产品设计", "用户访谈", "原型设计", "prd", "迭代"],
    projects: ["产品", "设计"],
    salary: "30k-40k",
    preferredProfiles: ["productThinker", "userResearcher"]
  },
  {
    id: "lagou-3",
    title: "商业分析师",
    company: "美团｜北京",
    track: "商业分析",
    summary: "建立业务分析体系，通过数据驱动优化核心业务指标。",
    city: "北京",
    degree: "本科",
    skills: ["sql", "python", "数据分析", "excel", "统计"],
    interests: ["商业分析", "增长", "数据分析"],
    keywords: ["经营分析", "业务指标", "数据模型", "复盘", "增长"],
    projects: ["分析", "数据"],
    salary: "22k-32k",
    preferredProfiles: ["dataAnalyst", "analyticalThinker"]
  },
  {
    id: "lagou-4",
    title: "增长运营",
    company: "拼多多｜上海",
    track: "增长",
    summary: "负责平台用户拉新、留存、复购的增长策略和运营执行。",
    city: "上海",
    degree: "本科",
    skills: ["运营", "数据分析", "文案", "活动策划", "ab测试"],
    interests: ["增长", "用户运营", "互联网"],
    keywords: ["拉新", "留存", "复购", "ab测试", "增长策略", "复盘"],
    projects: ["增长", "运营"],
    salary: "18k-28k",
    preferredProfiles: ["operationManager", "businessOrganizer"]
  },
  {
    id: "lagou-5",
    title: "用户研究",
    company: "阿里巴巴｜杭州",
    track: "用户研究",
    summary: "进行用户访谈、问卷调研、可用性测试，为产品优化提供洞察。",
    city: "杭州",
    degree: "本科",
    skills: ["用户访谈", "问卷", "竞品分析", "数据分析", "研究报告"],
    interests: ["用户研究", "ux", "产品"],
    keywords: ["用户访谈", "可用性测试", "调研", "洞察", "研究报告"],
    projects: ["用户研究", "调研"],
    salary: "16k-24k",
    preferredProfiles: ["userResearcher", "researcher"]
  },
  {
    id: "lagou-6",
    title: "产品运营",
    company: "快手｜北京",
    track: "运营",
    summary: "负责内容平台的日常运营、活动策划和数据复盘。",
    city: "北京",
    degree: "本科",
    skills: ["excel", "文案", "活动策划", "用户运营", "数据复盘"],
    interests: ["运营", "产品运营", "内容"],
    keywords: ["活动策划", "内容运营", "数据复盘", "用户转化", "复盘"],
    projects: ["运营", "活动"],
    salary: "16k-24k",
    preferredProfiles: ["operationManager", "contentCreator"]
  },
  {
    id: "lagou-7",
    title: "BI工程师",
    company: "金融壹账通｜深圳",
    track: "数据分析",
    summary: "搭建BI看板，支持经营分析和多部门数据服务。",
    city: "深圳",
    degree: "本科",
    skills: ["sql", "python", "power bi", "tableau", "数据仓库", "etl"],
    interests: ["数据分析", "商业智能", "金融"],
    keywords: ["数据建模", "看板", "etl", "数据仓库", "sql", "可视化"],
    projects: ["数据", "分析"],
    salary: "24k-34k",
    preferredProfiles: ["dataAnalyst", "technicalDeveloper"]
  },
  {
    id: "lagou-8",
    title: "市场分析",
    company: "滴滴出行｜北京",
    track: "咨询研究",
    summary: "进行行业研究、竞品分析和市场策略规划。",
    city: "北京",
    degree: "本科",
    skills: ["研究", "ppt", "excel", "写作", "问卷", "访谈"],
    interests: ["市场研究", "咨询", "分析"],
    keywords: ["行业研究", "竞品分析", "市场趋势", "研究报告", "洞察"],
    projects: ["研究", "分析"],
    salary: "18k-28k",
    preferredProfiles: ["researcher", "businessOrganizer"]
  },
  {
    id: "lagou-9",
    title: "数据科学家",
    company: "蚂蚁集团｜杭州",
    track: "数据分析",
    summary: "从事机器学习模型开发和数据挖掘，优化风控和运营。",
    city: "杭州",
    degree: "硕士",
    skills: ["python", "sql", "机器学习", "统计", "数据建模"],
    interests: ["数据分析", "ai", "金融科技"],
    keywords: ["机器学习", "特征工程", "模型优化", "数据挖掘", "算法"],
    projects: ["数据科学", "建模"],
    salary: "28k-40k",
    preferredProfiles: ["technicalDeveloper", "dataAnalyst"]
  },
  {
    id: "lagou-10",
    title: "新媒体运营",
    company: "小红书｜上海",
    track: "内容运营",
    summary: "负责账号内容策划、短视频制作和粉丝运营。",
    city: "上海",
    degree: "本科",
    skills: ["文案", "短视频", "剪辑", "策划", "数据复盘"],
    interests: ["内容运营", "新媒体", "品牌"],
    keywords: ["选题策划", "内容创作", "数据复盘", "账号增长", "用户互动"],
    projects: ["内容", "运营"],
    salary: "14k-22k",
    preferredProfiles: ["contentCreator", "operationManager"]
  },
  {
    id: "lagou-11",
    title: "供应链分析",
    company: "顺丰科技｜深圳",
    track: "供应链",
    summary: "分析物流网络数据，优化配送效率和成本。",
    city: "深圳",
    degree: "本科",
    skills: ["sql", "excel", "统计", "优化", "物流知识"],
    interests: ["供应链", "运营分析", "物流"],
    keywords: ["物流优化", "数据分析", "成本控制", "效率提升"],
    projects: ["供应链", "优化"],
    salary: "18k-28k",
    preferredProfiles: ["analyticalThinker", "dataAnalyst"]
  },
  {
    id: "lagou-12",
    title: "风控策略分析师",
    company: "京东金融｜北京",
    track: "金融风控",
    summary: "参与风险指标监测、策略模型优化和风控体系建设。",
    city: "北京",
    degree: "本科",
    skills: ["python", "sql", "统计", "建模", "风险分析"],
    interests: ["风控", "金融科技", "数据"],
    keywords: ["风控模型", "风险指标", "策略优化", "特征工程", "建模"],
    projects: ["风控", "建模"],
    salary: "26k-36k",
    preferredProfiles: ["technicalDeveloper", "dataAnalyst"]
  },
  {
    id: "lagou-13",
    title: "教育产品经理",
    company: "学而思｜北京",
    track: "教育",
    summary: "负责在线教育平台产品设计和用户体验优化。",
    city: "北京",
    degree: "本科",
    skills: ["prd", "用户研究", "figma", "需求分析", "教育背景"],
    interests: ["产品", "教育", "用户体验"],
    keywords: ["产品设计", "用户体验", "教育理念", "迭代优化"],
    projects: ["产品", "教育"],
    salary: "20k-30k",
    preferredProfiles: ["productThinker", "userResearcher"]
  },
  {
    id: "lagou-14",
    title: "人力分析专员",
    company: "百度｜北京",
    track: "人力分析",
    summary: "利用人力数据优化招聘和人才发展策略。",
    city: "北京",
    degree: "本科",
    skills: ["excel", "sql", "数据分析", "统计", "hr知识"],
    interests: ["hr", "数据分析", "组织发展"],
    keywords: ["招聘数据", "人效分析", "人才画像", "组织优化"],
    projects: ["hr", "数据"],
    salary: "16k-24k",
    preferredProfiles: ["dataAnalyst", "businessOrganizer"]
  },
  {
    id: "lagou-15",
    title: "内容分析",
    company: "抖音｜北京",
    track: "内容运营",
    summary: "分析内容数据，挖掘用户喜好和内容规律。",
    city: "北京",
    degree: "本科",
    skills: ["sql", "python", "数据分析", "excel", "统计"],
    interests: ["内容", "数据分析", "增长"],
    keywords: ["内容分析", "用户喜好", "算法推荐", "数据驱动"],
    projects: ["内容", "分析"],
    salary: "20k-30k",
    preferredProfiles: ["dataAnalyst", "contentCreator"]
  },
  {
    id: "lagou-16",
    title: "游戏分析",
    company: "网易游戏｜杭州",
    track: "数据分析",
    summary: "分析游戏用户行为数据，优化游戏运营和货币化。",
    city: "杭州",
    degree: "本科",
    skills: ["sql", "python", "数据分析", "游戏知识"],
    interests: ["游戏", "数据分析"],
    keywords: ["用户行为分析", "游戏指标", "留存优化", "货币化"],
    projects: ["游戏", "分析"],
    salary: "22k-32k",
    preferredProfiles: ["dataAnalyst", "analyticalThinker"]
  },
  {
    id: "lagou-17",
    title: "运营分析",
    company: "爱奇艺｜北京",
    track: "增长",
    summary: "通过数据分析驱动内容运营和用户增长。",
    city: "北京",
    degree: "本科",
    skills: ["sql", "excel", "数据分析", "统计", "运营知识"],
    interests: ["运营", "增长", "数据"],
    keywords: ["运营指标", "增长分析", "用户复盘", "优化策略"],
    projects: ["运营", "增长"],
    salary: "18k-28k",
    preferredProfiles: ["dataAnalyst", "operationManager"]
  },
  {
    id: "lagou-18",
    title: "商业智能开发",
    company: "招商银行｜深圳",
    track: "数据分析",
    summary: "开发BI系统，支持经营决策。",
    city: "深圳",
    degree: "本科",
    skills: ["sql", "java", "power bi", "数据仓库", "etl"],
    interests: ["数据分析", "商业智能", "金融"],
    keywords: ["bi系统", "数据平台", "etl", "数据建模"],
    projects: ["数据", "开发"],
    salary: "25k-35k",
    preferredProfiles: ["technicalDeveloper", "dataAnalyst"]
  },
  {
    id: "lagou-19",
    title: "电商数据分析",
    company: "网易考拉｜北京",
    track: "商业分析",
    summary: "分析电商交易数据，优化转化率和客户价值。",
    city: "北京",
    degree: "本科",
    skills: ["sql", "python", "excel", "数据分析", "电商知识"],
    interests: ["商业分析", "电商", "增长"],
    keywords: ["转化率", "客户价值", "交易分析", "复盘"],
    projects: ["电商", "分析"],
    salary: "20k-30k",
    preferredProfiles: ["dataAnalyst", "analyticalThinker"]
  },
  {
    id: "lagou-20",
    title: "研究员",
    company: "36氪研究院｜北京",
    track: "咨询研究",
    summary: "从事行业研究、趋势分析和深度调研。",
    city: "北京",
    degree: "本科",
    skills: ["研究", "写作", "数据分析", "ppt", "访谈"],
    interests: ["研究", "咨询", "行业"],
    keywords: ["行业研究", "趋势分析", "深度调研", "研究报告"],
    projects: ["研究"],
    salary: "16k-26k",
    preferredProfiles: ["researcher", "businessOrganizer"]
  }
];

const sampleProfile = {
  name: "林语晨",
  major: "数据科学与大数据技术",
  education: "本科",
  city: "上海",
  skills: "Python, SQL, Excel, Tableau, 数据分析, 用户研究, PPT, 可视化",
  interests: "数据分析, 商业分析, 产品经理, 用户研究",
  projects: "电商用户留存分析项目：使用 Python 和 SQL 完成用户分层与流失归因；互联网平台运营实习：搭建周报报表并复盘活动转化；课程项目：完成教育产品竞品分析和用户访谈。",
  resume: "本科数据科学专业，有互联网运营实习经历。熟悉 Python、SQL、Excel 和 Tableau，可完成数据清洗、可视化和基础统计分析。做过电商用户留存分析项目，输出过指标看板和复盘结论，也参与过用户访谈、竞品分析和 PPT 汇报。"
};

const knownSkills = [
  "python", "sql", "excel", "tableau", "power bi", "figma", "axure", "ppt",
  "数据分析", "可视化", "用户研究", "用户访谈", "问卷", "竞品分析", "prd",
  "原型设计", "建模", "etl", "数据仓库", "ab测试", "活动策划", "运营", "文案",
  "短视频", "剪辑", "数据复盘", "研究报告", "统计", "需求分析", "沟通", "服务意识"
];

const cityList = [
  "北京", "上海", "广州", "深圳", "杭州", "南京", "苏州", "成都",
  "武汉", "西安", "天津", "重庆", "厦门", "长沙", "合肥", "青岛"
];

const majorHints = [
  "数据科学与大数据技术", "数据科学", "大数据技术", "统计学", "数学与应用数学",
  "金融工程", "计算机科学与技术", "软件工程", "信息管理与信息系统",
  "市场营销", "新闻传播", "广告学", "电子商务", "工商管理", "心理学", "工业设计",
  "教育技术学", "国际经济与贸易", "供应链管理", "人力资源管理"
];

const trackKeywords = [
  { name: "数据分析", words: ["数据分析", "sql", "python", "tableau", "power bi", "指标", "看板", "可视化", "数据清洗", "数据建模", "统计分析"] },
  { name: "商业分析", words: ["商业分析", "经营分析", "增长", "复盘", "用户增长", "商业洞察", "业务分析", "决策支持"] },
  { name: "产品经理", words: ["产品经理", "需求分析", "prd", "原型", "竞品分析", "用户访谈", "产品设计", "用户体验"] },
  { name: "用户研究", words: ["用户研究", "可用性测试", "用户访谈", "问卷", "洞察", "用户画像", "用户行为"] },
  { name: "产品运营", words: ["产品运营", "活动策划", "内容运营", "拉新", "转化", "复盘", "用户运营"] },
  { name: "增长运营", words: ["增长", "ab测试", "留存", "促活", "拉新", "增长策略", "用户增长"] },
  { name: "市场研究", words: ["市场研究", "行业研究", "洞察", "研究报告", "问卷", "市场分析"] },
  { name: "金融风控", words: ["风控", "风险分析", "建模", "指标监控", "金融", "风险管理"] }
];

const skillSynonyms = {
  "python": ["python", "py", "python编程"],
  "sql": ["sql", "mysql", "postgresql", "数据库"],
  "excel": ["excel", "vba", "数据透视表"],
  "tableau": ["tableau", "数据可视化", "bi工具"],
  "power bi": ["power bi", "powerbi", "微软bi"],
  "figma": ["figma", "设计工具", "原型设计"],
  "axure": ["axure", "原型工具"],
  "ppt": ["ppt", "powerpoint", "演示文稿"],
  "数据分析": ["数据分析", "数据处理", "数据挖掘"],
  "可视化": ["可视化", "图表", "数据展示"],
  "用户研究": ["用户研究", "用户调研", "ux研究"],
  "用户访谈": ["用户访谈", "访谈", "用户沟通"],
  "问卷": ["问卷", "调查问卷", "调研问卷"],
  "竞品分析": ["竞品分析", "竞争分析", "竞品调研"],
  "prd": ["prd", "产品需求文档", "需求文档"],
  "原型设计": ["原型设计", "产品原型", "界面设计"],
  "建模": ["建模", "数据建模", "模型搭建"],
  "etl": ["etl", "数据抽取", "数据处理"],
  "数据仓库": ["数据仓库", "数据存储", "数仓"],
  "ab测试": ["ab测试", "对照实验", "实验设计"],
  "活动策划": ["活动策划", "策划", "活动运营"],
  "运营": ["运营", "用户运营", "产品运营"],
  "文案": ["文案", "文案策划", "内容写作"],
  "短视频": ["短视频", "视频制作", "视频剪辑"],
  "剪辑": ["剪辑", "视频剪辑", "后期制作"],
  "数据复盘": ["数据复盘", "复盘分析", "数据分析"],
  "研究报告": ["研究报告", "报告撰写", "分析报告"],
  "统计": ["统计", "统计学", "统计分析"],
  "需求分析": ["需求分析", "需求调研", "需求挖掘"]
};

const industryKeywords = {
  "互联网": ["互联网", "科技", "互联网公司", "科技公司"],
  "金融": ["金融", "银行", "保险", "支付", "金融科技"],
  "教育": ["教育", "在线教育", "教育培训", "教育科技"],
  "电商": ["电商", "电子商务", "零售", "购物"],
  "游戏": ["游戏", "手游", "游戏开发", "游戏运营"],
  "媒体": ["媒体", "新媒体", "内容", "资讯"],
  "物流": ["物流", "供应链", "配送", "仓储"],
  "医疗": ["医疗", "健康", "医药", "医疗科技"]
};

const state = {
  profile: null,
  rankings: [],
  currentStep: 1,
  unlockedStep: 1
};

const profileForm = document.querySelector("#profileForm");
const loadSampleBtn = document.querySelector("#loadSampleBtn");
const enterDemoBtn = document.querySelector("#enterDemoBtn");
const analyzeBtn = document.querySelector("#analyzeBtn");
const parseResumeBtn = document.querySelector("#parseResumeBtn");
const resumeFileInput = document.querySelector("#resumeFile");
const resumeImportStatus = document.querySelector("#resumeImportStatus");
const jobResults = document.querySelector("#jobResults");
const jobSelect = document.querySelector("#jobSelect");
const jobCardTemplate = document.querySelector("#jobCardTemplate");
const gapListEl = document.querySelector("#gapList");
const adviceListEl = document.querySelector("#adviceList");
const rewriteSuggestionEl = document.querySelector("#rewriteSuggestion");
const wizardPages = [...document.querySelectorAll(".wizard-page")];
const wizardSteps = [...document.querySelectorAll(".wizard-step")];
const toAnalysisBtn = document.querySelector("#toAnalysisBtn");
const matchSummaryTitle = document.querySelector("#matchSummaryTitle");
const matchSummaryText = document.querySelector("#matchSummaryText");
const heroStepValue = document.querySelector("#heroStepValue");
const resultModal = document.querySelector("#resultModal");
const modalTitle = document.querySelector("#modalTitle");
const modalEyebrow = document.querySelector("#modalEyebrow");
const modalBody = document.querySelector("#modalBody");
const modalPrimaryBtn = document.querySelector("#modalPrimaryBtn");
const modalSecondaryBtn = document.querySelector("#modalSecondaryBtn");
const closeModalBtn = document.querySelector("#closeModalBtn");

let modalAction = null;

function normalizeTokens(text = "") {
  return text
    .toLowerCase()
    .replace(/[，。；：、/|]/g, ",")
    .split(/[\s,\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function dedupe(items) {
  return [...new Set(items)];
}

function containsKeyword(text = "", keyword = "") {
  return text.toLowerCase().includes(keyword.toLowerCase());
}

function expandSkillSynonyms(skill) {
  const normalizedSkill = skill.toLowerCase().trim();
  for (const [baseSkill, synonyms] of Object.entries(skillSynonyms)) {
    if (synonyms.some(syn => normalizedSkill.includes(syn) || syn.includes(normalizedSkill))) {
      return synonyms;
    }
  }
  return [normalizedSkill];
}

function calculateSemanticSimilarity(text1, text2) {
  const tokens1 = normalizeTokens(text1);
  const tokens2 = normalizeTokens(text2);

  if (tokens1.length === 0 || tokens2.length === 0) return 0;

  const expandedTokens1 = tokens1.flatMap(t => expandSkillSynonyms(t));
  const expandedTokens2 = tokens2.flatMap(t => expandSkillSynonyms(t));

  const intersection = expandedTokens1.filter(t => expandedTokens2.includes(t));
  const union = [...new Set([...expandedTokens1, ...expandedTokens2])];

  return intersection.length / union.length;
}

function detectIndustryFromProfile(profile) {
  const text = [profile.resume, profile.projects, profile.skills].join(" ").toLowerCase();
  const detected = [];

  for (const [industry, keywords] of Object.entries(industryKeywords)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      detected.push(industry);
    }
  }

  return detected;
}

function analyzeInputStrength(profile) {
  const factors = {
    hasName: !!profile.name?.trim(),
    hasMajor: !!profile.major?.trim(),
    hasSkills: profile.skills?.split(",").filter(s => s.trim()).length > 0,
    hasInterests: profile.interests?.split(",").filter(s => s.trim()).length > 0,
    hasProjects: !!profile.projects?.trim(),
    hasResume: !!profile.resume?.trim(),
    hasCity: !!profile.city?.trim(),
    skillsCount: profile.skills?.split(",").filter(s => s.trim()).length || 0,
    projectsLength: profile.projects?.length || 0,
    resumeLength: profile.resume?.length || 0
  };

  const score = [
    factors.hasName ? 1 : 0,
    factors.hasMajor ? 1 : 0,
    factors.hasSkills ? 1 : 0,
    factors.hasInterests ? 0.5 : 0,
    factors.hasProjects ? 1.5 : 0,
    factors.hasResume ? 2 : 0,
    factors.hasCity ? 0.5 : 0,
    Math.min(factors.skillsCount / 5, 1),
    Math.min(factors.projectsLength / 100, 1),
    Math.min(factors.resumeLength / 500, 1)
  ].reduce((a, b) => a + b, 0);

  return {
    score: Math.round((score / 9.5) * 100),
    level: score >= 7 ? "strong" : score >= 4 ? "medium" : "weak",
    factors
  };
}

function degreeScore(studentDegree, jobDegree) {
  const ladder = ["专科", "本科", "硕士", "博士"];
  return ladder.indexOf(studentDegree) >= ladder.indexOf(jobDegree) ? 1 : 0.55;
}

function trackFit(major, track) {
  const text = (major || "").toLowerCase();

  if (text.includes("数据") || text.includes("统计") || text.includes("数学")) {
    return ["数据分析", "增长", "金融风控", "供应链", "人力分析"].includes(track) ? 1 : 0.62;
  }
  if (text.includes("产品") || text.includes("交互") || text.includes("设计")) {
    return ["产品", "用户研究"].includes(track) ? 1 : 0.62;
  }
  if (text.includes("市场") || text.includes("传播") || text.includes("新闻")) {
    return ["运营", "内容运营", "咨询研究"].includes(track) ? 1 : 0.62;
  }
  if (text.includes("教育")) {
    return ["教育服务", "产品", "用户研究"].includes(track) ? 1 : 0.68;
  }

  return 0.72;
}

function extractStudentProfile(profile) {
  const resumeText = [profile.resume, profile.projects, profile.major, profile.skills].join(" ").toLowerCase();
  const features = [];

  // 检测技术开发能力
  const frontendSkills = ["html", "css", "javascript", "vue", "react", "angular", "前端", "web", "页面"];
  const backendSkills = ["java", "python", "node", "后端", "服务器", "api"];
  const mobilSkills = ["flutter", "swift", "kotlin", "移动", "app"];

  if (frontendSkills.some(skill => resumeText.includes(skill))) features.push("frontendDeveloper");
  if (backendSkills.some(skill => resumeText.includes(skill))) features.push("backendDeveloper");
  if (mobilSkills.some(skill => resumeText.includes(skill))) features.push("mobileDeveloper");

  // 检测数据分析能力
  const analysisSkills = ["sql", "python", "数据分析", "tableau", "power bi", "excel", "统计", "建模"];
  const analysisHits = analysisSkills.filter(skill => resumeText.includes(skill)).length;
  if (analysisHits >= 3) features.push("dataAnalyst");

  // 检测产品思维
  const productSkills = ["prd", "原型", "figma", "axure", "产品", "需求分析", "用户体验"];
  if (productSkills.some(skill => resumeText.includes(skill))) features.push("productThinker");

  // 检测用户研究能力
  const researchSkills = ["用户研究", "用户访谈", "问卷", "调研", "竞品分析", "ux"];
  if (researchSkills.some(skill => resumeText.includes(skill))) features.push("userResearcher");

  // 检测运营能力
  const operationSkills = ["运营", "活动策划", "文案", "ab测试", "用户增长", "留存", "复购"];
  const operationHits = operationSkills.filter(skill => resumeText.includes(skill)).length;
  if (operationHits >= 2) features.push("operationManager");

  // 检测内容创作能力
  const contentSkills = ["文案", "短视频", "剪辑", "创意", "选题", "内容策划"];
  if (contentSkills.some(skill => resumeText.includes(skill))) features.push("contentCreator");

  // 检测社团/组织能力
  const orgSkills = ["社团", "主席", "负责人", "组织", "策划", "协调", "领导", "项目经理"];
  if (orgSkills.some(skill => resumeText.includes(skill))) features.push("businessOrganizer");

  // 检测研究能力
  const analyticalSkills = ["研究", "论文", "报告", "分析", "洞察", "趋势"];
  const analyticalHits = analyticalSkills.filter(skill => resumeText.includes(skill)).length;
  if (analyticalHits >= 2) features.push("researcher");

  // 检测技术研发能力
  const techSkills = ["c++", "算法", "数据结构", "系统设计", "架构", "框架", "库"];
  if (techSkills.some(skill => resumeText.includes(skill))) features.push("technicalDeveloper");

  return features;
}

function getDynamicWeights(inputStrength) {
  const baseWeights = {
    skills: 0.33,
    interests: 0.15,
    keywords: 0.18,
    projects: 0.10,
    city: 0.07,
    degree: 0.02,
    track: 0.02,
    features: 0.13
  };

  if (inputStrength.level === "weak") {
    return {
      skills: 0.25,
      interests: 0.25,
      keywords: 0.15,
      projects: 0.10,
      city: 0.10,
      degree: 0.05,
      track: 0.05,
      features: 0.05
    };
  }

  if (inputStrength.level === "medium") {
    return {
      skills: 0.30,
      interests: 0.18,
      keywords: 0.18,
      projects: 0.12,
      city: 0.08,
      degree: 0.03,
      track: 0.03,
      features: 0.08
    };
  }

  return baseWeights;
}

function calculateMatch(profile, job) {
  const inputStrength = analyzeInputStrength(profile);
  const weights = getDynamicWeights(inputStrength);

  const skillTokens = dedupe(normalizeTokens(profile.skills));
  const interestTokens = dedupe(normalizeTokens(profile.interests));
  const profileText = [profile.resume, profile.projects, profile.major, profile.skills].join(" ").toLowerCase();

  const skillHits = job.skills.filter((skill) => {
    const skillLower = skill.toLowerCase();
    return skillTokens.some((token) => {
      const tokenLower = token.toLowerCase();
      return skillLower.includes(tokenLower) || tokenLower.includes(skillLower);
    });
  });

  const expandedInterestTokens = interestTokens.flatMap(t => expandSkillSynonyms(t));
  const interestHits = job.interests.filter((interest) => {
    const interestLower = interest.toLowerCase();
    return expandedInterestTokens.some((token) => {
      const tokenLower = token.toLowerCase();
      return interestLower.includes(tokenLower) || tokenLower.includes(interestLower);
    });
  });

  const keywordHits = job.keywords.filter((keyword) => containsKeyword(profileText, keyword));
  const projectHits = job.projects.filter((hint) => containsKeyword(profile.projects, hint) || containsKeyword(profile.resume, hint));
  const cityHit = profile.city && containsKeyword(job.city, profile.city) ? 1 : 0;

  const studentFeatures = extractStudentProfile(profile);
  const jobPreferredProfiles = job.preferredProfiles || [];
  const featureMatches = studentFeatures.filter(feat => jobPreferredProfiles.includes(feat)).length;
  const featureBonus = featureMatches > 0 ? (featureMatches / jobPreferredProfiles.length) * weights.features : 0;

  const semanticBonus = calculateSemanticSimilarity(
    [profile.skills, profile.interests].join(" "),
    [job.skills.join(" "), job.interests.join(" "), job.keywords.join(" ")].join(" ")
  ) * 0.05;

  const industryBonus = inputStrength.level === "strong" ? (() => {
    const detectedIndustries = detectIndustryFromProfile(profile);
    const jobCompany = job.company;
    for (const industry of detectedIndustries) {
      if (industryKeywords[industry]?.some(keyword => jobCompany.includes(keyword))) {
        return 0.03;
      }
    }
    return 0;
  })() : 0;

  const score = Math.max(
    35,
    Math.min(
      98,
      Math.round(
        (
          (skillHits.length / Math.max(job.skills.length, 1)) * weights.skills +
          (interestHits.length / Math.max(job.interests.length, 1)) * weights.interests +
          (keywordHits.length / Math.max(job.keywords.length, 1)) * weights.keywords +
          (projectHits.length / Math.max(job.projects.length, 1)) * weights.projects +
          cityHit * weights.city +
          degreeScore(profile.education, job.degree) * weights.degree +
          trackFit(profile.major, job.track) * weights.track +
          featureBonus +
          semanticBonus +
          industryBonus
        ) * 100
      )
    )
  );

  return {
    ...job,
    score,
    reason: buildReason(score, skillHits, interestHits, keywordHits, cityHit, featureMatches, semanticBonus > 0.02, industryBonus > 0),
    inputStrength: inputStrength.level
  };
}

function buildReason(score, skillHits, interestHits, keywordHits, cityHit, featureMatches, semanticMatch = false, industryMatch = false) {
  const reasons = [];

  if (skillHits.length) reasons.push(`技能命中 ${skillHits.slice(0, 3).join("、")}`);
  if (interestHits.length) reasons.push(`兴趣方向贴近 ${interestHits.join("、")}`);
  if (keywordHits.length) reasons.push(`简历中已体现 ${keywordHits.slice(0, 2).join("、")}`);
  if (cityHit) reasons.push("满足意向城市偏好");
  if (featureMatches && featureMatches > 0) reasons.push(`背景特征高度匹配 ✨`);
  if (semanticMatch) reasons.push(`语义相似度较高 🧠`);
  if (industryMatch) reasons.push(`行业方向契合 🏢`);
  if (!reasons.length) reasons.push("具备基础潜力，但需要补足经历表达");

  return `综合匹配度 ${score} 分，${reasons.join("；")}。`;
}

function rankJobs(profile) {
  return jobs.map((job) => calculateMatch(profile, job)).sort((a, b) => b.score - a.score);
}

function renderProfileDigest(profile, rankings) {
  const top = rankings[0];
  const second = rankings[1];
  const top3Average = Math.round(rankings.slice(0, 3).reduce((sum, item) => sum + item.score, 0) / 3);
  const cityHits = rankings.filter((item) => item.city === profile.city).length;
  const trackCounter = {};

  rankings.slice(0, 4).forEach((item) => {
    trackCounter[item.track] = (trackCounter[item.track] || 0) + 1;
  });

  const preferredTrack = Object.entries(trackCounter).sort((a, b) => b[1] - a[1])[0]?.[0] || "综合方向";

  // 提取学生特征并生成特征描述
  const studentFeatures = extractStudentProfile(profile);
  const featureDescriptions = {
    frontendDeveloper: "🎨 前端开发者",
    backendDeveloper: "⚙️ 后端开发者",
    mobileDeveloper: "📱 移动开发者",
    dataAnalyst: "📊 数据分析师",
    productThinker: "🎯 产品思维",
    userResearcher: "👥 用户研究者",
    operationManager: "📈 运营推手",
    contentCreator: "✍️ 内容创作者",
    businessOrganizer: "🎪 组织能力强",
    researcher: "🔍 研究型人才",
    technicalDeveloper: "🖥️ 技术研发者"
  };

  const detectedFeatures = studentFeatures.map(f => featureDescriptions[f]).filter(Boolean);

  const profileDigest = document.querySelector("#profileDigest");
  profileDigest.innerHTML = `
    <p><strong>${profile.name || "该学生"}</strong> 当前更适合优先投递 <strong>${top.track}</strong> 赛道，建议先冲刺 <strong>${top.title}</strong>，再把 <strong>${second.title}</strong> 作为平行备选。</p>
    ${detectedFeatures.length > 0 ? `<p>🎯 <strong>学生背景特征：</strong>${detectedFeatures.join(" • ")}</p>` : ""}
    <p>从输入画像看，学生已经具备一定的分析能力，同时对 ${dedupe(normalizeTokens(profile.interests)).slice(0, 3).join("、") || "综合岗位"} 有明确兴趣，适合优先精投高匹配岗位，再根据反馈扩展投递面。</p>
    <p>当前 Top3 平均匹配分为 <strong>${top3Average}</strong>，如果继续强化关键词表达和量化成果，简历通过初筛的概率还会进一步提升。</p>
  `;

  document.querySelector("#coverageValue").textContent = `${top3Average}%`;
  document.querySelector("#cityValue").textContent = `${cityHits}/${jobs.length}`;
  document.querySelector("#trackValue").textContent = preferredTrack;
  document.querySelector("#heroTopRole").textContent = top.title;
  matchSummaryTitle.textContent = `${top.track} 优先投递`;
  matchSummaryText.textContent = `当前推荐先投 ${top.title}，平行备选为 ${second.title}。Top3 平均匹配分为 ${top3Average}。${detectedFeatures.length > 0 ? '系统识别到你的背景特征，已优先推荐匹配岗位。' : ''}`;

  return { top, second, top3Average, cityHits, preferredTrack };
}

function renderJobCards(rankings) {
  jobResults.innerHTML = "";

  rankings.slice(0, 6).forEach((job) => {
    const node = jobCardTemplate.content.firstElementChild.cloneNode(true);
    node.querySelector(".job-track").textContent = `${job.track}｜${job.salary}`;
    node.querySelector(".job-title").textContent = job.title;
    node.querySelector(".job-company").textContent = job.company;
    node.querySelector(".job-summary").textContent = job.summary;
    node.querySelector(".job-score").textContent = job.score;
    node.querySelector(".job-reason").textContent = job.reason;

    const tags = node.querySelector(".job-skills");
    job.skills.slice(0, 4).forEach((skill) => {
      const tag = document.createElement("span");
      tag.textContent = skill;
      tags.appendChild(tag);
    });

    jobResults.appendChild(node);
  });
}

function renderJobSelect(rankings) {
  jobSelect.innerHTML = "";
  rankings.forEach((job) => {
    const option = document.createElement("option");
    option.value = job.id;
    option.textContent = `${job.title}｜${job.company}｜匹配度 ${job.score}`;
    jobSelect.appendChild(option);
  });
}

function updateScoreRing(score) {
  const degrees = Math.round((score / 100) * 360);
  document.querySelector(".score-ring").style.background = `conic-gradient(var(--accent) 0deg, var(--accent) ${degrees}deg, rgba(24, 34, 45, 0.08) ${degrees}deg)`;
  document.querySelector("#scoreValue").textContent = score;
}

function setListItems(target, items) {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
  });
}

function assessResume(profile, jobId) {
  const target = state.rankings.find((item) => item.id === jobId) || jobs.find((item) => item.id === jobId);
  if (!profile || !target) return null;

  const resumeText = [profile.resume, profile.projects, profile.skills, profile.major].join(" ").toLowerCase();
  const keywordCoverage = target.keywords.filter((item) => containsKeyword(resumeText, item));
  const missingKeywords = target.keywords.filter((item) => !containsKeyword(resumeText, item));
  const skillCoverage = target.skills.filter((item) => containsKeyword(resumeText, item));
  const hasNumbers = /\d/.test(profile.resume) || /\d/.test(profile.projects);
  const hasActionVerb = /(负责|搭建|分析|优化|完成|主导|参与|设计|推进|输出)/.test(profile.resume + profile.projects);
  const hasRelevantProject = target.projects.some((item) => containsKeyword(profile.projects, item) || containsKeyword(profile.resume, item));

  let score = 48;
  score += Math.round((keywordCoverage.length / target.keywords.length) * 20);
  score += Math.round((skillCoverage.length / target.skills.length) * 20);
  score += hasNumbers ? 8 : 0;
  score += hasActionVerb ? 6 : 0;
  score += hasRelevantProject ? 8 : 0;
  score = Math.max(35, Math.min(95, score));

  const gaps = [];
  const advice = [];

  if (missingKeywords.length) {
    gaps.push(`缺少岗位高频关键词：${missingKeywords.slice(0, 4).join("、")}。`);
    advice.push("把这些关键词自然补进经历描述和技能栏，避免只写笼统能力。");
  }
  if (!hasNumbers) {
    gaps.push("项目描述缺少量化结果，难以体现成果强度。");
    advice.push("为每段经历补充 1 个可量化指标，例如转化率、效率提升或样本量。");
  }
  if (!hasRelevantProject) {
    gaps.push(`简历里没有明显对应 ${target.track} 场景的项目或实习表达。`);
    advice.push(`优先突出与 ${target.track} 最接近的课程项目、比赛或实习任务。`);
  }
  if (!hasActionVerb) {
    gaps.push("语言偏流水账，缺少动作词，招聘方很难快速判断你的贡献。");
    advice.push("把“做了什么”改写成“动作 + 方法 + 结果”的句式。");
  }
  if (skillCoverage.length < Math.ceil(target.skills.length / 3)) {
    gaps.push("技能栏与岗位要求的直接重叠偏少。");
    advice.push(`把已掌握的 ${target.skills.slice(0, 3).join("、")} 前置展示，放在简历上半部分。`);
  }
  if (!gaps.length) {
    gaps.push("当前简历与目标岗位已经比较接近，主要问题在亮点表达不够锋利。");
    advice.push("把最强项目放到第一页上半区，并强化结果导向的表述。");
  }

  const firstSkill = skillCoverage[0] || target.skills[0];
  const firstKeyword = keywordCoverage[0] || target.keywords[0];
  const rewriteSuggestion = `在 XX 项目中，围绕 ${firstKeyword} 目标，我使用 ${firstSkill} 完成关键分析或策略设计，输出可执行方案，并通过量化指标展示结果，例如“将核心指标提升 12%”或“将报表处理时间缩短 30%”。`;

  return { score, gaps, advice, rewriteSuggestion };
}

function renderAnalysis(result) {
  if (!result) {
    setListItems(gapListEl, ["请先提交学生画像，再选择目标岗位。"]);
    setListItems(adviceListEl, ["系统会在这里生成对应的简历优化动作。"]);
    rewriteSuggestionEl.textContent = "请先提交学生画像并选择目标岗位。";
    updateScoreRing(0);
    document.querySelector("#heroRiskValue").textContent = "待分析";
    return;
  }

  setListItems(gapListEl, result.gaps);
  setListItems(adviceListEl, result.advice);
  rewriteSuggestionEl.textContent = result.rewriteSuggestion;
  updateScoreRing(result.score);
  document.querySelector("#heroRiskValue").textContent =
    result.score >= 78 ? "低风险" : result.score >= 62 ? "中风险" : "高风险";
}

function openModal({ title, eyebrow, bodyHtml, primaryText, secondaryText, onPrimary, onSecondary }) {
  modalTitle.textContent = title;
  modalEyebrow.textContent = eyebrow;
  modalBody.innerHTML = bodyHtml;
  modalPrimaryBtn.textContent = primaryText;
  modalSecondaryBtn.textContent = secondaryText;
  modalAction = { onPrimary, onSecondary };
  resultModal.hidden = false;
}

function closeModal() {
  resultModal.hidden = true;
  modalAction = null;
}

function listMarkup(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function confirmCard({ tone = "", label, title, text, extra = "" }) {
  return `
    <section class="confirm-card ${tone}">
      <span class="confirm-card-label">${label}</span>
      <h4>${title}</h4>
      <p>${text}</p>
      ${extra}
    </section>
  `;
}

function getProfileFromForm() {
  const formData = new FormData(profileForm);
  const profile = Object.fromEntries(formData.entries());
  delete profile.resumeFile;
  return profile;
}

function populateProfile(profile) {
  Object.entries(profile).forEach(([key, value]) => {
    const field = profileForm.elements.namedItem(key);
    if (field && typeof value === "string") field.value = value;
  });
}

function setImportStatus(message, stateName) {
  resumeImportStatus.textContent = message;
  resumeImportStatus.dataset.state = stateName;
}

function normalizeResumeText(text = "") {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\u0000/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function decodeXmlEntities(text) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

function splitLines(text = "") {
  return normalizeResumeText(text).split(/\n+/).map((line) => line.trim()).filter(Boolean);
}

function isSectionHeading(line = "") {
  return /^(教育经历|项目经历|实习经历|工作经历|实践经历|校园经历|专业技能|技能标签|技能特长|技能证书|技能总结|求职意向|意向岗位|意向方向|职业兴趣|自我评价|个人信息|联系方式|荣誉奖项|获奖经历|科研经历|社团经历)$/.test(line)
    || (line.length <= 10 && /(经历|技能|意向|评价|奖项|信息|证书)/.test(line));
}

function extractInlineValue(lines, patterns) {
  for (const line of lines.slice(0, 30)) {
    if (patterns.some((pattern) => pattern.test(line)) && /[:：]/.test(line)) {
      return line
        .split(/[:：]/).slice(1).join("：")
        .replace(/(学历|学位|意向城市|求职意向|目标岗位|电话|邮箱).*/g, "")
        .split(/[|｜]/)[0]
        .trim();
    }
  }
  return "";
}

function extractSection(lines, patterns, maxLines = 8) {
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!patterns.some((pattern) => pattern.test(line))) continue;

    const collected = [];
    if (/[:：]/.test(line)) {
      const inlineText = line.split(/[:：]/).slice(1).join("：").trim();
      if (inlineText) collected.push(inlineText);
    }

    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      const nextLine = lines[cursor];
      if (isSectionHeading(nextLine) && collected.length) break;
      collected.push(nextLine);
      if (collected.length >= maxLines) break;
    }
    return collected.join("；");
  }
  return "";
}

function inferNameFromFileName(fileName = "") {
  const baseName = fileName.replace(/\.[^.]+$/, "");
  return baseName.match(/[\u4e00-\u9fa5]{2,4}/)?.[0] || "";
}

function extractName(lines, fileName) {
  const explicit = extractInlineValue(lines, [/姓名/i, /^name$/i]);
  if (explicit) return explicit.split(/[，,。；; ]/)[0].trim();
  const firstShortChineseLine = lines.find((line) => /^[\u4e00-\u9fa5]{2,4}$/.test(line));
  return firstShortChineseLine || inferNameFromFileName(fileName);
}

function normalizeEducation(text = "") {
  if (text.includes("博士")) return "博士";
  if (text.includes("硕士")) return "硕士";
  if (text.includes("本科")) return "本科";
  if (text.includes("专科") || text.includes("大专")) return "专科";
  return "";
}

function extractMajor(lines, rawText) {
  const explicit = extractInlineValue(lines, [/专业/, /major/i]);
  if (explicit) return explicit;
  return majorHints.find((item) => rawText.includes(item)) || "";
}

function extractCity(lines, rawText) {
  const explicit = extractInlineValue(lines, [/意向城市/, /求职城市/, /工作城市/, /求职地点/, /意向地点/]);
  if (explicit) return explicit.split(/[，,；; /]/)[0].trim();
  const nearIntentLine = lines.find((line) => /(意向|求职)/.test(line) && cityList.some((city) => line.includes(city)));
  if (nearIntentLine) return cityList.find((city) => nearIntentLine.includes(city)) || "";
  return cityList.find((city) => rawText.includes(city)) || "";
}

function inferSkillsFromText(text) {
  return knownSkills.filter((skill) => containsKeyword(text, skill));
}

function extractSkills(lines, rawText) {
  const sectionText = extractSection(lines, [/专业技能/, /技能标签/, /技能特长/, /技能证书/, /^技能$/], 10);
  return dedupe([...inferSkillsFromText(sectionText), ...inferSkillsFromText(rawText)]).slice(0, 10);
}

function inferInterests(rawText, skillList) {
  return trackKeywords
    .map((item) => ({
      name: item.name,
      score: item.words.reduce((sum, word) => sum + (containsKeyword(rawText, word) ? 1 : 0), 0)
        + skillList.reduce((sum, skill) => sum + (item.words.some((word) => containsKeyword(skill, word) || containsKeyword(word, skill)) ? 1 : 0), 0)
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((item) => item.name);
}

function extractInterests(lines, rawText, skillList) {
  const explicit = extractSection(lines, [/求职意向/, /意向岗位/, /意向方向/, /岗位兴趣/, /职业兴趣/], 4);
  if (explicit) {
    return explicit.split(/[，,；;、/|]/).map((item) => item.trim()).filter(Boolean).slice(0, 4);
  }
  return inferInterests(rawText, skillList);
}

function extractProjects(lines) {
  const sectionText = extractSection(lines, [/项目经历/, /实习经历/, /工作经历/, /实践经历/, /校园经历/, /科研经历/], 8);
  if (sectionText) return sectionText;
  return lines.filter((line) => /(项目|实习|分析|运营|调研|研究|比赛|实践)/.test(line)).slice(0, 5).join("；");
}

function parseResumeProfile(rawText, fileName) {
  const cleanedText = normalizeResumeText(rawText);
  const lines = splitLines(cleanedText);
  const education = normalizeEducation(cleanedText) || "本科";
  const skills = extractSkills(lines, cleanedText);
  const interests = extractInterests(lines, cleanedText, skills);

  return {
    name: extractName(lines, fileName),
    major: extractMajor(lines, cleanedText),
    education,
    city: extractCity(lines, cleanedText),
    skills: skills.join(", "),
    interests: interests.join(", "),
    projects: extractProjects(lines),
    resume: cleanedText.slice(0, 2400)
  };
}

function mergeParsedProfile(currentProfile, parsedProfile) {
  return {
    ...currentProfile,
    name: parsedProfile.name || currentProfile.name,
    major: parsedProfile.major || currentProfile.major,
    education: parsedProfile.education || currentProfile.education,
    city: parsedProfile.city || currentProfile.city,
    skills: parsedProfile.skills || currentProfile.skills,
    interests: parsedProfile.interests || currentProfile.interests,
    projects: parsedProfile.projects || currentProfile.projects,
    resume: parsedProfile.resume || currentProfile.resume
  };
}

function readUint16(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function readUint32(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24);
}

function decodeZipString(bytes, flags) {
  const useUtf8 = (flags & 0x800) !== 0;
  return new TextDecoder(useUtf8 ? "utf-8" : "ascii").decode(bytes);
}

async function inflateBytes(bytes, format) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function unzipEntries(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let eocdOffset = -1;

  for (let index = bytes.length - 22; index >= 0; index -= 1) {
    if (readUint32(bytes, index) === 0x06054b50) {
      eocdOffset = index;
      break;
    }
  }

  if (eocdOffset < 0) throw new Error("无法识别 docx 压缩包结构。");

  const centralDirectorySize = readUint32(bytes, eocdOffset + 12);
  const centralDirectoryOffset = readUint32(bytes, eocdOffset + 16);
  const endOffset = centralDirectoryOffset + centralDirectorySize;
  const entries = {};

  for (let pointer = centralDirectoryOffset; pointer < endOffset;) {
    if (readUint32(bytes, pointer) !== 0x02014b50) break;

    const flags = readUint16(bytes, pointer + 8);
    const compressionMethod = readUint16(bytes, pointer + 10);
    const compressedSize = readUint32(bytes, pointer + 20);
    const fileNameLength = readUint16(bytes, pointer + 28);
    const extraLength = readUint16(bytes, pointer + 30);
    const commentLength = readUint16(bytes, pointer + 32);
    const localHeaderOffset = readUint32(bytes, pointer + 42);
    const fileName = decodeZipString(bytes.slice(pointer + 46, pointer + 46 + fileNameLength), flags);

    const localNameLength = readUint16(bytes, localHeaderOffset + 26);
    const localExtraLength = readUint16(bytes, localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + localNameLength + localExtraLength;

    entries[fileName] = { compressionMethod, data: bytes.slice(dataStart, dataStart + compressedSize) };
    pointer += 46 + fileNameLength + extraLength + commentLength;
  }

  return entries;
}

async function extractDocxText(arrayBuffer) {
  if (typeof DecompressionStream === "undefined") {
    throw new Error("当前浏览器不支持 docx 解压，请改用 txt 或粘贴简历摘要。");
  }

  const entries = await unzipEntries(arrayBuffer);
  const entry = entries["word/document.xml"];
  if (!entry) return "";

  let xmlBytes = entry.data;
  if (entry.compressionMethod === 8) {
    try {
      xmlBytes = await inflateBytes(entry.data, "deflate-raw");
    } catch {
      xmlBytes = await inflateBytes(entry.data, "deflate");
    }
  }

  return normalizeResumeText(
    decodeXmlEntities(
      new TextDecoder("utf-8").decode(xmlBytes)
        .replace(/<w:tab\/>/g, "\t")
        .replace(/<w:br\/>/g, "\n")
        .replace(/<\/w:p>/g, "\n")
        .replace(/<\/w:tr>/g, "\n")
        .replace(/<[^>]+>/g, "")
    )
  );
}

function bytesFromBinaryString(binaryString) {
  const bytes = new Uint8Array(binaryString.length);
  for (let index = 0; index < binaryString.length; index += 1) {
    bytes[index] = binaryString.charCodeAt(index) & 0xff;
  }
  return bytes;
}

function decodePdfLiteral(input = "") {
  return input
    .replace(/^\(/, "")
    .replace(/\)$/, "")
    .replace(/\\([0-7]{1,3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)))
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t")
    .replace(/\\b/g, "\b")
    .replace(/\\f/g, "\f")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\\/g, "\\");
}

function extractPdfOperatorsText(source = "") {
  const chunks = [];
  const singleRegex = /\((?:\\.|[^\\()])*\)\s*Tj/g;
  const arrayRegex = /\[(.*?)\]\s*TJ/gs;

  for (const match of source.match(singleRegex) || []) {
    const literal = match.match(/\((?:\\.|[^\\()])*\)/)?.[0];
    if (literal) chunks.push(decodePdfLiteral(literal));
  }

  let arrayMatch = arrayRegex.exec(source);
  while (arrayMatch) {
    const literals = arrayMatch[1].match(/\((?:\\.|[^\\()])*\)/g) || [];
    literals.forEach((literal) => chunks.push(decodePdfLiteral(literal)));
    arrayMatch = arrayRegex.exec(source);
  }

  return normalizeResumeText(chunks.join(" "));
}

async function extractPdfText(arrayBuffer) {
  if (typeof DecompressionStream === "undefined") {
    throw new Error("当前浏览器不支持 PDF 文本解压，请改用 docx 或 txt。");
  }

  const raw = new TextDecoder("latin1").decode(new Uint8Array(arrayBuffer));
  const textBlocks = [extractPdfOperatorsText(raw)];
  const streamRegex = /<<(?:[\s\S]{0,300}?)\/Filter\s*\/FlateDecode[\s\S]{0,300}?>>\s*stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match = streamRegex.exec(raw);

  while (match) {
    const streamBytes = bytesFromBinaryString(match[1]);
    try {
      const inflated = await inflateBytes(streamBytes, "deflate");
      textBlocks.push(extractPdfOperatorsText(new TextDecoder("latin1").decode(inflated)));
    } catch {
      try {
        const inflated = await inflateBytes(streamBytes, "deflate-raw");
        textBlocks.push(extractPdfOperatorsText(new TextDecoder("latin1").decode(inflated)));
      } catch {
        // ignore
      }
    }
    match = streamRegex.exec(raw);
  }

  return normalizeResumeText(textBlocks.join("\n"));
}

async function extractTextFromFile(file) {
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith(".txt") || lowerName.endsWith(".md")) return normalizeResumeText(await file.text());
  if (lowerName.endsWith(".docx")) return extractDocxText(await file.arrayBuffer());
  if (lowerName.endsWith(".pdf")) return extractPdfText(await file.arrayBuffer());

  throw new Error("暂不支持这个文件类型，请上传 txt、md、docx 或文字型 pdf。");
}

async function handleResumeImport() {
  const file = resumeFileInput.files?.[0];
  if (!file) {
    setImportStatus("请先选择一份简历文件。", "error");
    return;
  }

  setImportStatus(`正在解析 ${file.name}...`, "loading");

  try {
    const extractedText = await extractTextFromFile(file);
    if (!extractedText || extractedText.length < 40) {
      throw new Error("提取到的文字过少，可能是扫描版 PDF。建议改用 docx、txt，或直接粘贴简历摘要。");
    }

    const parsedProfile = parseResumeProfile(extractedText, file.name);
    const mergedProfile = mergeParsedProfile(getProfileFromForm(), parsedProfile);
    populateProfile(mergedProfile);

    const filledFields = [
      mergedProfile.name && "姓名",
      mergedProfile.major && "专业",
      mergedProfile.education && "学历",
      mergedProfile.city && "城市",
      mergedProfile.skills && "技能",
      mergedProfile.interests && "兴趣",
      mergedProfile.projects && "项目经历"
    ].filter(Boolean);

    setImportStatus(`已自动回填：${filledFields.join("、")}。请检查后点击“生成岗位匹配结果并进入第 2 页”。`, "success");
  } catch (error) {
    setImportStatus(error.message || "解析失败，请改用 docx、txt 或直接粘贴简历摘要。", "error");
  }
}

function goToStep(step) {
  const targetStep = Math.max(1, Math.min(3, step));
  if (targetStep > state.unlockedStep) return;

  state.currentStep = targetStep;
  heroStepValue.textContent = `第 ${targetStep} 页`;

  // Get the page elements
  const hero = document.querySelector(".hero");
  const agentBanner = document.querySelector(".agent-banner");
  const wizardShell = document.querySelector(".wizard-shell");

  // Hide hero and agent banner, show wizard shell for all steps
  hero.classList.add("is-hidden");
  agentBanner.classList.remove("is-hidden");
  wizardShell.classList.add("is-visible");

  wizardPages.forEach((page) => {
    page.classList.toggle("is-active", Number(page.dataset.step) === targetStep);
  });

  wizardSteps.forEach((stepButton) => {
    const stepNumber = Number(stepButton.dataset.stepTarget);
    stepButton.classList.toggle("is-active", stepNumber === targetStep);
    stepButton.classList.toggle("is-done", stepNumber < targetStep);
    stepButton.classList.toggle("is-locked", stepNumber > state.unlockedStep);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function unlockStep(step) {
  state.unlockedStep = Math.max(state.unlockedStep, step);
  wizardSteps.forEach((stepButton) => {
    const stepNumber = Number(stepButton.dataset.stepTarget);
    stepButton.classList.toggle("is-locked", stepNumber > state.unlockedStep);
  });
}

function runMatching(profile) {
  state.profile = profile;
  state.rankings = rankJobs(profile);
  const digest = renderProfileDigest(profile, state.rankings);
  renderJobCards(state.rankings);
  renderJobSelect(state.rankings);
  renderAnalysis(assessResume(profile, state.rankings[0].id));
  unlockStep(3);
  openModal({
    title: "第 1 页智能体输出",
    eyebrow: "学生画像已解析",
    bodyHtml: `
      <div class="confirm-card-stack">
        ${confirmCard({
      tone: "hero",
      label: "画像结论",
      title: `${profile.name || "该学生"} 适合优先投递 ${digest.top.track}`,
      text: `推荐先冲刺 ${digest.top.title}，平行备选为 ${digest.second.title}。`
    })}
        ${confirmCard({
      tone: "teal",
      label: "关键指标",
      title: "学生求职画像已生成",
      text: "确认这些结果后进入第 2 页查看完整岗位排序。",
      extra: `
            <div class="confirm-metric-row">
              <div class="confirm-metric">
                <span>Top3 平均分</span>
                <strong>${digest.top3Average}</strong>
              </div>
              <div class="confirm-metric">
                <span>优先赛道</span>
                <strong>${digest.preferredTrack}</strong>
              </div>
              <div class="confirm-metric">
                <span>城市命中</span>
                <strong>${digest.cityHits}/${jobs.length}</strong>
              </div>
            </div>
          `
    })}
      </div>
    `,
    primaryText: "进入第 2 页",
    secondaryText: "留在第 1 页",
    onPrimary: () => goToStep(2),
    onSecondary: () => goToStep(1)
  });
}

function renderLiveJobPreview(rankings) {
  const livePreview = document.getElementById("liveJobPreview");
  const liveJobsList = document.getElementById("liveJobsList");

  if (!rankings || rankings.length === 0) {
    livePreview.style.display = "none";
    return;
  }

  // Show preview if at least one job has meaningful match
  const topJob = rankings[0];
  if (topJob.score < 40) {
    livePreview.style.display = "none";
    return;
  }

  livePreview.style.display = "block";

  // Show top 3 jobs in preview
  const previewJobs = rankings.slice(0, 3);
  liveJobsList.innerHTML = previewJobs
    .map(job => `
      <div style="padding: 12px; background: var(--color-surface-secondary, #f5f5f5); border-radius: 8px; font-size: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: start; gap: 8px;">
          <div style="flex: 1;">
            <div style="font-weight: 600; color: var(--color-text-primary, #000);">${job.title}</div>
            <div style="font-size: 11px; color: var(--color-text-secondary, #666); margin-top: 2px;">${job.company}</div>
          </div>
          <div style="background: linear-gradient(135deg, #ff6b6b 0%, #ff8c42 100%); color: white; padding: 4px 8px; border-radius: 4px; font-weight: 600; min-width: 32px; text-align: center;">
            ${job.score}
          </div>
        </div>
        <div style="margin-top: 8px; font-size: 11px; color: var(--color-text-secondary, #666); line-height: 1.4;">
          ${job.reason || "匹配中..."}
        </div>
      </div>
    `).join("");
}

function getInputSuggestions(profile) {
  const suggestions = [];

  if (!profile.name?.trim()) {
    suggestions.push("建议填写姓名，便于生成个性化推荐");
  }
  if (!profile.major?.trim()) {
    suggestions.push("建议填写专业背景，帮助精准匹配岗位赛道");
  }
  if (!profile.skills?.trim()) {
    suggestions.push("建议填写技能标签，这是岗位匹配的核心依据");
  }
  if (!profile.interests?.trim()) {
    suggestions.push("建议填写岗位兴趣，帮助发现潜在匹配岗位");
  }
  if (!profile.projects?.trim()) {
    suggestions.push("建议填写项目经历，提升推荐准确度");
  }

  return suggestions;
}

function renderInputSuggestions(suggestions) {
  const suggestionEl = document.getElementById("inputSuggestions");
  if (!suggestionEl) {
    const container = document.querySelector(".insight-card");
    const div = document.createElement("div");
    div.id = "inputSuggestions";
    div.style.cssText = `
      margin-top: 16px;
      padding: 12px;
      background: rgba(255, 107, 107, 0.05);
      border-radius: 8px;
      border-left: 3px solid #ff6b6b;
    `;
    container.appendChild(div);
    suggestionEl = div;
  }

  if (suggestions.length === 0) {
    suggestionEl.innerHTML = `<p style="font-size: 13px; color: #22c55e; margin: 0;">✓ 信息完整，推荐结果更精准</p>`;
    return;
  }

  suggestionEl.innerHTML = `
    <p style="font-size: 13px; color: #ff6b6b; margin: 0 0 8px 0; font-weight: 500;">💡 完善以下信息可提升推荐质量：</p>
    <ul style="margin: 0; padding-left: 16px; font-size: 12px; color: #666;">
      ${suggestions.map(s => `<li style="margin-bottom: 4px;">${s}</li>`).join("")}
    </ul>
  `;
}

function updateLiveMatching() {
  const profile = getProfileFromForm();
  const suggestions = getInputSuggestions(profile);
  renderInputSuggestions(suggestions);

  const hasBasicInfo = profile.skills?.trim() || profile.interests?.trim() || profile.projects?.trim() || profile.major?.trim();

  if (!hasBasicInfo) {
    document.getElementById("liveJobPreview").style.display = "none";
    return;
  }

  const rankings = rankJobs(profile);
  renderLiveJobPreview(rankings);
}

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runMatching(getProfileFromForm());
  unlockStep(2);
});

loadSampleBtn.addEventListener("click", () => {
  populateProfile(sampleProfile);
  setImportStatus("已载入示例学生，你可以直接生成匹配结果。", "success");
  runMatching(sampleProfile);
  unlockStep(3);
});

enterDemoBtn.addEventListener("click", () => {
  goToStep(1);
});

analyzeBtn.addEventListener("click", () => {
  if (!state.profile) {
    runMatching(getProfileFromForm());
  }
  const result = assessResume(state.profile || getProfileFromForm(), jobSelect.value);
  renderAnalysis(result);
  if (result) {
    openModal({
      title: "第 3 页智能体输出",
      eyebrow: "简历命中率分析已完成",
      bodyHtml: `
        <div class="confirm-card-stack">
          ${confirmCard({
        tone: "hero",
        label: "命中率结果",
        title: `当前目标岗位的简历命中率为 ${result.score} 分`,
        text: "系统已经完成差距诊断，并生成了可执行的优化动作。"
      })}
          ${confirmCard({
        tone: "teal",
        label: "优先处理项",
        title: "建议先修改以下问题",
        text: "你可以继续留在本页查看完整分析，或返回第 2 页重新选择目标岗位。",
        extra: listMarkup(result.gaps.slice(0, 3))
      })}
        </div>
      `,
      primaryText: "继续查看本页结果",
      secondaryText: "回到第 2 页",
      onPrimary: () => goToStep(3),
      onSecondary: () => goToStep(2)
    });
  }
});

toAnalysisBtn.addEventListener("click", () => {
  if (!state.profile) {
    return;
  }
  const result = assessResume(state.profile, jobSelect.value);
  renderAnalysis(result);
  unlockStep(3);
  openModal({
    title: "第 2 页智能体输出",
    eyebrow: "岗位推荐已完成",
    bodyHtml: `
      <div class="confirm-card-stack">
        ${confirmCard({
      tone: "hero",
      label: "推荐岗位",
      title: `${state.rankings[0].title} 是当前最优投递选择`,
      text: `系统已经完成岗位排序，并给出了每个岗位的推荐解释。`
    })}
        ${confirmCard({
      tone: "teal",
      label: "Top 3 排名",
      title: "继续进入简历命中率分析",
      text: "确认后进入第 3 页，对目标岗位做简历过筛诊断。",
      extra: listMarkup(state.rankings.slice(0, 3).map((item) => `${item.title}｜${item.company}｜${item.score} 分`))
    })}
      </div>
    `,
    primaryText: "进入第 3 页",
    secondaryText: "留在第 2 页",
    onPrimary: () => goToStep(3),
    onSecondary: () => goToStep(2)
  });
});

parseResumeBtn.addEventListener("click", handleResumeImport);

resumeFileInput.addEventListener("change", () => {
  if (resumeFileInput.files?.[0]) {
    handleResumeImport();
  } else {
    setImportStatus("未上传简历", "idle");
  }
});

// Add real-time matching listeners to form fields
const formFields = ["name", "major", "education", "city", "skills", "interests", "projects", "resume"];
formFields.forEach(fieldName => {
  const field = profileForm.elements.namedItem(fieldName);
  if (field) {
    field.addEventListener("input", updateLiveMatching);
    field.addEventListener("change", updateLiveMatching);
  }
});

wizardSteps.forEach((stepButton) => {
  stepButton.addEventListener("click", () => {
    goToStep(Number(stepButton.dataset.stepTarget));
  });
});

document.querySelectorAll("[data-prev-step]").forEach((button) => {
  button.addEventListener("click", () => {
    goToStep(Number(button.dataset.prevStep));
  });
});

renderJobCards(
  jobs.slice(0, 3).map((job, index) => ({
    ...job,
    score: 60 - index,
    reason: "等待学生画像后生成解释性推荐结果。"
  }))
);
renderJobSelect(jobs.slice(0, 6).map((job, index) => ({ ...job, score: 60 - index })));
renderAnalysis(null);
matchSummaryTitle.textContent = "等待学生画像";
matchSummaryText.textContent = "完成第 1 页后，这里会展示岗位推荐摘要与投递建议。";
// Initialize with hero visible, wizard content hidden
state.currentStep = 0;
state.unlockedStep = 1;
// Ensure agent banner and wizard shell are hidden initially
document.querySelector(".agent-banner").classList.add("is-hidden");
document.querySelector(".wizard-shell").classList.remove("is-visible");

modalPrimaryBtn.addEventListener("click", () => {
  const action = modalAction?.onPrimary;
  closeModal();
  if (action) action();
});

modalSecondaryBtn.addEventListener("click", () => {
  const action = modalAction?.onSecondary;
  closeModal();
  if (action) action();
});

closeModalBtn.addEventListener("click", closeModal);

let lastApiUpdate = null;
let isUsingApiData = false;

async function fetchJobsFromAPI(params = {}) {
  try {
    const url = new URL("/api/jobs", window.location.origin);
    if (params.city) url.searchParams.set("city", params.city);
    if (params.track) url.searchParams.set("track", params.track);
    if (params.keyword) url.searchParams.set("keyword", params.keyword);
    if (params.limit) url.searchParams.set("limit", params.limit);

    const response = await fetch(url);
    const result = await response.json();

    if (result.success && result.data && result.data.length > 0) {
      jobs = result.data;
      lastApiUpdate = result.lastRefresh;
      isUsingApiData = true;
      return { success: true, count: result.data.length, lastRefresh: result.lastRefresh };
    }
    return { success: false, message: "未获取到岗位数据" };
  } catch (error) {
    console.error("Failed to fetch jobs from API:", error);
    return { success: false, message: "网络请求失败，使用本地数据" };
  }
}

async function refreshJobsData() {
  const refreshBtn = document.getElementById("refreshJobsBtn");
  const statusEl = document.getElementById("jobDataStatus");

  if (refreshBtn) {
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = "刷新中...";
  }

  const result = await fetchJobsFromAPI({ limit: 20 });

  if (refreshBtn) {
    refreshBtn.disabled = false;
    refreshBtn.innerHTML = "🔄 刷新岗位";
  }

  if (result.success) {
    if (statusEl) {
      statusEl.innerHTML = `🟢 实时数据 | ${result.count} 个岗位 | 更新于 ${new Date(result.lastRefresh).toLocaleString()}`;
      statusEl.style.color = "#22c55e";
    }

    if (state.profile) {
      state.rankings = rankJobs(state.profile);
      renderJobCards(state.rankings);
      renderJobSelect(state.rankings);
    }
  } else {
    if (statusEl) {
      statusEl.innerHTML = `🟡 本地数据 | ${jobs.length} 个岗位`;
      statusEl.style.color = "#eab308";
    }
  }

  return result;
}

function initJobDataStatus() {
  const header = document.querySelector(".topbar");
  if (!header) return;

  const statusDiv = document.createElement("div");
  statusDiv.id = "jobDataStatus";
  statusDiv.style.cssText = `
    font-size: 12px;
    color: #666;
    margin-right: 16px;
    padding: 4px 8px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  `;
  statusDiv.innerHTML = `🟡 本地数据 | ${jobs.length} 个岗位`;

  const refreshBtn = document.createElement("button");
  refreshBtn.id = "refreshJobsBtn";
  refreshBtn.type = "button";
  refreshBtn.innerHTML = "🔄 刷新岗位";
  refreshBtn.style.cssText = `
    font-size: 12px;
    padding: 4px 12px;
    background: rgba(255, 107, 107, 0.1);
    color: #ff6b6b;
    border: 1px solid rgba(255, 107, 107, 0.3);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
  `;
  refreshBtn.addEventListener("click", refreshJobsData);
  refreshBtn.addEventListener("mouseenter", () => {
    refreshBtn.style.background = "rgba(255, 107, 107, 0.2)";
  });
  refreshBtn.addEventListener("mouseleave", () => {
    refreshBtn.style.background = "rgba(255, 107, 107, 0.1)";
  });

  const statusContainer = document.createElement("div");
  statusContainer.style.cssText = `
    display: flex;
    align-items: center;
    gap: 12px;
  `;
  statusContainer.appendChild(statusDiv);
  statusContainer.appendChild(refreshBtn);

  header.appendChild(statusContainer);
}

async function initApp() {
  initJobDataStatus();

  const result = await fetchJobsFromAPI({ limit: 20 });
  if (result.success) {
    document.getElementById("jobDataStatus").innerHTML = `🟢 实时数据 | ${result.count} 个岗位 | 更新于 ${new Date(result.lastRefresh).toLocaleString()}`;
    document.getElementById("jobDataStatus").style.color = "#22c55e";
  }
}

document.addEventListener("DOMContentLoaded", initApp);

resultModal.addEventListener("click", (event) => {
  if (event.target?.dataset?.closeModal === "true") {
    closeModal();
  }
});

window.goToDemoStep = (step) => goToStep(step);
