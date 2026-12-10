import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Eraser, Plus, RotateCcw, Sparkles, Table2 } from 'lucide-react';
import { colIndexToLetter, evaluateSheetGrid } from '../utils/sheetEvaluator';

interface SheetPreset {
  id: string;
  name: string;
  description: string;
  grid: string[][];
}

const PRESETS: SheetPreset[] = [
  {
    id: 'salary',
    name: '工资与提成表',
    description: '演示加减运算、SUM 合计与 IF 绩效达标判定',
    grid: [
      ['员工', '基本工资', '绩效', '扣款', '实发工资', '等级判定'],
      ['林悦', '8500', '1600', '0', '=B2+C2-D2', '=IF(E2>=10000,"卓越","达标")'],
      ['周宇', '7200', '900', '300', '=B3+C3-D3', '=IF(E3>=10000,"卓越","达标")'],
      ['陈晓', '9500', '2200', '100', '=B4+C4-D4', '=IF(E4>=10000,"卓越","达标")'],
      ['总计', '=SUM(B2:B4)', '=SUM(C2:C4)', '=SUM(D2:D4)', '=SUM(E2:E4)', '=COUNTIF(F2:F4,"卓越")'],
      ['', '', '', '', '', ''],
      ['', '', '', '', '', ''],
    ],
  },
  {
    id: 'inventory',
    name: '安全库存预警表',
    description: '演示 XLOOKUP / IF 低库存预警与 SUMIF 统计',
    grid: [
      ['SKU', '品名', '安全线', '当前库存', '补货判定', '单价'],
      ['A01', '无线键盘', '15', '28', '=IF(D2<C2,"需补货","充足")', '199'],
      ['A02', '扩展坞', '15', '6', '=IF(D3<C3,"需补货","充足")', '129'],
      ['A03', '人体工学鼠标', '10', '9', '=IF(D4<C4,"需补货","充足")', '259'],
      ['缺货种类数', '=COUNTIF(E2:E4,"需补货")', '平均单价', '=AVERAGE(F2:F4)', '查询A02单价', '=XLOOKUP("A02",A2:A4,F2:F4,0)'],
      ['', '', '', '', '', ''],
      ['', '', '', '', '', ''],
    ],
  },
  {
    id: 'blank',
    name: '零基础空白演练表',
    description: '自由输入数字与公式（如 =SUM(A1:A3) 或 =IF(B1>10,"高","低")）',
    grid: [
      ['项目', '数值', '备注', '', '', ''],
      ['办公用品', '120', '', '', '', ''],
      ['差旅交通', '380', '', '', '', ''],
      ['合计', '=SUM(B2:B3)', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['', '', '', '', '', ''],
    ],
  },
];

interface SheetBuilderViewProps {
  section: 'sheet-builder' | 'analytics';
  externalGridSeed?: { title: string; grid: string[][] } | null;
  onClearExternalSeed?: () => void;
  onRecordLabActivity: (title: string, detail: string) => void;
}

const RAW_SALES_DATA = [
  { id: 'ORD-01', dept: ' 华东销售部 ', month: '10月', channel: '线上直客', amount: 42000, qty: 14 },
  { id: 'ORD-02', dept: '华南销售部', month: '10月', channel: '渠道代理', amount: 31500, qty: 11 },
  { id: 'ORD-03', dept: '华东销售部', month: '11月', channel: '线上直客', amount: 56000, qty: 18 },
  { id: 'ORD-04', dept: '华北销售部 ', month: '11月', channel: '政企大客户', amount: 64000, qty: 9 },
  { id: 'ORD-05', dept: '华南销售部', month: '12月', channel: '线上直客', amount: 49800, qty: 16 },
  { id: 'ORD-06', dept: '华东销售部', month: '12月', channel: '政企大客户', amount: 78500, qty: 12 },
  { id: 'ORD-07', dept: '华北销售部', month: '12月', channel: '渠道代理', amount: 38200, qty: 13 },
];

export const SheetBuilderView: React.FC<SheetBuilderViewProps> = ({
  section,
  externalGridSeed,
  onClearExternalSeed,
  onRecordLabActivity,
}) => {
  const [activePresetId, setActivePresetId] = useState<string>('salary');
  const [grid, setGrid] = useState<string[][]>(() => PRESETS[0].grid.map((r) => [...r]));
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number }>({ r: 1, c: 4 });
  const [templateBanner, setTemplateBanner] = useState<string | null>(null);

  // Analytics state
  const [cleanedTrim, setCleanedTrim] = useState(false);
  const [pivotDim, setPivotDim] = useState<'dept' | 'month' | 'channel'>('dept');
  const [pivotMetric, setPivotMetric] = useState<'sum' | 'avg' | 'count'>('sum');
  const [monthFilter, setMonthFilter] = useState<'全部' | '10月' | '11月' | '12月'>('全部');

  useEffect(() => {
    if (externalGridSeed && section === 'sheet-builder') {
      const normalized = externalGridSeed.grid.map((row) => {
        const padded = [...row];
        while (padded.length < 6) padded.push('');
        return padded;
      });
      while (normalized.length < 7) normalized.push(['', '', '', '', '', '']);
      setGrid(normalized);
      setTemplateBanner(`已载入模板：${externalGridSeed.title}`);
      setSelectedCell({ r: 1, c: Math.min(4, normalized[0].length - 1) });
      onClearExternalSeed?.();
    }
  }, [externalGridSeed, section, onClearExternalSeed]);

  const evaluatedGrid = useMemo(() => evaluateSheetGrid(grid), [grid]);

  const handleLoadPreset = (preset: SheetPreset) => {
    setActivePresetId(preset.id);
    setGrid(preset.grid.map((r) => [...r]));
    setTemplateBanner(null);
    setSelectedCell({ r: 1, c: 1 });
  };

  const handleCellChange = (r: number, c: number, value: string) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = value;
      return next;
    });
  };

  const handleAddRow = () => {
    setGrid((prev) => [...prev, Array(prev[0]?.length ?? 6).fill('')]);
  };

  const insertFormulaSnippet = (snippet: string) => {
    handleCellChange(selectedCell.r, selectedCell.c, snippet);
    onRecordLabActivity('表格沙盒公式练习', `在 ${colIndexToLetter(selectedCell.c)}${selectedCell.r + 1} 写入 ${snippet}`);
  };

  // Analytics computed rows
  const processedRows = useMemo(() => {
    return RAW_SALES_DATA.filter((r) => monthFilter === '全部' || r.month === monthFilter).map((r) => ({
      ...r,
      dept: cleanedTrim ? r.dept.trim() : r.dept,
    }));
  }, [cleanedTrim, monthFilter]);

  const pivotRows = useMemo(() => {
    const groups = new Map<string, { sum: number; count: number; qty: number }>();
    for (const row of processedRows) {
      const key = row[pivotDim];
      const existing = groups.get(key) ?? { sum: 0, count: 0, qty: 0 };
      existing.sum += row.amount;
      existing.count += 1;
      existing.qty += row.qty;
      groups.set(key, existing);
    }
    return Array.from(groups.entries()).map(([label, stats]) => {
      const value =
        pivotMetric === 'sum'
          ? stats.sum
          : pivotMetric === 'avg'
          ? Math.round(stats.sum / stats.count)
          : stats.count;
      return { label, value, count: stats.count, sum: stats.sum, qty: stats.qty };
    });
  }, [processedRows, pivotDim, pivotMetric]);

  const maxPivotVal = useMemo(
    () => Math.max(1, ...pivotRows.map((p) => p.value)),
    [pivotRows],
  );

  if (section === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="text-xs font-medium text-blue-600">第五阶段实战实验室 · Pivot Table & BI</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">数据分析工作台：清洗、透视与动态看板</h1>
          <p className="text-sm text-slate-600 mt-1.5">
            亲自体验“脏数据空格导致分类分裂”的问题，点击一键 `TRIM()` 清洗后观察数据透视表与柱状图如何实时聚合变化。
          </p>
        </div>

        {/* Step 1: Data Cleaning & Slicer */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">1. 原始业务明细与 TRIM 清洗对比</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                注意：未清洗前，“华东销售部”带有前后隐藏空格，会导致下方透视表拆分成两行！
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCleanedTrim((v) => !v);
                  onRecordLabActivity('数据分析实验室', '切换 TRIM 脏数据清洗演示');
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  cleanedTrim
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{cleanedTrim ? '已启用 =TRIM() 清洗空格' : '一键应用 =TRIM() 清洗数据'}</span>
              </button>

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                {(['全部', '10月', '11月', '12月'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonthFilter(m)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                      monthFilter === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-50 text-left text-xs text-slate-500 border-b border-slate-200">
                  <th className="py-2 px-3">订单号</th>
                  <th className="py-2 px-3">部门（含空格检测）</th>
                  <th className="py-2 px-3">月份</th>
                  <th className="py-2 px-3">渠道</th>
                  <th className="py-2 px-3 text-right">订单数</th>
                  <th className="py-2 px-3 text-right">金额 (元)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {processedRows.map((row) => {
                  const hasDirtySpace = row.dept !== row.dept.trim();
                  return (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono text-xs text-slate-700">{row.id}</td>
                      <td className="py-2.5 px-3">
                        <span className={hasDirtySpace ? 'bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-mono text-xs' : 'text-slate-900'}>
                          {hasDirtySpace ? `"${row.dept}" (含空格)` : row.dept}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{row.month}</td>
                      <td className="py-2.5 px-3 text-slate-600">{row.channel}</td>
                      <td className="py-2.5 px-3 text-right">{row.qty}</td>
                      <td className="py-2.5 px-3 text-right font-semibold">¥{row.amount.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Step 2: Pivot Table + SVG Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">2. 数据透视表模拟器</h2>
              <div className="flex gap-2">
                <select
                  value={pivotDim}
                  onChange={(e) => setPivotDim(e.target.value as 'dept' | 'month' | 'channel')}
                  className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white"
                  aria-label="选择透视行维度"
                >
                  <option value="dept">行维度：部门</option>
                  <option value="month">行维度：月份</option>
                  <option value="channel">行维度：渠道</option>
                </select>
                <select
                  value={pivotMetric}
                  onChange={(e) => setPivotMetric(e.target.value as 'sum' | 'avg' | 'count')}
                  className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white"
                  aria-label="选择聚合指标"
                >
                  <option value="sum">值：金额合计 SUM</option>
                  <option value="avg">值：单笔均值 AVERAGE</option>
                  <option value="count">值：订单笔数 COUNT</option>
                </select>
              </div>
            </div>

            <table className="w-full text-sm border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-50 text-left text-xs text-slate-500 border-b border-slate-200">
                  <th className="py-2.5 px-3">分组标签</th>
                  <th className="py-2.5 px-3 text-right">订单笔数</th>
                  <th className="py-2.5 px-3 text-right">
                    {pivotMetric === 'sum' ? '金额合计' : pivotMetric === 'avg' ? '平均单额' : '记录数'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pivotRows.map((p) => (
                  <tr key={p.label}>
                    <td className="py-2.5 px-3 font-medium text-slate-900">{p.label}</td>
                    <td className="py-2.5 px-3 text-right text-slate-600">{p.count}</td>
                    <td className="py-2.5 px-3 text-right font-semibold text-blue-600">
                      {pivotMetric === 'count' ? p.value : `¥${p.value.toLocaleString()}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
              等价 QUERY 公式：=QUERY(A1:F, &quot;SELECT {pivotDim === 'dept' ? 'B' : pivotDim === 'month' ? 'C' : 'D'}, {pivotMetric === 'sum' ? 'SUM(F)' : pivotMetric === 'avg' ? 'AVG(F)' : 'COUNT(A)'} GROUP BY {pivotDim === 'dept' ? 'B' : pivotDim === 'month' ? 'C' : 'D'}&quot;, 1)
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                <span>3. 实时联动分析图表</span>
              </h2>
              <span className="text-xs text-slate-500">共 {pivotRows.length} 个分组</span>
            </div>

            <div className="space-y-3 pt-2">
              {pivotRows.map((item) => {
                const widthPct = Math.max(6, Math.round((item.value / maxPivotVal) * 100));
                return (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{item.label}</span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {pivotMetric === 'count' ? `${item.value} 笔` : `¥${item.value.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full transition-all duration-300"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Sheet Builder Interactive Grid
  const currentCellRef = `${colIndexToLetter(selectedCell.c)}${selectedCell.r + 1}`;
  const currentRawValue = grid[selectedCell.r]?.[selectedCell.c] ?? '';
  const currentEvalValue = evaluatedGrid[selectedCell.r]?.[selectedCell.c] ?? '';

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-blue-600">实时电子表格制作与公式实验室</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Google 表格交互沙盒</h1>
          <p className="text-sm text-slate-600 mt-1">
            支持直接编辑任意单元格、输入以 <code className="font-mono text-blue-600">=</code> 开头的真实公式（SUM、AVERAGE、COUNT、COUNTA、IF、SUMIF、COUNTIF、VLOOKUP、XLOOKUP、IFERROR），实时查看结果。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleLoadPreset(p)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                activePresetId === p.id && !templateBanner
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {templateBanner && (
        <div className="px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-800 flex items-center justify-between">
          <span>{templateBanner} — 你可以直接点击单元格修改数字或观察公式计算结果。</span>
          <button
            type="button"
            onClick={() => handleLoadPreset(PRESETS[0])}
            className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
          >
            恢复默认示例
          </button>
        </div>
      )}

      {/* Formula Bar & Quick Tools */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-3">
          <div className="px-3 py-1.5 rounded-md bg-white border border-slate-300 font-mono text-xs font-bold text-slate-800 min-w-[56px] text-center tabular-nums">
            {currentCellRef}
          </div>
          <div className="text-xs font-mono font-semibold text-slate-400">fx</div>
          <input
            type="text"
            value={currentRawValue}
            onChange={(e) => handleCellChange(selectedCell.r, selectedCell.c, e.target.value)}
            placeholder="输入数值、文字或 =SUM(...) 公式"
            className="flex-1 min-w-[220px] px-3 py-1.5 bg-white border border-slate-300 rounded-md font-mono text-sm focus:outline-none focus:border-blue-600"
          />
          <div className="text-xs text-slate-500 tabular-nums">
            计算结果：<span className="font-semibold text-slate-900">{currentEvalValue || '空'}</span>
          </div>
        </div>

        {/* Spreadsheet Grid */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm tabular-nums">
            <thead>
              <tr className="bg-slate-100 text-slate-600">
                <th className="border border-slate-200 w-12 py-2 text-center text-xs font-semibold"></th>
                {(grid[0] ?? []).map((_, cIdx) => (
                  <th
                    key={cIdx}
                    className={`border border-slate-200 py-2 px-3 text-center text-xs font-semibold min-w-[120px] ${
                      selectedCell.c === cIdx ? 'bg-blue-100 text-blue-800' : ''
                    }`}
                  >
                    {colIndexToLetter(cIdx)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.map((row, rIdx) => (
                <tr key={rIdx}>
                  <td
                    className={`border border-slate-200 bg-slate-100 text-center text-xs font-semibold text-slate-600 ${
                      selectedCell.r === rIdx ? 'bg-blue-100 text-blue-800' : ''
                    }`}
                  >
                    {rIdx + 1}
                  </td>
                  {row.map((rawCell, cIdx) => {
                    const isSelected = selectedCell.r === rIdx && selectedCell.c === cIdx;
                    const displayVal = evaluatedGrid[rIdx]?.[cIdx] ?? '';
                    const isFormula = rawCell.trim().startsWith('=');
                    const isError = displayVal.startsWith('#');
                    return (
                      <td
                        key={cIdx}
                        onClick={() => setSelectedCell({ r: rIdx, c: cIdx })}
                        className={`border p-0 relative cursor-cell ${
                          isSelected
                            ? 'border-2 border-blue-600 bg-blue-50/30 z-10'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="text"
                          value={isSelected ? rawCell : displayVal}
                          onFocus={() => setSelectedCell({ r: rIdx, c: cIdx })}
                          onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                          className={`w-full px-2.5 py-2 bg-transparent text-sm focus:outline-none ${
                            rIdx === 0 ? 'font-semibold text-slate-900 bg-slate-50/60' : ''
                          } ${isError ? 'text-rose-600 font-semibold' : isFormula && !isSelected ? 'text-blue-700 font-medium' : 'text-slate-800'}`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Toolbar */}
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">一键向当前格插入常用公式：</span>
            {['=SUM(B2:B4)', '=AVERAGE(B2:B4)', '=IF(E2>=10000,"卓越","达标")', '=COUNTIF(E2:E4,"需补货")'].map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => insertFormulaSnippet(f)}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono text-slate-700 hover:border-blue-500 hover:text-blue-600 whitespace-nowrap"
                >
                  {f}
                </button>
              ),
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddRow}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>加一行</span>
            </button>
            <button
              type="button"
              onClick={() => handleCellChange(selectedCell.r, selectedCell.c, '')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>清空当前格</span>
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset(PRESETS.find((p) => p.id === activePresetId) ?? PRESETS[0])}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置表格</span>
            </button>
          </div>
        </div>
      </div>

      {/* Teaching Tips */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3">
        <Table2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm text-slate-600 space-y-1">
          <div className="font-semibold text-slate-900">操作提示</div>
          <p>
            单击任意单元格可直接输入数字或公式；蓝色字体表示该格包含动态公式结果，点击选中后上方 <code className="font-mono">fx</code> 公式栏会显示其底层公式源码。尝试把“林悦”的绩效改成 <code className="font-mono">2500</code>，观察实发工资和总计如何联动变化！
          </p>
        </div>
      </div>
    </div>
  );
};
