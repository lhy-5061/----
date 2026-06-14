const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawnSync } = require("child_process");

const outputDir = path.join(__dirname, "..", "docs");
const outZip = path.join(outputDir, "offer-catcher-solution.zip");
const outDocx = path.join(outputDir, "offer-catcher-solution.docx");
const buildRoot = path.join(os.tmpdir(), "offer-catcher-docx-build");

const content = {
  title: "Offer 捕手方案说明",
  subtitle: "作业一：Offer 捕手学生求职匹配智能体",
  sections: [
    {
      heading: "问题诊断",
      paragraphs: [
        "学生求职时最常见的两个痛点是：第一，岗位信息太多，学生往往只能按岗位名称检索，难以快速筛出真正适合自己背景、技能和兴趣的机会；第二，学生即使找到了心仪岗位，也很难判断自己的简历到底差在哪里，容易出现海投、反馈少、初筛命中率低的问题。"
      ]
    },
    {
      heading: "方案设计",
      paragraphs: [
        "Offer 捕手把求职流程拆成三步。先上传或输入学生画像，系统会自动解析简历并回填姓名、专业、城市、技能、兴趣和项目摘要；再由匹配引擎对岗位池做排序，综合技能匹配、兴趣匹配、关键词覆盖、项目相关性、城市偏好和学历门槛输出 Top 推荐岗位；最后针对目标岗位分析简历命中率，识别缺失关键词、量化成果不足、动作词不清晰和相关项目表达不突出等问题，并生成可直接修改的建议与改写句式。"
      ]
    },
    {
      heading: "AI 工具选型理由",
      paragraphs: [
        "本次 Demo 采用前端规则引擎完成可运行网页，优点是部署轻、响应快、课堂演示稳定。后续若升级为真实 AI 智能体，可接入大模型完成岗位 JD 解析、简历语义理解和个性化改写建议，也可以接入 Embedding 做语义召回，提升岗位匹配的准确度与解释性。"
      ]
    },
    {
      heading: "关键配置",
      paragraphs: [
        "当前岗位库内置 12 个真实校园求职场景样本，覆盖数据分析、产品、运营、用户研究、金融风控等方向。匹配部分重点关注技能、兴趣、项目、城市和关键词五类信息；简历评估部分重点判断岗位关键词覆盖、量化成果、动作词、岗位相关项目和技能显性表达；简历导入支持 txt、md、docx 与文字型 pdf 的前端自动解析和回填。"
      ]
    },
    {
      heading: "迭代记录与效果评估",
      paragraphs: [
        "第一版只做岗位关键词匹配，推荐结果较机械；第二版加入兴趣、项目和城市偏好后，排序更贴近真实投递逻辑；第三版增加简历命中率分析和改写建议，形成找岗位加改简历的完整闭环。最终效果是：学生不仅能知道该投什么，还能知道该怎么改，更适合真实求职场景和课堂答辩展示。"
      ]
    }
  ]
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function paragraph(text, styleId) {
  return [
    "<w:p>",
    "<w:pPr>",
    styleId ? `<w:pStyle w:val="${styleId}"/>` : "",
    "</w:pPr>",
    `<w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`,
    "</w:p>"
  ].join("");
}

function buildDocumentXml() {
  const paragraphs = [];
  paragraphs.push(paragraph(content.title, "Title"));
  paragraphs.push(paragraph(content.subtitle, "Subtitle"));

  content.sections.forEach((section) => {
    paragraphs.push(paragraph(section.heading, "Heading1"));
    section.paragraphs.forEach((item) => {
      paragraphs.push(paragraph(item, "BodyText"));
    });
  });

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${paragraphs.join("")}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
}

function buildStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft YaHei"/>
        <w:sz w:val="22"/>
        <w:szCs w:val="22"/>
        <w:lang w:val="en-US" w:eastAsia="zh-CN"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="160" w:line="276" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
    <w:rPr>
      <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft YaHei"/>
      <w:sz w:val="22"/>
      <w:szCs w:val="22"/>
    </w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="BodyText">
    <w:name w:val="Body Text"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="0" w:after="160" w:line="276" w:lineRule="auto"/>
    </w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="0" w:after="60"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft YaHei"/>
      <w:b/>
      <w:color w:val="000000"/>
      <w:sz w:val="52"/>
      <w:szCs w:val="52"/>
    </w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Subtitle">
    <w:name w:val="Subtitle"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="0" w:after="180"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft YaHei"/>
      <w:color w:val="555555"/>
      <w:sz w:val="20"/>
      <w:szCs w:val="20"/>
    </w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="Heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="400" w:after="120"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft YaHei"/>
      <w:b/>
      <w:color w:val="000000"/>
      <w:sz w:val="32"/>
      <w:szCs w:val="32"/>
    </w:rPr>
  </w:style>
</w:styles>`;
}

function writeFile(filePath, contentText) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, contentText, "utf8");
}

function buildDocx() {
  cleanDir(buildRoot);
  ensureDir(outputDir);

  writeFile(
    path.join(buildRoot, "[Content_Types].xml"),
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`
  );

  writeFile(
    path.join(buildRoot, "_rels", ".rels"),
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
  );

  writeFile(
    path.join(buildRoot, "docProps", "core.xml"),
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${escapeXml(content.title)}</dc:title>
  <dc:creator>OpenAI Codex</dc:creator>
  <cp:lastModifiedBy>OpenAI Codex</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">2026-06-14T00:00:00Z</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">2026-06-14T00:00:00Z</dcterms:modified>
</cp:coreProperties>`
  );

  writeFile(
    path.join(buildRoot, "docProps", "app.xml"),
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>OpenAI Codex</Application>
</Properties>`
  );

  writeFile(
    path.join(buildRoot, "word", "_rels", "document.xml.rels"),
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  writeFile(path.join(buildRoot, "word", "styles.xml"), buildStylesXml());
  writeFile(path.join(buildRoot, "word", "document.xml"), buildDocumentXml());

  fs.rmSync(outZip, { force: true });
  fs.rmSync(outDocx, { force: true });

  const compress = spawnSync(
    "powershell",
    [
      "-NoProfile",
      "-Command",
      `Compress-Archive -Path '${buildRoot}\\*' -DestinationPath '${outZip}' -Force`
    ],
    { stdio: "inherit" }
  );

  if (compress.status !== 0) {
    process.exit(compress.status || 1);
  }

  fs.renameSync(outZip, outDocx);
  console.log(`Created ${outDocx}`);
}

buildDocx();
