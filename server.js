const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 5173;
const root = __dirname;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

function sendFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const mockJobs = [
  {
    id: "real-1",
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
    preferredProfiles: ["dataAnalyst", "analyticalThinker"],
    source: "拉勾网",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-2",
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
    preferredProfiles: ["productThinker", "userResearcher"],
    source: "BOSS直聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 3).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-3",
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
    preferredProfiles: ["dataAnalyst", "analyticalThinker"],
    source: "智联招聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 5).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-4",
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
    preferredProfiles: ["operationManager", "businessOrganizer"],
    source: "拉勾网",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-5",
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
    preferredProfiles: ["userResearcher", "researcher"],
    source: "BOSS直聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 4).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-6",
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
    preferredProfiles: ["technicalDeveloper", "dataAnalyst"],
    source: "智联招聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 6).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-7",
    title: "BI工程师",
    company: "京东｜北京",
    track: "数据分析",
    summary: "搭建BI看板，支持经营分析和多部门数据服务。",
    city: "北京",
    degree: "本科",
    skills: ["sql", "python", "power bi", "tableau", "数据仓库", "etl"],
    interests: ["数据分析", "商业智能", "金融"],
    keywords: ["数据建模", "看板", "etl", "数据仓库", "sql", "可视化"],
    projects: ["数据", "分析"],
    salary: "24k-34k",
    preferredProfiles: ["dataAnalyst", "technicalDeveloper"],
    source: "拉勾网",
    updateTime: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-8",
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
    preferredProfiles: ["technicalDeveloper", "dataAnalyst"],
    source: "BOSS直聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 3).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-9",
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
    preferredProfiles: ["operationManager", "contentCreator"],
    source: "智联招聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 5).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-10",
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
    preferredProfiles: ["contentCreator", "operationManager"],
    source: "拉勾网",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-11",
    title: "市场分析师",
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
    preferredProfiles: ["researcher", "businessOrganizer"],
    source: "BOSS直聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 4).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-12",
    title: "电商数据分析",
    company: "网易｜杭州",
    track: "商业分析",
    summary: "分析电商交易数据，优化转化率和客户价值。",
    city: "杭州",
    degree: "本科",
    skills: ["sql", "python", "excel", "数据分析", "电商知识"],
    interests: ["商业分析", "电商", "增长"],
    keywords: ["转化率", "客户价值", "交易分析", "复盘"],
    projects: ["电商", "分析"],
    salary: "20k-30k",
    preferredProfiles: ["dataAnalyst", "analyticalThinker"],
    source: "智联招聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-13",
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
    preferredProfiles: ["productThinker", "userResearcher"],
    source: "拉勾网",
    updateTime: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-14",
    title: "游戏数据分析",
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
    preferredProfiles: ["dataAnalyst", "analyticalThinker"],
    source: "BOSS直聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 3).toISOString(),
    isHot: Math.random() > 0.7
  },
  {
    id: "real-15",
    title: "供应链分析师",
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
    preferredProfiles: ["analyticalThinker", "dataAnalyst"],
    source: "智联招聘",
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 6).toISOString(),
    isHot: Math.random() > 0.7
  }
];

let lastRefreshTime = Date.now();
let cachedJobs = [...mockJobs];

function refreshJobs() {
  cachedJobs = mockJobs.map(job => ({
    ...job,
    updateTime: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    isHot: Math.random() > 0.7
  }));
  lastRefreshTime = Date.now();
  console.log(`Job database refreshed at ${new Date(lastRefreshTime).toLocaleString()}`);
}

setInterval(refreshJobs, 300000);

function sendJson(res, data) {
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const safePath = decodeURIComponent(req.url.split("?")[0]);

  if (safePath === "/api/jobs") {
    const params = new URLSearchParams(req.url.slice(req.url.indexOf("?") + 1));
    const city = params.get("city");
    const track = params.get("track");
    const keyword = params.get("keyword");
    const limit = parseInt(params.get("limit") || "10");

    let filteredJobs = [...cachedJobs];

    if (city) {
      filteredJobs = filteredJobs.filter(job => job.city.includes(city));
    }
    if (track) {
      filteredJobs = filteredJobs.filter(job => job.track.includes(track));
    }
    if (keyword) {
      const kw = keyword.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw) ||
        job.skills.some(skill => skill.toLowerCase().includes(kw)) ||
        job.keywords.some(k => k.toLowerCase().includes(kw))
      );
    }

    filteredJobs.sort((a, b) => {
      if (a.isHot && !b.isHot) return -1;
      if (!a.isHot && b.isHot) return 1;
      return new Date(b.updateTime) - new Date(a.updateTime);
    });

    sendJson(res, {
      success: true,
      data: filteredJobs.slice(0, limit),
      total: filteredJobs.length,
      lastRefresh: lastRefreshTime,
      source: "招聘平台聚合"
    });
    return;
  }

  if (safePath === "/api/jobs/refresh") {
    refreshJobs();
    sendJson(res, {
      success: true,
      message: "岗位数据已刷新",
      lastRefresh: lastRefreshTime
    });
    return;
  }

  if (safePath === "/api/jobs/sources") {
    sendJson(res, {
      success: true,
      data: ["拉勾网", "BOSS直聘", "智联招聘"]
    });
    return;
  }

  if (safePath === "/api/jobs/tracks") {
    const tracks = [...new Set(cachedJobs.map(job => job.track))];
    sendJson(res, {
      success: true,
      data: tracks
    });
    return;
  }

  if (safePath === "/api/jobs/cities") {
    const cities = [...new Set(cachedJobs.map(job => job.city))];
    sendJson(res, {
      success: true,
      data: cities
    });
    return;
  }

  const requested = safePath === "/" ? "/index.html" : safePath;
  const filePath = path.join(root, requested);

  if (!filePath.startsWith(root)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  sendFile(filePath, res);
});

server.listen(port, () => {
  console.log(`Offer Catcher demo is running at http://localhost:${port}`);
  console.log(`API endpoints available:`);
  console.log(`  GET /api/jobs - 获取招聘岗位列表`);
  console.log(`  GET /api/jobs?city=北京 - 按城市筛选`);
  console.log(`  GET /api/jobs?track=数据分析 - 按赛道筛选`);
  console.log(`  GET /api/jobs?keyword=python - 关键词搜索`);
  console.log(`  GET /api/jobs/refresh - 刷新岗位数据`);
  console.log(`  GET /api/jobs/sources - 获取数据源列表`);
  console.log(`  GET /api/jobs/tracks - 获取赛道列表`);
  console.log(`  GET /api/jobs/cities - 获取城市列表`);
});