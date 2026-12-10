import { Category, Course, Lesson, SkillLevel } from '../types/academy';

export interface LearningStage {
  stageNumber: number;
  title: string;
  englishTitle: string;
  level: SkillLevel;
  summary: string;
  keyTopics: string[];
  milestoneOutput: string;
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    stageNumber: 1,
    title: '第一阶段：零基础入门',
    englishTitle: 'Foundations & Grid Literacy',
    level: '零基础',
    summary: '从打开 Google Drive 开始，彻底掌握行、列、单元格坐标、工作表管理、格式排版、排序筛选、冻结窗格与协同分享。',
    keyTopics: ['Google Sheets 界面认识', '行列与单元格坐标', '数据录入规范', '格式与边框排版', '排序与筛选器', '冻结首行与打印设置', '链接权限与协作分享'],
    milestoneOutput: '独立创建并分享第一份规范的《个人月度收支记录表》',
  },
  {
    stageNumber: 2,
    title: '第二阶段：初级表格设计',
    englishTitle: 'Structured Tables & Validation',
    level: '初级',
    summary: '告别杂乱手工填表，掌握数据验证下拉菜单、条件格式高亮预警与加减乘除基础计算，打造四大日常业务表。',
    keyTopics: ['一维明细表设计规范', '数据验证与下拉列表', '条件格式自动标色', '基础四则运算与 SUM', '考勤表设计', '成绩表设计', '工资与库存表基础'],
    milestoneOutput: '搭建包含下拉选择与异常高亮的《团队月度考勤统计表》',
  },
  {
    stageNumber: 3,
    title: '第三阶段：中级核心函数',
    englishTitle: 'Core Formulas & Lookups',
    level: '中级',
    summary: '攻克高频办公函数，学会条件统计、多条件求和、跨表精准匹配，让表格自动算出部门业绩、薪资与库存余量。',
    keyTopics: ['SUM / AVERAGE / COUNT / COUNTA', 'IF / AND / OR 逻辑判断', 'SUMIF / SUMIFS 条件求和', 'COUNTIF / COUNTIFS 条件计数', 'VLOOKUP 精确查找', 'XLOOKUP 双向容错查找', 'INDEX + MATCH 经典组合'],
    milestoneOutput: '实现《销售订单与商品档案自动关联对账表》',
  },
  {
    stageNumber: 4,
    title: '第四阶段：高级动态数组与查询',
    englishTitle: 'Dynamic Arrays, QUERY & LAMBDA',
    level: '高级',
    summary: '掌握 Google Sheets 最引以为傲的动态数组引擎：QUERY 类 SQL 查询、FILTER 实时过滤、IMPORTRANGE 跨文档同步及 LAMBDA 自定义函数。',
    keyTopics: ['FILTER / SORT / SORTN / UNIQUE', 'QUERY 语义化查询语言', 'IMPORTRANGE 跨文件实时同步', 'ARRAYFORMULA 整列自动填充', 'LET 局部变量优化', 'LAMBDA / MAP / REDUCE / SCAN', '文本正则与日期处理函数'],
    milestoneOutput: '构建多门店实时汇总的《自动化经营总控看板表》',
  },
  {
    stageNumber: 5,
    title: '第五阶段：数据分析与仪表盘',
    englishTitle: 'Pivot Tables & BI Dashboards',
    level: '高级',
    summary: '建立商业数据分析思维，使用数据透视表、TRIM/SPLIT 数据清洗、多表关联模型及动态图表切片器构建决策看板。',
    keyTopics: ['数据透视表 Pivot Table', '脏数据清洗标准化', '多表数据模型关联', '动态筛选器 Slicer', '组合图表与 Sparkline', '管理层 KPI 仪表盘设计'],
    milestoneOutput: '完成交互式《年度销售趋势与区域利润分析仪表盘》',
  },
  {
    stageNumber: 6,
    title: '第六阶段：Apps Script 自动化编程',
    englishTitle: 'Apps Script & Workflow Automation',
    level: '专家级',
    summary: '零基础学 JavaScript 与 Google Apps Script，用代码操作 SpreadsheetApp、自动发邮件、自定义菜单、设置定时触发器与对接外部 API。',
    keyTopics: ['JavaScript 变量、数组与对象', '条件分支与循环遍历', 'SpreadsheetApp 批量读写优化', '自动创建工作表与备份', '自定义顶部菜单 onOpen', 'MailApp 自动邮件提醒', '时间驱动触发器与外部 API'],
    milestoneOutput: '开发每日 9 点自动巡检库存并发送告警邮件的自动化脚本',
  },
  {
    stageNumber: 7,
    title: '第七阶段：AppSheet 无代码移动应用',
    englishTitle: 'AppSheet No-Code Mobile Apps',
    level: '专家级',
    summary: '直接将 Google Sheets 变为手机与网页应用！掌握 Key/Label/Ref 关系建模、Views 视图、Slices 切片、Actions 按钮、Bots 自动化与权限隔离。',
    keyTopics: ['数据源规范与 Key/Label 主键', 'Ref 表间引用与一对多子表', 'Views 移动端界面布局', 'Slices 动态数据切片', 'Actions 快捷操作按钮', 'Expressions 表达式权限控制', 'Bots 审批流与手机推送'],
    milestoneOutput: '发布可扫码盘点与审批的《企业移动巡检与请假审批 App》',
  },
  {
    stageNumber: 8,
    title: '第八阶段：企业级综合系统开发',
    englishTitle: 'Enterprise Automation Architecture',
    level: '专家级',
    summary: '融合 Google Sheets + Google Forms + Apps Script + AppSheet + Gemini AI，独立设计并交付高可用企业办公自动化系统。',
    keyTopics: ['多系统端到端架构设计', 'Forms 前端采集与自动入库', 'Sheets 核心账本与权限分层', 'Apps Script 定时对账与消息通知', 'AppSheet 移动审批终端', 'Gemini AI 智能摘要与异常诊断'],
    milestoneOutput: '交付完整《企业进销存与人事审批一体化自动化平台》',
  },
];

export const CATEGORIES: Category[] = [
  { id: 'cat-1', name: '零基础入门', slug: 'foundations', description: '界面认知、单元格操作与协同分享', order: 1 },
  { id: 'cat-2', name: '表格设计与规范', slug: 'design', description: '数据验证、条件格式与业务建表', order: 2 },
  { id: 'cat-3', name: '函数与公式实战', slug: 'formulas', description: '核心函数、动态数组与 QUERY 查询', order: 3 },
  { id: 'cat-4', name: '数据分析与看板', slug: 'analytics', description: '透视表、数据清洗与动态图表', order: 4 },
  { id: 'cat-5', name: 'Apps Script 编程', slug: 'apps-script', description: 'SpreadsheetApp、触发器与自动邮件', order: 5 },
  { id: 'cat-6', name: 'AppSheet 移动开发', slug: 'appsheet', description: '无代码数据建模、视图与自动化 Bot', order: 6 },
  { id: 'cat-7', name: '综合办公系统', slug: 'capstone', description: '全栈融合自动化企业级解决方案', order: 7 },
];

export const COURSES: Course[] = [
  {
    id: 'course-s1',
    stageNumber: 1,
    stageTitle: '第一阶段：零基础',
    title: '零基础极速上手：认识 Google 表格与高效排版',
    subtitle: '从零认识行、列、单元格、排序筛选、冻结窗格与安全分享',
    level: '零基础',
    categoryId: 'cat-1',
    estimatedHours: 3,
    lessonIds: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'],
    outcomes: ['准确说出单元格坐标（如 B3）含义', '熟练使用冻结首行与筛选器', '设置“仅查看/可评论/可编辑”协作权限'],
  },
  {
    id: 'course-s2',
    stageNumber: 2,
    stageTitle: '第二阶段：初级',
    title: '规范建表实战：数据验证、条件格式与四大业务表',
    subtitle: '掌握下拉菜单防错、条件变色预警，做出考勤、成绩、工资、库存表',
    level: '初级',
    categoryId: 'cat-2',
    estimatedHours: 4.5,
    lessonIds: ['lesson-2-1', 'lesson-2-2'],
    outcomes: ['建立结构规范的一维明细表', '配置下拉列表与日期校验规则', '利用条件格式自动标红缺勤与低库存'],
  },
  {
    id: 'course-s3',
    stageNumber: 3,
    stageTitle: '第三阶段：中级函数',
    title: '中级函数精讲：逻辑判断、条件统计与跨表匹配',
    subtitle: '吃透 IF、SUMIFS、COUNTIFS、VLOOKUP、XLOOKUP 与 INDEX/MATCH',
    level: '中级',
    categoryId: 'cat-3',
    estimatedHours: 6,
    lessonIds: ['lesson-3-1', 'lesson-3-2'],
    outcomes: ['编写多层嵌套与 AND/OR 复合逻辑公式', '使用 SUMIFS 完成多维度业绩统计', '灵活运用 XLOOKUP 与 INDEX+MATCH 跨表取数'],
  },
  {
    id: 'course-s4',
    stageNumber: 4,
    stageTitle: '第四阶段：高级函数',
    title: '高级函数引擎：QUERY、FILTER、IMPORTRANGE 与 LAMBDA',
    subtitle: '用一条公式替代繁琐手工操作，构建全自动动态汇总系统',
    level: '高级',
    categoryId: 'cat-3',
    estimatedHours: 8,
    lessonIds: ['lesson-4-1', 'lesson-4-2'],
    outcomes: ['编写类 SQL 的 QUERY 查询语句', '使用 IMPORTRANGE 打通多份云端表格', '结合 ARRAYFORMULA 与 LAMBDA 实现整列自动化'],
  },
  {
    id: 'course-s5',
    stageNumber: 5,
    stageTitle: '第五阶段：数据分析',
    title: '商业数据分析：透视表、数据清洗与动态仪表盘',
    subtitle: '从杂乱原始数据中提炼洞察，打造交互式经营分析看板',
    level: '高级',
    categoryId: 'cat-4',
    estimatedHours: 5.5,
    lessonIds: ['lesson-5-1'],
    outcomes: ['3 分钟制作多维数据透视表', '使用 SPLIT/TRIM/CLEAN 批量清洗脏数据', '使用 Slicer 切片器联动多张图表'],
  },
  {
    id: 'course-s6',
    stageNumber: 6,
    stageTitle: '第六阶段：Apps Script',
    title: 'Apps Script 自动化学院：从 JS 语法到自动发信',
    subtitle: '编写云端脚本操作工作表、生成自定义菜单并配置定时任务',
    level: '专家级',
    categoryId: 'cat-5',
    estimatedHours: 9,
    lessonIds: ['lesson-6-1'],
    outcomes: ['掌握 JS 变量、数组、二维矩阵遍历', '熟练调用 SpreadsheetApp.getActiveSpreadsheet()', '配置定时触发器实现每日自动汇总与 MailApp 发信'],
  },
  {
    id: 'course-s7',
    stageNumber: 7,
    stageTitle: '第七阶段：AppSheet',
    title: 'AppSheet 无代码学院：将表格变成企业移动 App',
    subtitle: '掌握 Key/Label/Ref 建模、Views、Slices、Actions 与 Bots',
    level: '专家级',
    categoryId: 'cat-6',
    estimatedHours: 7,
    lessonIds: ['lesson-7-1'],
    outcomes: ['正确设置主键 Key 与展示列 Label', '通过 Ref 建立主子表关联关系', '配置审批流程 Bot 自动发送通知'],
  },
  {
    id: 'course-s8',
    stageNumber: 8,
    stageTitle: '第八阶段：综合开发',
    title: '全栈办公自动化系统架构与 AI 融合实战',
    subtitle: '串联 Forms + Sheets + Apps Script + AppSheet + Gemini AI',
    level: '专家级',
    categoryId: 'cat-7',
    estimatedHours: 10,
    lessonIds: ['lesson-8-1'],
    outcomes: ['设计可扩展的企业级多表系统架构', '打通采集、计算、审批、通知全链路', '合理接入 AI 摘要与智能客服能力'],
  },
];

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-1-1',
    courseId: 'course-s1',
    stageNumber: 1,
    title: '认识 Google Sheets 界面、行、列、单元格与工作表',
    durationMinutes: 18,
    level: '零基础',
    objectives: [
      '理解什么是工作簿（Spreadsheet）与工作表（Sheet）',
      '准确识别列标（A, B, C...）、行号（1, 2, 3...）和单元格地址（如 C5）',
      '掌握新建工作表、重命名与切换工作表的标准操作',
    ],
    explanation:
      '你可以把一份 Google Sheets 文件想象成一本“云端活页账本”。整份文件叫做工作簿（Spreadsheet），底部的一张张分页标签叫做工作表（Sheet）。每张工作表由纵向的“列（Column，用英文字母 A、B、C 表示）”和横向的“行（Row，用数字 1、2、3 表示）”交叉组成。行与列交叉形成的每一个小方格，就叫“单元格（Cell）”。例如第 B 列第 3 行的格子，名字就叫做 B3。',
    steps: [
      { step: 1, action: '新建空白表格', menuPath: 'Google 云端硬盘首页 -> 左上角「+ 新建」按钮 -> 点击「Google 表格」', inputValue: '无需输入，等待空白表格加载完成' },
      { step: 2, action: '修改文件名称', menuPath: '点击页面左上角默认的「无标题电子表格」文本框', inputValue: '输入：个人月度收支表，按 Enter 确认' },
      { step: 3, action: '定位并录入数据', menuPath: '用鼠标单击 A1 单元格，确认左上角名称框显示 A1', inputValue: '输入：日期，然后按 Tab 键向右跳到 B1 输入：项目，再按 Tab 到 C1 输入：金额' },
      { step: 4, action: '重命名底部工作表', menuPath: '双击底部「工作表1」标签（或点击右侧小三角 -> 重命名）', inputValue: '输入：12月明细，按 Enter 保存' },
    ],
    realCase: {
      scenario: '行政新人小李刚入职，需要建立公司第一份《办公用品采购登记表》，方便同事随时在线填报。',
      tableSample: [
        ['采购日期', '物品名称', '数量', '单价(元)', '采购人'],
        ['2026-12-01', 'A4打印纸(箱)', '5', '128', '张敏'],
        ['2026-12-03', '黑色签字笔(盒)', '10', '24', '王磊'],
      ],
      expectedOutcome: '表头清晰放在第 1 行，每一列只存一种类型的数据（日期、文本或数字），底部工作表标签命名为「12月采购」。',
    },
    guidedPractice: {
      prompt: '请在脑中或右侧「表格制作」沙盒中：在 A1 输入“姓名”，B1 输入“部门”，C1 输入“入职天数”，然后在第 2 行录入一条示例数据。请问“部门”列第 2 行的单元格地址是什么？',
      hint: '列字母在前，行数字在后。“部门”在第 B 列，第 2 行。',
      solution: '单元格地址是 B2。记住口诀：先看顶部的字母（列），再看左侧的数字（行）。',
    },
    independentPractice: {
      prompt: '如果一个区域从左上角 A2 一直拖动选中到右下角 D10，Google Sheets 中如何书写这个连续区域（Range）的地址？',
      checkKeyword: 'A2:D10',
      answerExplanation: '连续矩形区域用英文冒号 `:` 连接左上角和右下角单元格，标准写法为 A2:D10。',
    },
    commonErrors: [
      { error: '把数字和单位写进同一个单元格（如写“128元”）', cause: '文本后缀会导致后续无法进行 SUM 求和计算', fix: '单价列只输入纯数字 128，把“元”写在表头「单价(元)」中，或使用货币格式显示。' },
      { error: '同一张表里任意空行或合并表头', cause: '随意合并单元格会破坏后续排序与筛选功能', fix: '原始明细表保持第 1 行为唯一表头，每行一条完整记录。' },
    ],
    extensionTips: [
      '按 Ctrl + ;（Mac 为 Cmd + ;）可以一秒在当前单元格插入今天的日期。',
      '点击底部「+」号可以无限新增工作表，按住标签左右拖动可调整顺序。',
    ],
  },
  {
    id: 'lesson-1-2',
    courseId: 'course-s1',
    stageNumber: 1,
    title: '格式排版、排序、筛选与冻结首行',
    durationMinutes: 22,
    level: '零基础',
    objectives: [
      '为表格设置货币、百分比与日期格式',
      '冻结第 1 行表头，向下滚动数据不迷路',
      '创建筛选器并按金额降序排列数据',
    ],
    explanation:
      '数据录好后，如果表头随页面滚动消失、数字没有千分位或日期显示乱七八糟，阅读体验会非常差。Google Sheets 提供了“冻结（Freeze）”、“数字格式（Number Format）”和“筛选器（Filter）”三大核心排版利器，只需点击几下菜单即可让表格瞬间专业。',
    steps: [
      { step: 1, action: '冻结第 1 行表头', menuPath: '顶部菜单栏 -> 点击「查看(View)」-> 鼠标悬停「冻结(Freeze)」-> 选择「1 行(1 row)」', inputValue: '鼠标点击菜单即可，表头下方会出现一条灰色加粗线' },
      { step: 2, action: '设置数字货币格式', menuPath: '选中金额列 C2:C20 -> 顶部菜单「格式(Format)」->「数字(Number)」->「人民币(CNY)」或「会计」', inputValue: '原数字 1280 会自动显示为 ¥1,280.00（底层仍为纯数字）' },
      { step: 3, action: '启用筛选器', menuPath: '点击数据区域任意单元格（如 A1）-> 顶部菜单「数据(Data)」-> 点击「创建筛选器(Create a filter)」', inputValue: '第 1 行每个标题右侧都会出现倒三角漏斗图标' },
      { step: 4, action: '按金额从高到低排序', menuPath: '点击金额列标题右侧的漏斗图标 -> 选择「按降序排列(Sort Z -> A)」', inputValue: '整行数据会联动重排，不会打乱姓名与金额的对应关系' },
    ],
    realCase: {
      scenario: '市场部有 200 条投放渠道记录，主管要求快速找出花费最高的前 5 条记录并固定表头方便汇报。',
      tableSample: [
        ['渠道', '曝光量', '点击量', '花费(元)'],
        ['搜索广告', '45000', '1800', '6400'],
        ['信息流', '82000', '1640', '4920'],
      ],
      expectedOutcome: '冻结第 1 行后无论下拉到第 200 行都能看清列名；通过筛选器按「花费」降序，最大花费排在最前。',
    },
    guidedPractice: {
      prompt: '如果你只选中 C 列后直接点击列头排序，而没有选中整个表格或使用筛选器，可能会发生什么危险？',
      hint: '想一想 A 列的姓名和 B 列的部门会跟着一起移动吗？',
      solution: '如果脱离整表上下文只对单列排序，会导致 C 列数字顺序变了，但 A 列姓名没动，造成数据彻底错位！因此一定要打开「筛选器」再点列头漏斗排序。',
    },
    independentPractice: {
      prompt: '如果要冻结前 2 行表头，应该在顶部菜单依次点击哪几个选项？',
      checkKeyword: '查看',
      answerExplanation: '顶部菜单「查看(View)」->「冻结(Freeze)」->「2 行(2 rows)」。',
    },
    commonErrors: [
      { error: '创建筛选器前只选中了某一列', cause: '筛选器漏斗只作用在选定列，容易漏掉右侧数据', fix: '先只点中单个单元格（如 A1）再点「创建筛选器」，Google Sheets 会自动识别整块连续表格。' },
    ],
    extensionTips: [
      '多人协作时，若不想自己的筛选视图影响同事，请使用「数据 -> 筛选视图 -> 创建新的筛选视图」，只对自己可见！',
    ],
  },
  {
    id: 'lesson-1-3',
    courseId: 'course-s1',
    stageNumber: 1,
    title: '打印设置与协同分享权限管理',
    durationMinutes: 16,
    level: '零基础',
    objectives: [
      '掌握横向纸张与“调整为适合页面宽度”打印技巧',
      '区分查看者（Viewer）、评论者（Commenter）、编辑者（Editor）三种权限',
      '使用评论 @提及同事并保护关键单元格不被误改',
    ],
    explanation:
      'Google Sheets 最强之处在于实时云端协作，不需要反复微信传《最终版_v8.xlsx》。通过右上角绿色的「共享(Share)」按钮，你可以精确控制谁能看、谁能改，还能锁定公式区域防止新人误删。',
    steps: [
      { step: 1, action: '配置专业打印排版', menuPath: '顶部菜单「文件(File)」->「打印(Print)」-> 右侧面板「缩放」选「适合宽度」，方向选「横向」', inputValue: '勾选「网格线」并在页眉页脚开启「重复冻结行」' },
      { step: 2, action: '设置协作分享权限', menuPath: '点击右上角绿色「共享(Share)」按钮 -> 在输入栏填写同事邮箱 -> 右侧下拉框选择权限角色', inputValue: '选择「查看者」、「评论者」或「编辑者」后点击发送' },
      { step: 3, action: '保护重要公式区域', menuPath: '选中含公式的区域 ->「数据(Data)」->「保护工作表和范围(Protect sheets and ranges)」->「设置权限」', inputValue: '选择「仅限您」可编辑，防止他人误改公式' },
    ],
    realCase: {
      scenario: 'HR 需要把《员工绩效汇总表》发给 5 位部门主管，要求主管只能看和提意见，不能修改最终得分。',
      tableSample: [
        ['员工', '部门', '绩效分', '评语'],
        ['陈晓', '研发部', '92', '按时交付核心模块'],
      ],
      expectedOutcome: '在共享弹窗中将主管权限设为「评论者」，主管可右键单元格插入评论提出疑问，但无法篡改分数。',
    },
    guidedPractice: {
      prompt: '如果希望部门同事能填写 B 列的打卡数据，但绝对不能修改 C 列的自动计算公式，该用什么功能？',
      hint: '在「数据(Data)」菜单里有一个与锁定有关的选项。',
      solution: '使用「数据 -> 保护工作表和范围」，只选中 C 列设置保护权限为“仅限您”。',
    },
    independentPractice: {
      prompt: '如果只想让收到链接的人查看表格、但不能下载或修改，在共享权限中应选择哪一种角色？',
      checkKeyword: '查看者',
      answerExplanation: '应选择「查看者(Viewer)」，并在共享右上角齿轮设置中取消勾选“查看者和评论者可以下载、打印和复制”。',
    },
    commonErrors: [
      { error: '把链接设为“知道链接的任何人都可以编辑”发到公开群', cause: '任何人都能清空或盗取数据', fix: '公开分享只给「查看者」，内部编辑请指定邮箱授权。' },
    ],
    extensionTips: [
      '在「文件 -> 版本历史记录」中，你可以随时找回过去任意时刻的表格快照，再也不怕同事误删整张表。',
    ],
  },
  {
    id: 'lesson-2-1',
    courseId: 'course-s2',
    stageNumber: 2,
    title: '数据验证下拉列表与条件格式预警',
    durationMinutes: 25,
    level: '初级',
    objectives: [
      '为部门、状态列配置标准化下拉菜单，杜绝拼写五花八门',
      '使用条件格式让“缺勤”、“逾期”、“低库存”自动变红高亮',
    ],
    explanation:
      '手工录入最大的问题是“销售部”被写成“销售”、“Sales”或“市场销售”，导致后续统计漏算。通过「数据验证(Data Validation)」限制只能从下拉列表选择，再配合「条件格式(Conditional Formatting)」让异常行自动标红，表格立刻拥有了防错与预警能力。',
    steps: [
      { step: 1, action: '打开数据验证侧边栏', menuPath: '选中部门列 B2:B100 -> 顶部菜单「数据(Data)」->「数据验证(Data validation)」->「+ 添加规则」', inputValue: '条件选择「下拉菜单」' },
      { step: 2, action: '配置选项与颜色', menuPath: '在选项框依次填入选项并点击「完成」', inputValue: '选项1：研发部；选项2：市场部；选项3：运营部；高级选项选「拒绝输入」' },
      { step: 3, action: '添加条件格式高亮规则', menuPath: '选中状态列 D2:D100 ->「格式(Format)」->「条件格式(Conditional formatting)」', inputValue: '格式规则选「文本完全匹配」，输入：缺勤，设置浅红底色+深红文字，点击完成' },
    ],
    realCase: {
      scenario: '仓库管理员小王维护《库存台账》，需要状态列下拉选择，并且库存数量低于 10 时整格自动标红预警。',
      tableSample: [
        ['商品编号', '商品名称', '当前库存', '状态'],
        ['SKU-01', '无线键盘', '45', '正常'],
        ['SKU-02', 'USB-C 扩展坞', '6', '紧缺'],
      ],
      expectedOutcome: '对 C2:C100 设置条件格式「小于 10」标红，SKU-02 的 6 自动变红提醒补货。',
    },
    guidedPractice: {
      prompt: '在条件格式中，如果希望当 D2 单元格等于“缺勤”时，让整行 A2:D2 都变成浅红色，规则公式怎么写？',
      hint: '需要使用自定义公式，并且用 `$` 符号锁定列 D。',
      solution: '应用范围填 `A2:D100`，格式规则选「自定义公式」，输入 `=$D2="缺勤"`。锁定 `$D` 列后，整行每一格都会去判断 D 列的值。',
    },
    independentPractice: {
      prompt: '为了防止同事在下拉菜单列强行手动打字输入不在列表里的错误值，数据验证的高级选项应选择什么？',
      checkKeyword: '拒绝输入',
      answerExplanation: '在「数据验证 -> 高级选项」中，将“如果数据无效”设为「拒绝输入(Reject the input)」，即可彻底拦截非法录入。',
    },
    commonErrors: [
      { error: '条件格式应用范围包含第 1 行表头，导致表头也变色', cause: '选区误从 A1 开始', fix: '应用范围务必从数据首行（如 A2:D100）开始。' },
    ],
    extensionTips: [
      'Google Sheets 新版下拉菜单自带彩色胶囊样式，不仅能规范输入，还能让状态看板一目了然。',
    ],
  },
  {
    id: 'lesson-2-2',
    courseId: 'course-s2',
    stageNumber: 2,
    title: '四大基础业务表设计与四则运算实战',
    durationMinutes: 28,
    level: '初级',
    objectives: [
      '掌握公式以 `=` 开头以及相对引用与绝对引用（`$`）的区别',
      '独立搭建考勤表、成绩表、工资表、库存表的核心计算列',
    ],
    explanation:
      '所有 Google Sheets 公式都必须以英文等号 `=` 开头。加减乘除分别用 `+`、`-`、`*`、`/`。当你向下拖动公式填充整列时，单元格引用会自动下移（相对引用）；如果某个税率或单价固定在 `$F$1`，就需要用 `$` 符号锁死（绝对引用，按 F4 键快速切换）。',
    steps: [
      { step: 1, action: '编写工资实发公式', menuPath: '点击工资表「实发工资」列 E2 单元格', inputValue: '输入：=B2+C2-D2（基本工资+绩效-扣款），按 Enter' },
      { step: 2, action: '批量向下填充公式', menuPath: '选中 E2，将鼠标移至单元格右下角蓝色小圆点（填充柄），变为十字后双击或向下拖动', inputValue: '下方各行自动计算 =B3+C3-D3、=B4+C4-D4' },
      { step: 3, action: '锁定固定提成比例', menuPath: '假设全局提成比例写在 H1，在 F2 计算提成', inputValue: '输入：=E2*$H$1，向下拖动时 $H$1 保持不变' },
    ],
    realCase: {
      scenario: '人事主管需要计算每位员工的月度应发薪资：应发 = 基本工资 + 岗位津贴 + 加班费 - 请假扣款。',
      tableSample: [
        ['姓名', '基本工资', '津贴', '加班费', '扣款', '应发工资'],
        ['林悦', '8500', '800', '450', '0', '=B2+C2+D2-E2'],
        ['周宇', '7200', '600', '0', '300', '=B3+C3+D3-E3'],
      ],
      expectedOutcome: '林悦应发 9750，周宇应发 7500，修改任意基础项后应发工资实时自动刷新。',
    },
    guidedPractice: {
      prompt: '库存表中，B2 是期初库存，C2 是本月入库，D2 是本月出库，请问 E2「期末结存」公式怎么写？',
      hint: '结存 = 期初 + 入库 - 出库。',
      solution: '在 E2 输入 `=B2+C2-D2`。',
    },
    independentPractice: {
      prompt: '如果公式 `=A2*B1` 向下拖动一行后变成了 `=A3*B2`，但我们希望始终乘以 B1 单元格的固定汇率，应把公式修改为什么？',
      checkKeyword: '$B$1',
      answerExplanation: '应写成 `=A2*$B$1`，加上美元符号 `$` 进行绝对引用锁定，向下或向右拖动时就不会偏移。',
    },
    commonErrors: [
      { error: '输入中文全角符号或忘记写等号 `=`', cause: '单元格把公式当成了普通文字', fix: '切换到英文输入法，确保以 `=` 开头。' },
      { error: '除法分母为 0 出现 `#DIV/0!`', cause: '当本月销量或人数为 0 时直接相除', fix: '使用 `=IFERROR(B2/C2, 0)` 优雅处理除零报错。' },
    ],
    extensionTips: [
      '在电脑上编辑公式时，选中引用部分如 `B1` 按键盘 `F4` 键，可一键循环切换 `B1 -> $B$1 -> B$1 -> $B1`。',
    ],
  },
  {
    id: 'lesson-3-1',
    courseId: 'course-s3',
    stageNumber: 3,
    title: '逻辑与条件统计：IF / AND / OR 与 SUMIFS / COUNTIFS',
    durationMinutes: 30,
    level: '中级',
    objectives: [
      '熟练用 IF 配合 AND/OR 实现多条件业务评级',
      '使用 SUMIFS 与 COUNTIFS 按部门、月份、状态多维度统计金额和笔数',
    ],
    explanation:
      '中级阶段的核心是“让表格懂业务规则”。`IF(条件, 成立返回值, 不成立返回值)` 负责做判断；当需要“同时满足”多个条件时用 `AND(...)`，只需满足其一用 `OR(...)`。而当老板问“华东区 12 月已回款订单总金额是多少”时，单靠 SUM 不够，必须请出多条件求和利器 `SUMIFS(求和区域, 条件区域1, 条件1, 条件区域2, 条件2)`。',
    steps: [
      { step: 1, action: '编写及格与优秀评级公式', menuPath: '在成绩表 D2 单元格输入公式', inputValue: '=IF(C2>=90, "优秀", IF(C2>=60, "及格", "补考"))' },
      { step: 2, action: '结合 AND 判断全勤奖资格', menuPath: '设 B2 为出勤天数，C2 为迟到次数，在 D2 输入', inputValue: '=IF(AND(B2>=22, C2=0), 500, 0)' },
      { step: 3, action: '使用 SUMIFS 多条件统计销售额', menuPath: '在汇总表 B2 输入公式（数据在明细表 A:D）', inputValue: '=SUMIFS(明细!D:D, 明细!B:B, "华东区", 明细!C:C, "已回款")' },
    ],
    realCase: {
      scenario: '财务需要按部门统计「已报销」状态的差旅费总额，并统计报销单数量。',
      tableSample: [
        ['单号', '部门', '状态', '金额'],
        ['EX-01', '研发部', '已报销', '1200'],
        ['EX-02', '研发部', '审批中', '850'],
        ['EX-03', '市场部', '已报销', '2400'],
      ],
      expectedOutcome: '使用 `=SUMIFS(D2:D4, B2:B4, "研发部", C2:C4, "已报销")` 得到 1200；用 `COUNTIFS` 得到 1 笔。',
    },
    guidedPractice: {
      prompt: '注意区分 SUMIF 与 SUMIFS 的参数顺序！请问 SUMIFS 的第一个参数是什么？',
      hint: 'SUMIF 求和区域在最后，SUMIFS 为了支持无限个条件，把求和区域放到了哪里？',
      solution: 'SUMIFS 的第一个参数永远是「求和区域 (sum_range)」，后面成对跟上「条件区域1, 条件1, 条件区域2, 条件2...」。',
    },
    independentPractice: {
      prompt: '请写出公式：统计 A2:A50 为“市场部”且 B2:B50 金额大于 1000 的订单笔数。',
      checkKeyword: 'COUNTIFS',
      answerExplanation: '标准公式：`=COUNTIFS(A2:A50, "市场部", B2:B50, ">1000")`。注意比较运算符要放在英文双引号内。',
    },
    commonErrors: [
      { error: '把 `>1000` 直接裸写而不加双引号，引发 `#ERROR!`', cause: 'SUMIFS/COUNTIFS 条件参数需要文本格式判断符', fix: '写成 `">1000"`，若引用单元格 F1 则写成 `">"&F1`。' },
      { error: 'SUMIFS 各条件区域行数不一致，返回 `#VALUE!`', cause: '例如一个写了 A2:A50，另一个写了 B2:B60', fix: '确保所有区域起止行号完全一致。' },
    ],
    extensionTips: [
      '如果需要支持“包含某个关键词”的模糊条件统计，可在条件前后加通配符 `*`，例如 `"*手机*"`。',
    ],
  },
  {
    id: 'lesson-3-2',
    courseId: 'course-s3',
    stageNumber: 3,
    title: '跨表查找三剑客：VLOOKUP、XLOOKUP 与 INDEX + MATCH',
    durationMinutes: 34,
    level: '中级',
    objectives: [
      '掌握 VLOOKUP 第 4 个参数填 FALSE/0 进行精确匹配',
      '使用现代函数 XLOOKUP 解决反向查找与找不到时的默认提示',
      '理解 INDEX + MATCH 经典双向查找原理',
    ],
    explanation:
      '在实际办公中，商品价格在《商品档案表》，订单明细在《销售表》，我们需要根据商品编号把单价自动“抓”过来。`VLOOKUP(查找值, 区域, 第几列, FALSE)` 是最经典的纵向查找函数，但它要求查找列必须在最左侧。Google Sheets 原生支持的 `XLOOKUP(查找值, 查找列, 返回列, 未找到默认值)` 则彻底摆脱了这个限制！',
    steps: [
      { step: 1, action: '编写 VLOOKUP 精确匹配公式', menuPath: '在订单表 C2 单元格根据 A2 商品编号取商品表第 3 列单价', inputValue: '=VLOOKUP(A2, 商品表!$A$2:$D$100, 3, FALSE)' },
      { step: 2, action: '升级为 XLOOKUP 双向容错写法', menuPath: '同样在 C2 单元格改用更稳健的 XLOOKUP', inputValue: '=XLOOKUP(A2, 商品表!$A$2:$A$100, 商品表!$C$2:$C$100, "未建档商品")' },
      { step: 3, action: '体验 INDEX + MATCH 组合', menuPath: '先用 MATCH 找行号，再用 INDEX 取对应位置值', inputValue: '=INDEX(商品表!$C$2:$C$100, MATCH(A2, 商品表!$A$2:$A$100, 0))' },
    ],
    realCase: {
      scenario: 'HR 需要根据员工工号，从《花名册》自动带出员工姓名和所属部门到《考勤表》。',
      tableSample: [
        ['工号', '姓名(XLOOKUP带出)', '部门(XLOOKUP带出)'],
        ['E1002', '=XLOOKUP(A2, 花名册!A:A, 花名册!B:B, "无此员工")', '=XLOOKUP(A2, 花名册!A:A, 花名册!C:C, "-")'],
      ],
      expectedOutcome: '只要录入工号 E1002，姓名和部门瞬间自动带出；即使花名册以后新增列也不会报错。',
    },
    guidedPractice: {
      prompt: '为什么 VLOOKUP 第四个参数几乎总是要写 `FALSE` 或 `0`？如果省略不写会怎样？',
      hint: '省略第四参数默认是 TRUE（模糊/近似匹配）。',
      solution: '省略第四参数会默认近似匹配，要求第一列必须严格升序排列，否则会匹配到错误的人名或价格！所以日常精准查找必须写 `FALSE` 或 `0`。',
    },
    independentPractice: {
      prompt: '某张表 A 列是姓名、B 列是工号，现在知道 B 列工号想反向查找 A 列姓名，最推荐用哪个函数？',
      checkKeyword: 'XLOOKUP',
      answerExplanation: '推荐用 `XLOOKUP(工号, B:B, A:A, "未找到")`，因为 VLOOKUP 无法直接向左查找，而 XLOOKUP 分别指定查找列和返回列，天然支持任意方向。',
    },
    commonErrors: [
      { error: '出现 `#N/A` 找不到匹配项', cause: '常见原因：一边有前后空格、一边是文本数字一边是纯数字，或查找区域忘加 `$` 锁定', fix: '先检查是否有空格（用 TRIM 清洗），并使用 `$A$2:$D$100` 锁定区域，外层可套 `IFNA(..., "未匹配")`。' },
    ],
    extensionTips: [
      'XLOOKUP 还可以一次性返回多列结果！比如 `=XLOOKUP(A2, 花名册!A:A, 花名册!B:D)` 可直接同时带出姓名、部门、职级三列。',
    ],
  },
  {
    id: 'lesson-4-1',
    courseId: 'course-s4',
    stageNumber: 4,
    title: '动态数组与 QUERY 神级函数：一条公式顶十个透视表',
    durationMinutes: 36,
    level: '高级',
    objectives: [
      '掌握 FILTER + SORT + UNIQUE 实时动态过滤与去重排序',
      '学会 Google Sheets 独有王牌函数 QUERY 的 SELECT/WHERE/GROUP BY 语法',
      '用 IMPORTRANGE 实现跨不同 Google 表格文件的数据实时同步',
    ],
    explanation:
      '从这一课开始，你正式步入 Google Sheets 高级开发者领域！不同于传统函数只能算一格，Google Sheets 的动态数组函数只需写在左上角一个单元格，结果就会自动“溢出”填满整个区域，并且源数据一改，汇总结果毫秒级联动更新。其中 `QUERY(数据区域, "select ... where ... group by ...", 标题行数)` 更是直接把 SQL 查询能力搬进了电子表格！',
    steps: [
      { step: 1, action: '用 FILTER 提取所有待跟进客户', menuPath: '在看板表 A2 单元格输入公式', inputValue: '=SORT(FILTER(客户库!A2:E, 客户库!D2:D="跟进中"), 5, FALSE)' },
      { step: 2, action: '编写 QUERY 按部门汇总销售额', menuPath: '在汇总表 A1 输入 QUERY 公式（注意列名区分大小写且必须用大写字母）', inputValue: '=QUERY(销售明细!A1:E, "SELECT B, SUM(E), COUNT(A) WHERE C=\'已成交\' GROUP BY B ORDER BY SUM(E) DESC LABEL SUM(E)\'成交总额\'", 1)' },
      { step: 3, action: '跨文件同步 IMPORTRANGE', menuPath: '在总表 A1 输入来源表格链接与范围，首次输入后悬停单元格点击蓝色「允许访问」按钮', inputValue: '=IMPORTRANGE("https://docs.google.com/spreadsheets/d/表格ID", "12月!A1:F100")' },
    ],
    realCase: {
      scenario: '集团总部需要把华北、华南两份独立文件中的《门店日报》实时同步到总控表，并用 QUERY 统计各区月度营收排行。',
      tableSample: [
        ['区域', '成交总额', '订单数'],
        ['华南区', '486000', '142'],
        ['华北区', '392500', '118'],
      ],
      expectedOutcome: '通过 `{IMPORTRANGE(...); IMPORTRANGE(...)}` 纵向拼接两个文件，再外包 `QUERY` 一步生成实时动态排行榜。',
    },
    guidedPractice: {
      prompt: '在 `QUERY(A1:E, "SELECT A, SUM(E) WHERE B=\'研发部\' GROUP BY A", 1)` 中，最后一个参数 `1` 代表什么意思？',
      hint: '这个参数告诉 QUERY 数据源顶部有几行表头。',
      solution: '最后一个参数 `1` 表示数据源第 1 行是标题行（Headers），QUERY 会自动保留标题并只对第 2 行起的数据进行筛选和分组。',
    },
    independentPractice: {
      prompt: '在 QUERY 语句中，如果字符串条件需要写中文“已付款”，内部应该使用哪种引号？',
      checkKeyword: '单引号',
      answerExplanation: '外层整个查询语句已经用双引号 `""` 包裹，内部字符串条件必须用英文单引号 `\'\'`，如 `WHERE C=\'已付款\'`。',
    },
    commonErrors: [
      { error: 'QUERY 报错 `#VALUE! Unable to parse query string`', cause: '常见原因：列字母写成了小写（应为大写 A/B/C），或条件字符串用了双引号未转义，或写了聚合函数 SUM() 却忘记写 GROUP BY', fix: '确保列名大写，非聚合列全部写入 GROUP BY 子句。' },
      { error: 'IMPORTRANGE 报错 `#REF! 您需要关联这些工作表`', cause: '首次跨文档连接尚未授权', fix: '点击报错单元格，点击弹出框中的「允许访问(Allow access)」按钮即可恢复。' },
    ],
    extensionTips: [
      '用花括号 `{区域1; 区域2}` 可以纵向堆叠多个表格；用 `{区域1, 区域2}` 可以横向拼接多列。在 QUERY 中用 Col1, Col2 代替 A, B 引用拼接后的数据！',
    ],
  },
  {
    id: 'lesson-4-2',
    courseId: 'course-s4',
    stageNumber: 4,
    title: '整列自动化引擎：ARRAYFORMULA、LET 与 LAMBDA 家族',
    durationMinutes: 35,
    level: '高级',
    objectives: [
      '使用 ARRAYFORMULA 让表头一格公式自动覆盖未来新增的几千行数据',
      '使用 LET 定义中间变量，让复杂公式告别重复计算并提速',
      '理解 LAMBDA 与 MAP / REDUCE / SCAN 的现代函数式思维',
    ],
    explanation:
      '当你接入了 Google Forms 自动收集数据，每次有新表单提交都会插入新行，手工下拉的公式根本来不及覆盖！这时在公式外层套上 `ARRAYFORMULA`，并将判断写在表头第 1 行（使用数组字面量 `{"小计"; ARRAYFORMULA(IF(A2:A="","", B2:B*C2:C))}`），就能实现“永不失效的整列自动计算”。而 `LET` 与 `LAMBDA + MAP` 则是写复杂业务公式的终极武器。',
    steps: [
      { step: 1, action: '在表头写入 ARRAYFORMULA 自动算总价', menuPath: '清空 D2 以下所有单元格，只在表头 D1 输入', inputValue: '={"总价"; ARRAYFORMULA(IF(A2:A="", "", B2:B*C2:C))}' },
      { step: 2, action: '使用 LET 优化长公式可读性', menuPath: '避免在公式里写两次同样的 VLOOKUP，改用 LET 命名变量', inputValue: '=LET(price, XLOOKUP(A2, 商品!A:A, 商品!C:C, 0), qty, B2, IF(qty>=10, price*qty*0.9, price*qty))' },
      { step: 3, action: '使用 SCAN 计算逐行累计余额', menuPath: '在 E2 输入 SCAN 实现流水账余额自动滚存', inputValue: '=SCAN(0, D2:D10, LAMBDA(acc, cur, acc + cur))' },
    ],
    realCase: {
      scenario: '资金流水表中，每新增一笔收支，都需要自动算出截至该行的账户累计余额，而且不希望拖动公式出错。',
      tableSample: [
        ['日期', '收支变动', '累计余额(SCAN自动生成)'],
        ['12-01', '5000', '5000'],
        ['12-02', '-1200', '3800'],
        ['12-03', '800', '4600'],
      ],
      expectedOutcome: '只需在 C2 写入一条 `SCAN(0, B2:B4, LAMBDA(acc, v, acc+v))`，整列累计余额一次性溢出算完。',
    },
    guidedPractice: {
      prompt: '为什么在 ARRAYFORMULA 中常写 `IF(A2:A="", "", ...)` 这一步判断？',
      hint: '如果不判断 A 列是否为空，下面几千个空白行会显示什么？',
      solution: '如果不加空行拦截，整列下面的空白行都会算出一堆 `0` 或 `#N/A`！先判断 `IF(A2:A="", "", ...)` 可以让空白行保持干净空白。',
    },
    independentPractice: {
      prompt: '在函数式组合中，哪个函数可以把 LAMBDA 逻辑逐个元素映射应用到数组中的每一个值并输出同尺寸数组？',
      checkKeyword: 'MAP',
      answerExplanation: '`MAP(数组, LAMBDA(x, 表达式))` 用于逐元素转换数组；`REDUCE` 汇总为单个值；`SCAN` 则输出每一步的中间累计值。',
    },
    commonErrors: [
      { error: '数组公式出现 `#REF! 覆盖了非空单元格的数据`', cause: '公式想要向下溢出结果，但下方某个格子里有残留文字或空格', fix: '清空该列公式下方的所有手工内容即可恢复。' },
      { error: '在 ARRAYFORMULA 中误用 AND() 或 OR()', cause: 'AND()/OR() 会把整列合并成单个 TRUE/FALSE，无法逐行计算', fix: '在 ARRAYFORMULA 里用乘法 `*` 表示“且（AND）”，用加法 `+` 表示“或（OR）”，例如 `(B2:B="研发")*(C2:C>80)`。' },
    ],
    extensionTips: [
      '配合「数据 -> 命名函数(Named functions)」，你可以把写好的 LAMBDA 封装成属于自己公司的专属函数，比如 `CALC_TAX(amount)`！',
    ],
  },
  {
    id: 'lesson-5-1',
    courseId: 'course-s5',
    stageNumber: 5,
    title: '数据透视表、脏数据清洗与动态管理看板',
    durationMinutes: 32,
    level: '高级',
    objectives: [
      '使用 TRIM、CLEAN、SPLIT、PROPER 标准化清洗导入的脏数据',
      '快速构建多维数据透视表（Pivot Table）统计占比与同比',
      '插入交互式切片器（Slicer）与 Sparkline 迷你图打造动态看板',
    ],
    explanation:
      '真实工作中的数据往往充满多余空格、大小写混杂或把省市区挤在同一格里。分析前务必先做数据清洗，再把规整的一维表送入「插入 -> 数据透视表」进行多维切片。最后配合「数据 -> 添加切片器」，让老板自己点选月份和部门就能实时刷新整页图表。',
    steps: [
      { step: 1, action: '清洗多余空格与拆分文本', menuPath: '在清洗列输入公式组合', inputValue: '=ARRAYFORMULA(TRIM(SPLIT(A2:A100, "-")))' },
      { step: 2, action: '生成数据透视表', menuPath: '选中规范数据表 -> 顶部菜单「插入(Insert)」->「数据透视表(Pivot table)」-> 新建工作表', inputValue: '右侧编辑器：行选「部门」，列选「月份」，值选「销售额(SUM)」' },
      { step: 3, action: '添加交互切片器与迷你图', menuPath: '「数据(Data)」->「添加切片器(Add a slicer)」；或在单元格内输入 SPARKLINE 公式', inputValue: '=SPARKLINE(B2:G2, {"charttype","column"; "color","#2563EB"})' },
    ],
    realCase: {
      scenario: '从 ERP 导出的订单表中，“区域-城市”挤在一列且尾部带有不可见换行符，需要清洗后做出各省月度趋势看板。',
      tableSample: [
        ['原始字段', '清洗后区域', '清洗后城市', '近6月趋势'],
        [' 华东 - 上海 ', '华东', '上海', '迷你柱状图'],
      ],
      expectedOutcome: '先用 `TRIM(CLEAN(...))` 去杂音、`SPLIT` 拆两列，再通过透视表与切片器生成一键切换的经营分析看板。',
    },
    guidedPractice: {
      prompt: '做数据透视表之前，为什么要求源数据表不能有“合并单元格”和“小计行”？',
      hint: '透视表是按行逐条聚合的，如果源表里自己带有“小计行”，结果会怎样？',
      solution: '源表中的合并单元格会导致空白字段无法归类，而手工小计行会被透视表再次累加，造成金额翻倍失真！',
    },
    independentPractice: {
      prompt: '哪个 Google Sheets 函数可以直接在单个单元格里画出折线图、柱状图或盈亏图？',
      checkKeyword: 'SPARKLINE',
      answerExplanation: '`SPARKLINE(数据范围, [选项])` 可以在单元格内部渲染轻量级趋势图，非常适合在表格行尾展示近几月走势。',
    },
    commonErrors: [
      { error: '透视表出现两个看似一模一样的分类（如“研发部”和“研发部 ”）', cause: '其中一条尾部多了一个隐藏空格', fix: '回到源数据使用 `TRIM()` 函数统一去除首尾空格。' },
    ],
    extensionTips: [
      '在透视表的“值(Values)”设置中，可以把「显示为(Show as)」改成「占总计的百分比」，一秒看出各产品线营收占比！',
    ],
  },
  {
    id: 'lesson-6-1',
    courseId: 'course-s6',
    stageNumber: 6,
    title: 'Apps Script 基础：SpreadsheetApp 读写与自动邮件提醒',
    durationMinutes: 40,
    level: '专家级',
    objectives: [
      '打开脚本编辑器并理解 JavaScript 变量、二维数组与 for 循环',
      '使用 getRange().getValues() 批量读取并按条件写回表格',
      '创建自定义菜单 onOpen 并结合定时触发器自动发邮件',
    ],
    explanation:
      '公式再强，也只能在单元格里算数字；而 Google Apps Script 能让表格长出“手脚”：自动生成新工作表、按时发邮件提醒审批、调用外部 REST API！核心秘诀在于理解 Google Sheets 的数据在脚本中就是一个二维数组 `values[row][col]`，务必“批量读取、内存循环、批量写回”，避免在循环里频繁调用 `getValue()` 导致脚本超时。',
    steps: [
      { step: 1, action: '打开 Apps Script 编辑器', menuPath: '在表格顶部菜单点击「扩展程序(Extensions)」->「Apps Script」', inputValue: '进入云端 IDE，默认存在 Code.gs 文件' },
      { step: 2, action: '编写批量巡检脚本', menuPath: '在 Code.gs 中粘贴库存预警函数并按 Ctrl+S 保存', inputValue: 'const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();' },
      { step: 3, action: '配置定时触发器', menuPath: '点击左侧闹钟图标「触发器(Triggers)」-> 右下角「+ 添加触发器」', inputValue: '选择函数 -> 事件来源选「时间驱动」-> 每天上午 9 点至 10 点运行' },
    ],
    realCase: {
      scenario: '每天早上 9 点自动扫描《库存台账》，凡是库存 < 10 且尚未标记“已提醒”的物品，自动发送告警邮件给采购并把状态改为“已提醒”。',
      tableSample: [
        ['物品', '库存', '预警状态'],
        ['热敏标签纸', '4', '待处理 -> 脚本自动改为：已提醒'],
      ],
      expectedOutcome: '零人工干预，每天早晨采购邮箱准时收到低库存清单，表格状态同步更新。',
    },
    guidedPractice: {
      prompt: '为什么在 Apps Script 中应该用一次 `getRange(2, 1, 100, 5).getValues()`，而不是在 for 循环里调用 100 次 `getRange(i, 1).getValue()`？',
      hint: '每一次调用 `getValue()` 都相当于向 Google 服务器发起一次远程读写请求。',
      solution: 'Apps Script 每次读写表格都有跨服务通信耗时，循环 500 次会耗费数十秒甚至超过 6 分钟执行上限；而一次 `getValues()` 读取整个二维数组仅需几十毫秒！',
    },
    independentPractice: {
      prompt: '在 Google Apps Script 中，哪个特殊保留函数名会在用户每次打开电子表格时自动运行并常用于添加自定义顶部菜单？',
      checkKeyword: 'onOpen',
      answerExplanation: '`function onOpen() { ... }` 是简单触发器（Simple Trigger），打开表格时自动执行 `SpreadsheetApp.getUi().createMenu(...)`。',
    },
    commonErrors: [
      { error: '脚本索引偏移差 1 位', cause: '表格行列编号从 1 开始（getRange(1,1)），而 JavaScript 数组下标从 0 开始（values[0][0]）', fix: '牢记：表格 API 坐标 1-based，JS 数组下标 0-based！' },
    ],
    extensionTips: [
      '你可以在右侧导航进入「Apps Script学院」代码实验室，直接在线编写并安全试运行 `SpreadsheetApp` 脚本！',
    ],
  },
  {
    id: 'lesson-7-1',
    courseId: 'course-s7',
    stageNumber: 7,
    title: 'AppSheet 实战：从数据结构建模到自动化 Bot 上线',
    durationMinutes: 35,
    level: '专家级',
    objectives: [
      '掌握 AppSheet 表格三大基石：Key（主键）、Label（展示标签）与 Ref（外键关联）',
      '创建 Slices 数据切片过滤“待我审批”记录并配置 Views 移动视图',
      '设置 Action 快捷按钮与 Bot 自动化邮件/状态流转',
    ],
    explanation:
      '很多企业希望业务员能在手机上扫码入库、主管能在手机上点“同意”审批请假，但自己开发 iOS/Android App 成本太高。Google AppSheet 可以直接读取你的 Google Sheets，在 10 分钟内生成跨平台移动应用！关键在于表格结构设计：每张表必须有唯一不重复的 `Key` 列（建议用 `UNIQUEID()` 自动生成），关联表之间用 `Ref` 类型建立父子关系。',
    steps: [
      { step: 1, action: '从 Google Sheets 一键创建 AppSheet', menuPath: '表格菜单「扩展程序(Extensions)」->「AppSheet」->「创建应用(Create an app)」', inputValue: '等待 AppSheet 自动识别表格列名与数据类型' },
      { step: 2, action: '校正 Key、Label 与 Ref 字段', menuPath: '左侧「Data」-> 展开表列配置 -> 勾选 ID 列为 Key，名称列为 Label，关联列类型改为 Ref', inputValue: '开启「Is a part of」可实现主表详情页内直接录入明细子表' },
      { step: 3, action: '配置 Slice 切片与 Bot 自动化', menuPath: '「Data -> Slices」设置过滤条件 `[审批状态]="待审批"`；「Automation -> Bots」新增数据变更触发发送邮件', inputValue: '在「Security -> Security Filters」用 `USEREMAIL()=[申请人邮箱]` 隔离员工隐私数据' },
    ],
    realCase: {
      scenario: '将《请假审批系统》表格封装为员工手机端 App：员工手机提交请假单，主管在「待审批」视图一键点击“批准”按钮。',
      tableSample: [
        ['请假ID(Key)', '员工邮箱', '请假天数', '状态'],
        ['LV-9a2f', 'li@company.com', '2', '待审批'],
      ],
      expectedOutcome: '员工仅看到自己提交的请假记录，主管点击“批准” Action 后状态自动更新，Bot 自动邮件通知申请人。',
    },
    guidedPractice: {
      prompt: '为什么绝对不要把“员工姓名”设为主键 Key，而应该专门增加一列“ID”作为 Key？',
      hint: '公司里可能会出现两个重名的“张伟”吗？如果改名了怎么办？',
      solution: 'Key 必须全局唯一且不可更改。姓名可能重复或修改，一旦修改就会导致关联的子表记录全部断链！所以一定要用独立 ID 作 Key，把姓名设为 Label（给用户看的名字）。',
    },
    independentPractice: {
      prompt: '在 AppSheet 中，如果希望普通员工打开 App 时只能加载到自己的数据（底层服务端隔离），应该配置什么功能而不是仅靠 Slice 过滤？',
      checkKeyword: 'Security Filter',
      answerExplanation: '应配置「Security Filters（安全过滤器）」，例如 `[员工邮箱] = USEREMAIL()`，数据在服务器下发到手机前就会被过滤，真正保障数据隐私。',
    },
    commonErrors: [
      { error: '表格第 1 行存在合并单元格或双行表头，导致 AppSheet 识别失败', cause: 'AppSheet 严格要求第 1 行为单行纯文本列名', fix: '保持数据源第 1 行为干净唯一的单行字段名，第 2 行起为数据。' },
    ],
    extensionTips: [
      'AppSheet 的 `QR Code / Barcode` 扫描开关只需勾选 `Scannable`，手机摄像头立刻变身仓库扫码枪！',
    ],
  },
  {
    id: 'lesson-8-1',
    courseId: 'course-s8',
    stageNumber: 8,
    title: '综合系统架构：Forms + Sheets + Script + AppSheet + AI',
    durationMinutes: 42,
    level: '专家级',
    objectives: [
      '设计高内聚、低耦合的五位一体企业办公自动化蓝图',
      '合理划分采集层、计算层、自动化层、移动端与 AI 辅助层职责',
      '掌握真实项目上线前的压测、权限审计与备份策略',
    ],
    explanation:
      '真正的高手不会把所有逻辑硬塞进一个臃肿的表格里，而是让每个 Google Workspace 组件各司其职：外部访客/匿名申报用 **Google Forms** 采集（防止触碰核心表格）；核心数据校验、关联账本与管理看板放在 **Google Sheets**；定时对账、PDF 对账单生成与跨系统 Webhook 交给 **Apps Script**；一线员工外勤打卡与审批交给 **AppSheet**；非结构化周报总结、异常归因与公式问答则由服务端安全接入 **Gemini AI** 完成！',
    steps: [
      { step: 1, action: '规划分层数据流', menuPath: 'Forms 采集表 -> Sheets 原始库(只追加不修改) -> Sheets 看板表(QUERY聚合)', inputValue: '确保原始库受保护，仅由 Forms/AppSheet/脚本写入' },
      { step: 2, action: '配置跨模块联动触发器', menuPath: 'Apps Script 添加 `onFormSubmit` 触发器', inputValue: '收到表单提交后自动校验库存并生成编号' },
      { step: 3, action: '集成 Gemini 智能分析接口', menuPath: '通过安全后端代理或 Apps Script `UrlFetchApp` 调用 Gemini API（密钥存 Script Properties）', inputValue: '自动生成每周经营摘要并推送至管理层邮箱' },
    ],
    realCase: {
      scenario: '为一家 80 人贸易公司交付《综合办公自动化系统》，覆盖客户线索收集、报价审批、销售出库、库存预警与 AI 周报。',
      tableSample: [
        ['系统层级', '核心组件', '职责边界'],
        ['采集层', 'Google Forms', '客户询价与售后工单收集'],
        ['账本层', 'Google Sheets', 'QUERY 实时利润与安全库存核算'],
        ['移动层', 'AppSheet', '仓库扫码出库与主管手机审批'],
        ['引擎层', 'Apps Script + AI', '定时发薪资条/周报摘要'],
      ],
      expectedOutcome: '实现零服务器运维成本、全员实时协同、移动端随时审批、每周自动生成经营简报的完整企业系统。',
    },
    guidedPractice: {
      prompt: '为什么在调用外部 AI 接口时，绝对不能把 API 密钥直接写死在前端网页或分享给全员的单元格注释里？',
      hint: '任何能查看表格或网页源码的人都能盗用明文密钥。',
      solution: '密钥属于高敏凭证，在 Web 平台中必须保存在服务端环境变量；在 Apps Script 中必须存入 `PropertiesService.getScriptProperties()` 而非明文代码或单元格。',
    },
    independentPractice: {
      prompt: '当 Google Forms 每次提交新回复并写入关联的 Google Sheets 时，Apps Script 可以挂载哪个触发器来实现秒级自动响应？',
      checkKeyword: 'onFormSubmit',
      answerExplanation: '配置可安装触发器 `onFormSubmit(e)`（在表单提交时触发），可以通过事件对象 `e.values` 直接拿到刚提交的数据。',
    },
    commonErrors: [
      { error: '把原始表单响应工作表直接用来手改或加计算列', cause: 'Google Forms 每次新提交会“插入新行”，可能导致手工行错位', fix: '保持 `Form Responses 1` 原封不动，新建另一张工作表用 `ARRAYFORMULA` 或 `QUERY` 引用它进行二次加工！' },
    ],
    extensionTips: [
      '完成全部 8 个阶段课程并通过「考试中心」综合测试后，即可解锁「Google 表格全能自动化架构师」荣誉证书！',
    ],
  },
];
