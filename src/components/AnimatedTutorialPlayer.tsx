import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

export interface AnimationFrame {
  stepNumber: number;
  title: string;
  menuHighlight: string;
  activeCell: string;
  formulaBar: string;
  caption: string;
  freezeRow1?: boolean;
  highlightCells?: Record<string, 'blue' | 'red' | 'green' | 'amber'>;
  grid: string[][];
}

const LESSON_ANIMATIONS: Record<string, AnimationFrame[]> = {
  'lesson-1-1': [
    {
      stepNumber: 1,
      title: '认识空白工作表与网格坐标',
      menuHighlight: 'Google Drive -> + 新建 -> Google 表格',
      activeCell: 'A1',
      formulaBar: '',
      caption: '列以英文字母 A, B, C, D 纵向排列，行以数字 1, 2, 3 横向排列。当前蓝色框选中的是第 A 列第 1 行（A1）。',
      highlightCells: { A1: 'blue' },
      grid: [
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
      ],
    },
    {
      stepNumber: 2,
      title: '在第 1 行输入表头名称',
      menuHighlight: '单击 A1 -> 按 Tab 键向右切换至 B1, C1, D1',
      activeCell: 'D1',
      formulaBar: '单价(元)',
      caption: '第 1 行专门用来写列名表头。输入后按 Tab 键可快速向右跳到下一列填写。',
      highlightCells: { A1: 'blue', B1: 'blue', C1: 'blue', D1: 'green' },
      grid: [
        ['采购日期', '物品名称', '数量', '单价(元)'],
        ['', '', '', ''],
        ['', '', '', ''],
      ],
    },
    {
      stepNumber: 3,
      title: '按“一行一条记录”录入纯数值',
      menuHighlight: '单击 A2 录入第 1 条采购记录',
      activeCell: 'D2',
      formulaBar: '128',
      caption: '单价格只填纯数字 128（不要加“元”字），这样后面才能直接参与乘法和 SUM 求和。',
      highlightCells: { D2: 'green' },
      grid: [
        ['采购日期', '物品名称', '数量', '单价(元)'],
        ['2026-12-01', 'A4打印纸(箱)', '5', '128'],
        ['2026-12-03', '黑色签字笔(盒)', '10', '24'],
      ],
    },
    {
      stepNumber: 4,
      title: '重命名底部工作表标签',
      menuHighlight: '双击底部「工作表1」-> 输入「12月采购」',
      activeCell: 'A1',
      formulaBar: '采购日期',
      caption: '底部工作表标签重命名为「12月采购」，规范的第一张云端表搭建完成！',
      highlightCells: { A1: 'blue' },
      grid: [
        ['采购日期', '物品名称', '数量', '单价(元)'],
        ['2026-12-01', 'A4打印纸(箱)', '5', '128'],
        ['2026-12-03', '黑色签字笔(盒)', '10', '24'],
      ],
    },
  ],
  'lesson-1-2': [
    {
      stepNumber: 1,
      title: '冻结第 1 行表头',
      menuHighlight: '查看(View) -> 冻结(Freeze) -> 1 行(1 row)',
      activeCell: 'A1',
      formulaBar: '渠道',
      freezeRow1: true,
      caption: '第 1 行下方出现加粗冻结分隔线，向下滚动再多行数据，表头依然固定在顶部！',
      highlightCells: { A1: 'blue', B1: 'blue', C1: 'blue' },
      grid: [
        ['渠道', '点击量', '花费(元)'],
        ['信息流', '1640', '4920'],
        ['搜索广告', '1800', '6400'],
      ],
    },
    {
      stepNumber: 2,
      title: '设置货币格式（底层仍为数字）',
      menuHighlight: '格式(Format) -> 数字(Number) -> 人民币',
      activeCell: 'C2',
      formulaBar: '4920',
      freezeRow1: true,
      caption: '观察公式栏仍显示纯数字 4920，单元格显示为 ¥4,920.00，兼顾美观与可计算性。',
      highlightCells: { C2: 'green', C3: 'green' },
      grid: [
        ['渠道', '点击量', '花费(元)'],
        ['信息流', '1640', '¥4,920.00'],
        ['搜索广告', '1800', '¥6,400.00'],
      ],
    },
    {
      stepNumber: 3,
      title: '开启筛选器并按花费降序',
      menuHighlight: '数据(Data) -> 创建筛选器 -> C1 漏斗 -> 降序 Z→A',
      activeCell: 'C1',
      formulaBar: '花费(元)',
      freezeRow1: true,
      caption: '整行数据联动重排：花费最高的「搜索广告 ¥6,400.00」自动排到了第 2 行首位！',
      highlightCells: { A2: 'blue', B2: 'blue', C2: 'amber' },
      grid: [
        ['渠道 ▼', '点击量 ▼', '花费(元) ▼'],
        ['搜索广告', '1800', '¥6,400.00'],
        ['信息流', '1640', '¥4,920.00'],
      ],
    },
  ],
  'lesson-1-3': [
    {
      stepNumber: 1,
      title: '打印设置：横向排版并调整为适合页面宽度',
      menuHighlight: '文件(File) -> 打印(Print) -> 横向 + 适合宽度',
      activeCell: 'A1',
      formulaBar: '打印缩放：适合页面宽度',
      caption: '列数较多时如果直接打印会把右侧列切到第 2 页。改为「横向 + 适合宽度」即可一页完整输出。',
      highlightCells: { A1: 'blue', B1: 'blue', C1: 'blue', D1: 'blue' },
      grid: [
        ['部门', '负责人', '预算(元)', '审批权限'],
        ['研发部', '林悦', '45000', '可编辑 (主管)'],
        ['市场部', '周宇', '32000', '可评论 (协同)'],
      ],
    },
    {
      stepNumber: 2,
      title: '协作分享：按角色分配查看/评论/编辑权限',
      menuHighlight: '右上角「共享(Share)」-> 链接权限改为「查看者」',
      activeCell: 'D2',
      formulaBar: '公开链接：仅查看 | 财务总监：编辑者',
      caption: '全员广播公告默认给「查看者」，跨部门核对给「评论者」，仅核心维护人给「编辑者」。',
      highlightCells: { D2: 'green', D3: 'amber' },
      grid: [
        ['部门', '负责人', '预算(元)', '协作权限状态'],
        ['研发部', '林悦', '45000', '编辑者 (核心负责人)'],
        ['全员群', '匿名访客', '45000', '仅查看 (只读防误改)'],
      ],
    },
    {
      stepNumber: 3,
      title: '保护关键公式列，防止同事误删公式',
      menuHighlight: '数据(Data) -> 保护工作表和范围 -> 仅允许本人编辑',
      activeCell: 'C2',
      formulaBar: '已锁定区域 C2:C100（仅所有者可改）',
      caption: '锁定包含工资或预算公式的列后，同事仍可在允许区域填报数字，但无法改动你的核心公式。',
      highlightCells: { C1: 'red', C2: 'red', C3: 'red' },
      grid: [
        ['部门', '负责人', '预算(已锁定)', '协作权限状态'],
        ['研发部', '林悦', '45000 🔒', '编辑者'],
        ['市场部', '周宇', '32000 🔒', '评论者'],
      ],
    },
  ],
  'lesson-2-1': [
    {
      stepNumber: 1,
      title: '选中状态列添加下拉验证',
      menuHighlight: '数据(Data) -> 数据验证 -> + 添加规则 -> 下拉菜单',
      activeCell: 'D2',
      formulaBar: '正常',
      caption: '把自由打字改为下拉选择（正常 / 紧缺），彻底杜绝拼写五花八门。',
      highlightCells: { D2: 'blue', D3: 'blue' },
      grid: [
        ['SKU', '品名', '当前库存', '状态(下拉)'],
        ['SKU-01', '无线键盘', '45', '正常 ▾'],
        ['SKU-02', '扩展坞', '6', '紧缺 ▾'],
      ],
    },
    {
      stepNumber: 2,
      title: '设置条件格式：库存 < 10 自动标红',
      menuHighlight: '格式(Format) -> 条件格式 -> 小于 10 -> 浅红填充',
      activeCell: 'C3',
      formulaBar: '6',
      caption: '无需人工肉眼排查，只要库存数字小于 10（如 C3=6），单元格自动标红预警！',
      highlightCells: { C3: 'red', D3: 'red' },
      grid: [
        ['SKU', '品名', '当前库存', '状态(下拉)'],
        ['SKU-01', '无线键盘', '45', '正常 ▾'],
        ['SKU-02', '扩展坞', '6 (预警)', '紧缺 ▾'],
      ],
    },
  ],
  'lesson-2-2': [
    {
      stepNumber: 1,
      title: '在 E2 输入加减法工资公式',
      menuHighlight: '单击 E2 -> 输入英文等号 = 开始公式',
      activeCell: 'E2',
      formulaBar: '=B2+C2-D2',
      caption: '输入 =B2+C2-D2 并回车，系统自动把基本工资 + 津贴 - 扣款算出来。',
      highlightCells: { B2: 'blue', C2: 'blue', D2: 'blue', E2: 'green' },
      grid: [
        ['姓名', '基本工资', '津贴', '扣款', '实发工资'],
        ['林悦', '8500', '800', '0', '9300'],
        ['周宇', '7200', '600', '300', ''],
      ],
    },
    {
      stepNumber: 2,
      title: '双击填充柄向下自动计算',
      menuHighlight: '双击 E2 右下角蓝色圆点填充柄',
      activeCell: 'E3',
      formulaBar: '=B3+C3-D3',
      caption: '相对引用自动把 E2 公式变成了 =B3+C3-D3，瞬间算出周宇实发 7500！',
      highlightCells: { E2: 'green', E3: 'green' },
      grid: [
        ['姓名', '基本工资', '津贴', '扣款', '实发工资'],
        ['林悦', '8500', '800', '0', '9300'],
        ['周宇', '7200', '600', '300', '7500'],
      ],
    },
  ],
  'lesson-3-1': [
    {
      stepNumber: 1,
      title: '使用 SUMIFS 多条件统计金额',
      menuHighlight: '在汇总表 B2 输入 SUMIFS(求和列, 条件列1, 条件1, 条件列2, 条件2)',
      activeCell: 'F2',
      formulaBar: '=SUMIFS(D2:D4, B2:B4, "研发部", C2:C4, "已报销")',
      caption: '第 1 个参数放求和列 D2:D4，随后成对指定部门="研发部" 且 状态="已报销"，精准求和得 1200。',
      highlightCells: { B2: 'blue', C2: 'blue', D2: 'green', F2: 'amber' },
      grid: [
        ['单号', '部门', '状态', '金额', '', '研发已报销合计'],
        ['EX-01', '研发部', '已报销', '1200', '', '1200'],
        ['EX-02', '研发部', '审批中', '850', '', ''],
        ['EX-03', '市场部', '已报销', '2400', '', ''],
      ],
    },
    {
      stepNumber: 2,
      title: '搭配 COUNTIFS 统计符合笔数',
      menuHighlight: '在汇总表统计满足条件的单据数量',
      activeCell: 'F3',
      formulaBar: '=COUNTIFS(B2:B4, "研发部", C2:C4, "已报销")',
      caption: 'COUNTIFS 自动数出同时符合两个条件的记录共有 1 笔。',
      highlightCells: { F3: 'green' },
      grid: [
        ['单号', '部门', '状态', '金额', '', '研发已报销统计'],
        ['EX-01', '研发部', '已报销', '1200', '', '总额: 1200'],
        ['EX-02', '研发部', '审批中', '850', '', '笔数: 1 笔'],
        ['EX-03', '市场部', '已报销', '2400', '', ''],
      ],
    },
  ],
  'lesson-3-2': [
    {
      stepNumber: 1,
      title: 'VLOOKUP vs XLOOKUP 跨表精准匹配',
      menuHighlight: '输入 XLOOKUP(查找工号, 花名册工号列, 花名册姓名列, "无此人")',
      activeCell: 'B2',
      formulaBar: '=XLOOKUP(A2, 花名册!A:A, 花名册!B:B, "无此员工")',
      caption: '根据 A2 工号 E1002，XLOOKUP 自动从花名册跨表抓取姓名“林悦”与部门“研发部”，且找不到时优雅提示。',
      highlightCells: { A2: 'blue', B2: 'green', C2: 'green' },
      grid: [
        ['工号', '姓名(XLOOKUP)', '部门(XLOOKUP)'],
        ['E1002', '林悦', '研发部'],
        ['E9999', '无此员工', '-'],
      ],
    },
  ],
  'lesson-4-1': [
    {
      stepNumber: 1,
      title: '一条 QUERY 公式自动分组聚合排行榜',
      menuHighlight: '在看板 A1 输入类 SQL 查询 QUERY(数据源, "SELECT ... GROUP BY ...", 1)',
      activeCell: 'A1',
      formulaBar: '=QUERY(明细!A1:E, "SELECT B, SUM(E), COUNT(A) WHERE C=\'已成交\' GROUP BY B ORDER BY SUM(E) DESC", 1)',
      caption: '只需写在左上角 A1 一格，Google Sheets 动态数组引擎自动向下向右溢出整张排行榜！',
      highlightCells: { A1: 'amber', A2: 'green', B2: 'green', C2: 'green', A3: 'green', B3: 'green', C3: 'green' },
      grid: [
        ['区域', 'SUM 成交总额', 'COUNT 订单数'],
        ['华南区', '486000', '142'],
        ['华北区', '392500', '118'],
      ],
    },
  ],
  'lesson-4-2': [
    {
      stepNumber: 1,
      title: '表头写入 ARRAYFORMULA + 防止空白行报错',
      menuHighlight: '在表头 D1 使用花括号数组字面量 {"总价"; ARRAYFORMULA(...)}',
      activeCell: 'D1',
      formulaBar: '={"总价"; ARRAYFORMULA(IF(A2:A="", "", B2:B*C2:C))}',
      caption: '把公式锁在表头 D1，未来无论新增多少行数据，D 列总价自动计算，空行自动保持留白！',
      highlightCells: { D1: 'amber', D2: 'green', D3: 'green' },
      grid: [
        ['商品', '单价', '数量', '总价(公式在D1)'],
        ['键盘', '200', '3', '600'],
        ['鼠标', '150', '4', '600'],
        ['', '', '', ''],
      ],
    },
  ],
  'lesson-5-1': [
    {
      stepNumber: 1,
      title: '先用 TRIM / SPLIT 清洗脏数据，再做透视表',
      menuHighlight: 'TRIM(CLEAN(A2)) 去除隐藏空格 -> 插入 -> 数据透视表',
      activeCell: 'B2',
      formulaBar: '=ARRAYFORMULA(TRIM(SPLIT(A2:A4, "-")))',
      caption: '一键去除多余空格并把“华东 - 上海”拆分为“华东”和“上海”两列标准维度。',
      highlightCells: { A2: 'red', B2: 'green', C2: 'green' },
      grid: [
        ['原始脏数据', '清洗后区域', '清洗后城市'],
        [' 华东 - 上海 ', '华东', '上海'],
        ['华南 - 深圳', '华南', '深圳'],
      ],
    },
  ],
  'lesson-6-1': [
    {
      stepNumber: 1,
      title: 'Apps Script 批量读取数组并自动写回警报状态',
      menuHighlight: '扩展程序 -> Apps Script -> 定时触发器每天 9:00 运行',
      activeCell: 'C2',
      formulaBar: 'sheet.getRange(2, 1, lastRow-1, 3).getValues()',
      caption: '脚本在云端自动扫描库存 < 10 的行，批量改写状态为「已提醒」并发送邮件给采购员。',
      highlightCells: { B2: 'red', C2: 'amber' },
      grid: [
        ['物品名称', '当前库存', '预警状态(脚本自动写回)'],
        ['热敏标签纸', '4', '已提醒 (MailApp已发信)'],
        ['A4打印纸', '35', '库存正常'],
      ],
    },
  ],
  'lesson-7-1': [
    {
      stepNumber: 1,
      title: 'AppSheet 识别 Key/Label/Ref 一键生成手机端应用',
      menuHighlight: '扩展程序 -> AppSheet -> 创建应用 -> 设置 Security Filter',
      activeCell: 'A2',
      formulaBar: 'Security Filter: [员工邮箱] = USEREMAIL()',
      caption: 'Google Sheets 充当后台数据库，AppSheet 自动生成手机表单与审批按钮，员工仅见个人记录。',
      highlightCells: { A2: 'blue', D2: 'green' },
      grid: [
        ['请假ID(Key)', '员工邮箱', '天数', '状态(AppSheet Action)'],
        ['LV-9a2f', 'li@company.com', '2', '已批准 (Bot自动发信)'],
      ],
    },
  ],
  'lesson-8-1': [
    {
      stepNumber: 1,
      title: '五位一体企业级全栈自动化数据流',
      menuHighlight: 'Forms 采集 -> Sheets 核算 -> Script 定时汇总 -> AppSheet 审批 -> AI 摘要',
      activeCell: 'D2',
      formulaBar: 'onFormSubmit(e) + QUERY() + Server AI Summary',
      caption: '前端采集、中台账本、自动化触发、移动审批与 AI 诊断各司其职，实现零服务器运维的企业级办公系统。',
      highlightCells: { A2: 'blue', B2: 'green', C2: 'amber', D2: 'green' },
      grid: [
        ['采集层(Forms)', '账本层(Sheets)', '移动层(AppSheet)', '智能引擎(Script+AI)'],
        ['员工提交工单', 'QUERY 实时对账', '主管手机点批准', '自动发信+经营周报'],
      ],
    },
  ],
};

const DEFAULT_ONBOARDING_FRAMES: AnimationFrame[] = LESSON_ANIMATIONS['lesson-1-1'];

interface AnimatedTutorialPlayerProps {
  lessonId?: string;
  title?: string;
}

export const AnimatedTutorialPlayer: React.FC<AnimatedTutorialPlayerProps> = ({
  lessonId = 'lesson-1-1',
  title = '交互式动画操作演示',
}) => {
  const frames = LESSON_ANIMATIONS[lessonId] ?? DEFAULT_ONBOARDING_FRAMES;
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setFrameIdx(0);
    setPlaying(false);
  }, [lessonId]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => {
        if (prev + 1 >= frames.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing, frames.length]);

  const safeIdx = Math.min(frameIdx, frames.length - 1);
  const current = frames[safeIdx];

  const getCellHighlightClass = (coord: string) => {
    const tone = current.highlightCells?.[coord];
    if (tone === 'blue') return 'bg-blue-50 ring-2 ring-inset ring-blue-500 text-blue-900 font-semibold';
    if (tone === 'green') return 'bg-emerald-50 ring-2 ring-inset ring-emerald-500 text-emerald-900 font-semibold';
    if (tone === 'red') return 'bg-rose-50 ring-2 ring-inset ring-rose-500 text-rose-800 font-semibold';
    if (tone === 'amber') return 'bg-amber-50 ring-2 ring-inset ring-amber-500 text-amber-900 font-semibold';
    return 'bg-white text-slate-800';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Player Header & Controls */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-blue-600 tabular-nums">
            {title} · 第 {safeIdx + 1} / {frames.length} 步
          </div>
          <div className="text-sm font-bold text-slate-900">{current.title}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIdx((i) => Math.max(0, i - 1));
            }}
            disabled={safeIdx === 0}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="上一步动画"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (!playing && safeIdx === frames.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
            className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? '暂停演示' : '播放动画演示'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIdx((i) => Math.min(frames.length - 1, i + 1));
            }}
            disabled={safeIdx === frames.length - 1}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="下一步动画"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            aria-label="重播动画"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Simulated Google Sheets UI Stage */}
      <div className="p-5 space-y-4">
        <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
          {/* Simulated Menu Highlight Bar */}
          <div className="px-3.5 py-2 bg-slate-900 text-slate-100 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium text-blue-300">操作路径：{current.menuHighlight}</span>
            <span className="font-mono text-slate-400">Google Sheets 动画舞台</span>
          </div>

          {/* Formula Bar */}
          <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-3 text-xs">
            <span className="px-2 py-0.5 rounded bg-white border border-slate-300 font-mono font-bold text-slate-800">
              {current.activeCell}
            </span>
            <span className="font-mono text-slate-400 font-semibold">fx</span>
            <motion.span
              key={`${lessonId}-${safeIdx}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-blue-700 truncate"
            >
              {current.formulaBar || '（空单元格）'}
            </motion.span>
          </div>

          {/* Animated Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lessonId}-grid-${safeIdx}`}
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.5 }}
              transition={{ duration: 0.22 }}
              className="overflow-x-auto"
            >
              <table className="w-full border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="bg-slate-100 text-slate-600">
                    <th className="border border-slate-200 w-10 py-1.5 text-center"></th>
                    {(current.grid[0] ?? []).map((_, cIdx) => (
                      <th key={cIdx} className="border border-slate-200 py-1.5 px-3 text-center font-semibold">
                        {String.fromCharCode(65 + cIdx)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {current.grid.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={
                        current.freezeRow1 && rIdx === 0
                          ? 'border-b-4 border-b-slate-500'
                          : ''
                      }
                    >
                      <td className="border border-slate-200 bg-slate-100 text-center font-semibold text-slate-500">
                        {rIdx + 1}
                      </td>
                      {row.map((val, cIdx) => {
                        const coord = `${String.fromCharCode(65 + cIdx)}${rIdx + 1}`;
                        return (
                          <td
                            key={coord}
                            className={`border border-slate-200 px-3 py-2 transition-colors ${
                              rIdx === 0 ? 'font-semibold' : ''
                            } ${getCellHighlightClass(coord)}`}
                          >
                            {val || <span className="text-slate-300">·</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Step Progress Dots + Explanation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-50/60 border border-blue-100 rounded-xl p-3.5">
          <p className="text-sm text-slate-800 leading-relaxed">{current.caption}</p>
          <div className="flex items-center gap-1.5 shrink-0">
            {frames.map((f, idx) => (
              <button
                key={f.stepNumber}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setFrameIdx(idx);
                }}
                className={`px-2 py-1 rounded text-[11px] font-medium tabular-nums ${
                  idx === safeIdx ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
