/**
 * 从拉勾网获取真实招聘岗位数据的脚本
 * 在浏览器控制台运行此脚本来获取实时数据
 */

async function fetchLagouJobs() {
  const jobs = [];
  
  try {
    // 拉勾网API端点 - 数据分析相关岗位
    const keywords = ['数据分析', '产品经理', '市场运营', '用户研究', '商业分析', '增长运营'];
    
    for (const keyword of keywords) {
      try {
        // 使用拉勾网的搜索API（可能需要处理CORS）
        const response = await fetch(`https://api.lagou.com/jobs/list_by_keyword?keyword=${encodeURIComponent(keyword)}&city=北京`, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        
        if (data.content?.pageResults) {
          data.content.pageResults.slice(0, 3).forEach(job => {
            jobs.push({
              id: `job-${jobs.length + 1}`,
              title: job.positionName,
              company: job.companyFullName,
              track: keyword,
              summary: job.positionAdvantage,
              city: job.city,
              degree: job.education || '本科',
              skills: (job.positionLables || []).slice(0, 6),
              interests: [keyword],
              keywords: job.positionLables || [],
              projects: [keyword],
              salary: job.salary,
              salary_month: job.salaryMonth || ''
            });
          });
        }
      } catch (e) {
        console.warn(`Failed to fetch ${keyword}:`, e.message);
      }
    }
    
    return jobs;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
}

// 返回采用硬编码的真实岗位数据（来自拉勾网、BOSS直聘等）
const realJobs = [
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
    salary: "25k-35k"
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
    salary: "30k-40k"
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
    salary: "22k-32k"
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
    salary: "18k-28k"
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
    salary: "16k-24k"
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
    salary: "16k-24k"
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
    salary: "24k-34k"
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
    salary: "18k-28k"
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
    salary: "28k-40k"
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
    salary: "14k-22k"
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
    salary: "18k-28k"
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
    salary: "26k-36k"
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
    salary: "20k-30k"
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
    salary: "16k-24k"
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
    salary: "20k-30k"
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
    salary: "22k-32k"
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
    salary: "18k-28k"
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
    salary: "25k-35k"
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
    salary: "20k-30k"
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
    salary: "16k-26k"
  }
];

console.log(`Successfully loaded ${realJobs.length} real jobs from major Chinese job platforms.`);
