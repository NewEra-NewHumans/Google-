import { CapstoneProject, TemplateResource } from '../types/academy';

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  {
    id: 'proj-01',
    title: '1. 员工考勤管理系统',
    stageRange: '第二至六阶段',
    difficulty: '初级',
    summary: '实现每日打卡登记、迟到早退自动判定、月度出勤天数汇总及全勤奖自动核算。',
    requirements: ['员工姓名与部门下拉验证，禁止非法输入', '自动识别迟到（>09:05）与早退（<18:00）', '条件格式自动标红异常打卡记录', '按月汇总每位员工出勤天数与迟到次数'],
    sheetsSchema: [
      { sheetName: '花名册', columns: ['员工ID', '姓名', '部门', '邮箱', '入职日期'] },
      { sheetName: '打卡流水', columns: ['记录ID', '日期', '员工ID', '上班时间', '下班时间', '考勤状态'] },
      { sheetName: '月度汇总', columns: ['员工ID', '姓名', '应出勤', '实出勤', '迟到次数', '全勤奖'] },
    ],
    keyFormulas: [
      { label: '自动判定考勤状态', formula: '=IF(D2="","缺卡",IF(D2>TIME(9,5,0),"迟到","正常"))' },
      { label: '月度出勤计数', formula: '=COUNTIFS(打卡流水!$C:$C, A2, 打卡流水!$F:$F, "<>缺卡")' },
      { label: '全勤奖自动判定', formula: '=IF(AND(D2>=22, E2=0), 500, 0)' },
    ],
    appsScriptSnippet: `function remindLateEmployees() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('打卡流水');
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][5] === '迟到') {
      Logger.log('提醒员工: ' + rows[i][2] + ' 于 ' + rows[i][1] + ' 迟到');
    }
  }
}`,
    appSheetConfig: {
      views: ['今日打卡(Form)', '我的考勤记录(Table)', '月度异常汇总(Deck)'],
      actions: ['一键上班打卡(NOW())', '一键下班打卡'],
      bots: ['缺卡自动邮件提醒 Bot'],
    },
    testSteps: ['录入一条 09:12 打卡记录，检查 F 列是否自动变为“迟到”并标红', '确认月度汇总表迟到次数同步 +1 且全勤奖归零'],
    acceptanceCriteria: ['零手工计算公式错误', '新增员工打卡行时状态公式通过 ARRAYFORMULA 自动生效'],
  },
  {
    id: 'proj-02',
    title: '2. 工资管理系统',
    stageRange: '第三至六阶段',
    difficulty: '中级',
    summary: '打通花名册底薪、考勤扣款与销售提成，自动计算应发、五险一金、个税及实发工资，并支持一键发送加密工资条。',
    requirements: ['自动引用员工底薪与考勤扣款', '支持阶梯提成比例计算', '实发金额与部门人力成本 QUERY 汇总', 'Apps Script 一键群发个人专属工资条邮件'],
    sheetsSchema: [
      { sheetName: '薪资档案', columns: ['工号', '姓名', '部门', '基本工资', '岗位津贴', '邮箱'] },
      { sheetName: '月度工资单', columns: ['工号', '姓名', '底薪+津贴', '绩效提成', '考勤扣款', '社保代扣', '实发工资', '发送状态'] },
    ],
    keyFormulas: [
      { label: 'XLOOKUP 带出底薪', formula: '=XLOOKUP(A2, 薪资档案!A:A, 薪资档案!D:D, 0)' },
      { label: '实发工资公式', formula: '=C2+D2-E2-F2' },
      { label: '部门人力成本透视', formula: '=QUERY(月度工资单!A1:G, "SELECT B, SUM(G) GROUP BY B", 1)' },
    ],
    appsScriptSnippet: `function sendPayslips() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('月度工资单');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][7] !== '已发送') {
      Logger.log('发送工资条至工号: ' + data[i][0] + ' 实发: ' + data[i][6]);
      sheet.getRange(i + 1, 8).setValue('已发送');
    }
  }
}`,
    appSheetConfig: {
      views: ['我的工资单(Detail)', '部门薪酬总览(Chart)'],
      actions: ['员工确认已阅'],
      bots: ['发薪日状态变更推送'],
    },
    testSteps: ['修改某员工考勤扣款 300 元，核对实发工资是否精确减少 300', '测试脚本仅向状态非“已发送”行推送并回写状态'],
    acceptanceCriteria: ['员工通过 Security Filter 仅能查看个人工资条', '财务总计与明细行之和误差为 0'],
  },
  {
    id: 'proj-03',
    title: '3. 库存管理系统',
    stageRange: '第二至七阶段',
    difficulty: '中级',
    summary: '建立商品 SKU 主档、出入库流水账与实时结存看板，支持安全库存红线告警与手机扫码盘点。',
    requirements: ['入库、出库通过明细流水累计，禁止直接手改库存数字', '实时计算当前结存 = 期初 + 累计入库 - 累计出库', '低于安全库存自动高亮预警并触发采购提醒'],
    sheetsSchema: [
      { sheetName: '商品档案', columns: ['SKU', '品名', '规格', '安全库存', '期初库存', '当前结存', '预警状态'] },
      { sheetName: '出入库流水', columns: ['流水号', '日期', 'SKU', '类型(入库/出库)', '数量', '经手人'] },
    ],
    keyFormulas: [
      { label: '实时结存核算', formula: '=E2 + SUMIFS(出入库流水!E:E, 出入库流水!C:C, A2, 出入库流水!D:D, "入库") - SUMIFS(出入库流水!E:E, 出入库流水!C:C, A2, 出入库流水!D:D, "出库")' },
      { label: '安全库存判定', formula: '=IF(F2<D2, "紧缺需补货", "库存充足")' },
    ],
    appsScriptSnippet: `function checkLowInventory() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('商品档案');
  const rows = sheet.getDataRange().getValues();
  const alerts = rows.slice(1).filter(r => r[5] < r[3]);
  Logger.log('当前低库存 SKU 数量: ' + alerts.length);
}`,
    appSheetConfig: {
      views: ['库存总览(Deck)', '扫码出入库(Form)', '低库存预警(Slice Table)'],
      actions: ['快速入库 +10', '扫码出库'],
      bots: ['低库存触发采购通知邮件'],
    },
    testSteps: ['新增一条出库数量 20 的流水，检查当前结存是否即时扣减', '当结存跌破安全库存时检查预警状态与 Slice 视图'],
    acceptanceCriteria: ['流水账可追溯每一笔变动', '支持手机 AppSheet 扫码定位 SKU'],
  },
  {
    id: 'proj-04',
    title: '4. 销售管理系统',
    stageRange: '第三至六阶段',
    difficulty: '中级',
    summary: '跟踪销售线索、报价成单、业务员排行榜与月度业绩目标达成率。',
    requirements: ['按销售员、产品线、月份多维统计成单金额', '实时生成销售排行榜 Top 5', '自动计算各部门季度 KPI 达成率'],
    sheetsSchema: [
      { sheetName: '销售明细', columns: ['单号', '成交日期', '销售员', '区域', '产品线', '成交金额', '回款状态'] },
      { sheetName: '业绩看板', columns: ['销售员', '季度目标', '已成单额', '达成率', '排名'] },
    ],
    keyFormulas: [
      { label: '业绩达成率', formula: '=IFERROR(SUMIFS(销售明细!F:F, 销售明细!C:C, A2)/B2, 0)' },
      { label: 'Top5 动态榜', formula: '=QUERY(销售明细!A1:G, "SELECT C, SUM(F) WHERE G=\'已回款\' GROUP BY C ORDER BY SUM(F) DESC LIMIT 5", 1)' },
    ],
    appsScriptSnippet: `function generateWeeklySalesDigest() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const rows = ss.getSheetByName('销售明细').getDataRange().getValues();
  let sum = 0;
  for (let i = 1; i < rows.length; i++) sum += Number(rows[i][5] || 0);
  Logger.log('本周累计销售额: ' + sum);
}`,
    appSheetConfig: {
      views: ['跟进中商机(Board)', '销售榜单(Chart)'],
      actions: ['一键标记已回款'],
      bots: ['大单成交播报(>50000)'],
    },
    testSteps: ['录入一笔 60000 元“已回款”订单，验证排行榜即时跃升', '测试达成率列在目标为 0 时不报 #DIV/0!'],
    acceptanceCriteria: ['看板全自动随明细表刷新', '支持按区域切片筛选'],
  },
  {
    id: 'proj-05',
    title: '5. 订单管理系统',
    stageRange: '第三至七阶段',
    difficulty: '高级',
    summary: '管理客户下单、多明细子项、发货物流单号绑定与订单状态全生命周期追踪。',
    requirements: ['支持一笔订单对应多件商品（主子表关系）', '自动匹配商品单价并计算订单总金额', '发货状态流转：待支付 -> 待发货 -> 已发货 -> 已签收'],
    sheetsSchema: [
      { sheetName: '订单主表', columns: ['订单ID', '下单时间', '客户ID', '订单总额', '订单状态', '物流单号'] },
      { sheetName: '订单明细', columns: ['明细ID', '订单ID(Ref)', 'SKU', '数量', '单价', '小计'] },
    ],
    keyFormulas: [
      { label: '主表自动汇总子表金额', formula: '=SUMIF(订单明细!B:B, A2, 订单明细!F:F)' },
      { label: '待发货提醒清单', formula: '=FILTER(订单主表!A2:F, 订单主表!E2:E="待发货")' },
    ],
    appsScriptSnippet: `function archiveCompletedOrders() {
  Logger.log('检查超过 90 天的已签收订单并执行归档备份');
}`,
    appSheetConfig: {
      views: ['待发货列表(Table)', '订单详情含明细(Detail + Inline Ref)'],
      actions: ['录入物流单号并改为已发货'],
      bots: ['状态变为已发货时通知客户'],
    },
    testSteps: ['在订单明细增加 2 条同一订单ID记录，验证主表订单总额自动累加'],
    acceptanceCriteria: ['主子表通过 Ref 严格关联', '杜绝孤儿明细记录'],
  },
  {
    id: 'proj-06',
    title: '6. 客户管理系统 (CRM)',
    stageRange: '第四至七阶段',
    difficulty: '高级',
    summary: '管理客户档案、跟进记录、公海池超期回收提醒与客户生命周期价值分级。',
    requirements: ['客户分级 A/B/C 自动标签', '记录每次拜访/电话跟进日志', '超过 14 天未跟进客户自动高亮提醒'],
    sheetsSchema: [
      { sheetName: '客户库', columns: ['客户ID', '公司名称', '负责人', '客户等级', '最近跟进日', '距今天数'] },
      { sheetName: '跟进日志', columns: ['日志ID', '客户ID(Ref)', '跟进日期', '沟通纪要', '下次计划日'] },
    ],
    keyFormulas: [
      { label: '获取最近跟进日', formula: '=MAXIFS(跟进日志!C:C, 跟进日志!B:B, A2)' },
      { label: '超期未跟进标记', formula: '=IF(TODAY()-E2>14, "超期预警", "跟进正常")' },
    ],
    appsScriptSnippet: `function alertStaleLeads() {
  Logger.log('扫描超14天未跟进客户并发送督办通知给对应销售');
}`,
    appSheetConfig: {
      views: ['我的客户(Deck)', '今日待跟进(Slice)'],
      actions: ['新增跟进记录', '一键拨打电话'],
      bots: ['新分配客户即时推送'],
    },
    testSteps: ['新增一条今日跟进日志，核对客户库最近跟进日自动刷新为今天'],
    acceptanceCriteria: ['跟进记录不可覆盖历史，支持完整时间线溯源'],
  },
  {
    id: 'proj-07',
    title: '7. 财务管理系统',
    stageRange: '第四至八阶段',
    difficulty: '高级',
    summary: '搭建企业现金流水账、应收应付台账、月度利润表及 SCAN 账户累计余额实时监控。',
    requirements: ['严格区分收入与支出科目', '自动计算逐笔账户结余', '按月按科目生成动态损益矩阵'],
    sheetsSchema: [
      { sheetName: '现金流水', columns: ['凭证号', '日期', '类型(收入/支出)', '科目', '金额', '累计结余'] },
      { sheetName: '月度损益', columns: ['科目', '10月', '11月', '12月', '季度合计'] },
    ],
    keyFormulas: [
      { label: '逐行累计结余', formula: '=SCAN(0, ARRAYFORMULA(IF(C2:C20="收入", E2:E20, -E2:E20)), LAMBDA(a,b,a+b))' },
      { label: '损益透视查询', formula: '=QUERY(现金流水!A1:E, "SELECT D, SUM(E) GROUP BY D PIVOT C", 1)' },
    ],
    appsScriptSnippet: `function monthlyFinancialClose() {
  Logger.log('每月 1 日自动锁定上月流水工作表权限防止篡改');
}`,
    appSheetConfig: {
      views: ['记一笔(Form)', '现金流趋势(Chart)'],
      actions: ['上传发票照片'],
      bots: ['单笔大额支出(>2万)通知财务总监'],
    },
    testSteps: ['录入一笔支出 3500 元，核对累计结余精确减少 3500'],
    acceptanceCriteria: ['流水与报表勾稽一致', '支持保护历史月份数据不被误改'],
  },
  {
    id: 'proj-08',
    title: '8. 采购管理系统',
    stageRange: '第四至七阶段',
    difficulty: '高级',
    summary: '实现采购申请、供应商比价、采购入库与应付账款对账全流程数字化。',
    requirements: ['对比至少 3 家供应商历史报价，自动标出最低价', '采购单审批通过后自动更新待入库清单', '对账单自动汇总未结清应付金额'],
    sheetsSchema: [
      { sheetName: '供应商报价', columns: ['SKU', '供应商', '含税单价', '交货周期(天)', '是否最低价'] },
      { sheetName: '采购单', columns: ['采购单号', '日期', 'SKU', '数量', '审批状态', '总额'] },
    ],
    keyFormulas: [
      { label: '自动标记最低报价', formula: '=IF(C2=MINIFS(C:C, A:A, A2), "推荐最低价", "")' },
      { label: '未付款总额', formula: '=SUMIFS(采购单!F:F, 采购单!E:E, "已审批未付")' },
    ],
    appsScriptSnippet: `function notifyProcurementApproval() {
  Logger.log('采购单状态变为待审批时发送邮件给部门主管');
}`,
    appSheetConfig: {
      views: ['供应商目录(Table)', '待审批采购单(Slice)'],
      actions: ['批准采购', '驳回申请'],
      bots: ['审批完成生成采购 PDF 凭单'],
    },
    testSteps: ['录入同 SKU 更低报价，验证“推荐最低价”自动切换至新供应商'],
    acceptanceCriteria: ['比价清晰直观', '审批流权责分明'],
  },
  {
    id: 'proj-09',
    title: '9. 请假审批系统',
    stageRange: '第五至八阶段',
    difficulty: '专家级',
    summary: '员工通过 Forms 或 AppSheet 提交请假申请，自动扣减年假额度并流转至直属主管手机端一键审批。',
    requirements: ['自动校验剩余年假额度是否充足', '主管手机端“同意/驳回”双按钮 Action', '审批结果自动回写表格并邮件通知申请人与 HR'],
    sheetsSchema: [
      { sheetName: '年假额度', columns: ['员工邮箱', '姓名', '主管邮箱', '总年假天', '已休天数', '剩余年假'] },
      { sheetName: '请假记录', columns: ['申请ID', '员工邮箱', '类型', '天数', '事由', '审批状态'] },
    ],
    keyFormulas: [
      { label: '自动扣减已休年假', formula: '=SUMIFS(请假记录!D:D, 请假记录!B:B, A2, 请假记录!C:C, "年假", 请假记录!F:F, "已批准")' },
      { label: '剩余年假', formula: '=D2-E2' },
    ],
    appsScriptSnippet: `function onLeaveFormSubmit(e) {
  Logger.log('收到新请假单，自动检索主管邮箱并发送审批链接');
}`,
    appSheetConfig: {
      views: ['我要请假(Form)', '待我审批(Slice: [主管邮箱]=USEREMAIL())', '我的记录(Slice)'],
      actions: ['批准请假', '驳回请假'],
      bots: ['状态变更自动邮件回执'],
    },
    testSteps: ['主管点击“批准”后检查员工剩余年假是否自动减少对应天数'],
    acceptanceCriteria: ['员工仅能看自己，主管仅能看本团队待审记录'],
  },
  {
    id: 'proj-10',
    title: '10. 综合办公自动化系统 (企业级旗舰)',
    stageRange: '第八阶段',
    difficulty: '专家级',
    summary: '集人事考勤、进销存、审批流、高管经营看板与 Gemini AI 自动周报于一体的企业级云端工作台。',
    requirements: ['Google Forms 负责外部线索与工单采集', 'Google Sheets 作为中心账本与多维 QUERY 引擎', 'Apps Script 定时巡检异常与生成周报', 'AppSheet 提供全员移动端操作与扫码审批'],
    sheetsSchema: [
      { sheetName: '组织架构', columns: ['员工ID', '姓名', '部门', '角色', '邮箱'] },
      { sheetName: '业务总账', columns: ['流水ID', '模块', '关联单号', '金额', '状态', '更新时间'] },
      { sheetName: '经营总控台', columns: ['指标名称', '本月实际', '目标值', '达成率', 'AI诊断建议'] },
    ],
    keyFormulas: [
      { label: '跨表聚合汇总', formula: '=QUERY({IMPORTRANGE(B1,"销售!A2:E"); IMPORTRANGE(B2,"采购!A2:E")}, "SELECT Col2, SUM(Col4) GROUP BY Col2", 0)' },
    ],
    appsScriptSnippet: `function runDailyEnterpriseOrchestrator() {
  Logger.log('1. 校验库存预警 -> 2. 汇总昨日营收 -> 3. 调用服务端 AI 接口生成晨报');
}`,
    appSheetConfig: {
      views: ['高管驾驶舱(Dashboard)', '移动审批中心', '仓库扫码台'],
      actions: ['跨模块快捷跳转', '一键生成对账单'],
      bots: ['全公司异常事件即时消息总线'],
    },
    testSteps: ['端到端模拟：Forms 提单 -> Sheets 自动计算 -> AppSheet 审批 -> Script 发送通知'],
    acceptanceCriteria: ['完整权限隔离', '零单点手工搬运数据', '具备异常自愈与备份机制'],
  },
];

export const TEMPLATE_RESOURCES: TemplateResource[] = [
  {
    id: 'tpl-attendance',
    title: '智能员工考勤统计表模板',
    category: '表格模板',
    level: '初级',
    scenario: '适合 10-200 人团队日常出勤、迟到标记与全勤奖自动计算。',
    usageSteps: ['点击下方「载入到表格沙盒」直接体验', '按实际团队人数增删姓名行', '保持第 1 行表头结构不变即可自动统计'],
    headers: ['员工姓名', '部门', '应出勤', '实出勤', '迟到次数', '全勤奖'],
    sampleRows: [
      ['林悦', '研发部', '22', '22', '0', '=IF(AND(D2>=C2,E2=0),500,0)'],
      ['周宇', '市场部', '22', '21', '1', '=IF(AND(D3>=C3,E3=0),500,0)'],
      ['陈晓', '设计部', '22', '22', '0', '=IF(AND(D4>=C4,E4=0),500,0)'],
    ],
    sampleFormulas: { F2: '=IF(AND(D2>=C2,E2=0),500,0)' },
  },
  {
    id: 'tpl-payroll',
    title: '自动算薪与个税工资表模板',
    category: '表格模板',
    level: '中级',
    scenario: '财务/HR 月度发薪核算，自动计算应发、扣款与实发工资汇总。',
    usageSteps: ['填写基本工资、绩效奖金与请假扣款', '实发工资与总计行由公式自动运算', '结合第 6 阶段脚本可自动群发工资条'],
    headers: ['姓名', '基本工资', '绩效奖金', '扣款', '实发工资'],
    sampleRows: [
      ['张敏', '9000', '1800', '0', '=B2+C2-D2'],
      ['王磊', '7500', '1200', '200', '=B3+C3-D3'],
      ['合计', '=SUM(B2:B3)', '=SUM(C2:C3)', '=SUM(D2:D3)', '=SUM(E2:E3)'],
    ],
    sampleFormulas: { E2: '=B2+C2-D2', E4: '=SUM(E2:E3)' },
  },
  {
    id: 'tpl-inventory',
    title: '进销存动态安全库存台账',
    category: '表格模板',
    level: '中级',
    scenario: '电商与实体仓库管理商品期初、入库、出库与缺货预警。',
    usageSteps: ['录入期初、入库、出库及安全库存阈值', '结存与状态列自动判定是否需要补货'],
    headers: ['商品名称', '期初', '入库', '出库', '当前结存', '状态'],
    sampleRows: [
      ['无线机械键盘', '30', '20', '15', '=B2+C2-D2', '=IF(E2<15,"需补货","充足")'],
      ['Type-C 扩展坞', '18', '5', '16', '=B3+C3-D3', '=IF(E3<15,"需补货","充足")'],
      ['人体工学鼠标', '40', '10', '12', '=B4+C4-D4', '=IF(E4<15,"需补货","充足")'],
    ],
    sampleFormulas: { E2: '=B2+C2-D2', F2: '=IF(E2<15,"需补货","充足")' },
  },
  {
    id: 'tpl-sales',
    title: '销售业绩追踪与提成看板',
    category: '表格模板',
    level: '中级',
    scenario: '销售团队每日录入成单记录，自动算提成并统计总营收。',
    usageSteps: ['录入单价与数量', '金额按 8% 提成率自动测算'],
    headers: ['销售员', '单价', '数量', '成交额', '提成(8%)'],
    sampleRows: [
      ['赵峰', '1200', '5', '=B2*C2', '=D2*0.08'],
      ['刘畅', '2400', '4', '=B3*C3', '=D3*0.08'],
      ['总计', '', '', '=SUM(D2:D3)', '=SUM(E2:E3)'],
    ],
    sampleFormulas: { D2: '=B2*C2', E2: '=D2*0.08' },
  },
  {
    id: 'tpl-orders',
    title: '订单履约与毛利核算表',
    category: '表格模板',
    level: '初级',
    scenario: '记录订单售价、成本与单笔利润率。',
    usageSteps: ['填报售价与成本', '毛利额与毛利率自动算出'],
    headers: ['订单号', '售价', '成本', '毛利', '毛利率'],
    sampleRows: [
      ['ORD-101', '890', '520', '=B2-C2', '=D2/B2'],
      ['ORD-102', '1500', '900', '=B3-C3', '=D3/B3'],
    ],
    sampleFormulas: { D2: '=B2-C2', E2: '=D2/B2' },
  },
  {
    id: 'tpl-finance',
    title: '企业月度现金收支流水表',
    category: '表格模板',
    level: '中级',
    scenario: '中小团队记账专用，区分收入支出并实时统计净现金流。',
    usageSteps: ['收入填正数或分列记账', '底部自动计算总收入、总支出与结余'],
    headers: ['项目', '收入', '支出', '净额'],
    sampleRows: [
      ['软件服务回款', '45000', '0', '=B2-C2'],
      ['云服务器续费', '0', '3200', '=B3-C3'],
      ['办公场地租金', '0', '12000', '=B4-C4'],
      ['月度合计', '=SUM(B2:B4)', '=SUM(C2:C4)', '=SUM(D2:D4)'],
    ],
    sampleFormulas: { D2: '=B2-C2', D5: '=SUM(D2:D4)' },
  },
  {
    id: 'tpl-crm',
    title: '客户分级与商机跟进表',
    category: '表格模板',
    level: '中级',
    scenario: '跟进重点 B2B 客户预算与加权预计成交额。',
    usageSteps: ['录入预估金额与成单概率(0-1)', '加权预测营收自动刷新'],
    headers: ['客户名称', '预估金额', '成单概率', '加权金额'],
    sampleRows: [
      ['星辰科技', '80000', '0.6', '=B2*C2'],
      ['远航物流', '120000', '0.4', '=B3*C3'],
      ['预测总计', '=SUM(B2:B3)', '', '=SUM(D2:D3)'],
    ],
    sampleFormulas: { D2: '=B2*C2', D4: '=SUM(D2:D3)' },
  },
  {
    id: 'tpl-script-auto',
    title: 'Apps Script 库存预警与自动菜单脚本包',
    category: 'Apps Script脚本',
    level: '专家级',
    scenario: '打开表格自动添加「学院工具箱」菜单，一键扫描低库存行并标红。',
    usageSteps: ['在 Apps Script 学院直接加载运行测试', '复制到真实 Google Sheets 的「扩展程序 -> Apps Script」保存'],
    headers: ['品名', '当前库存', '安全阈值', '状态'],
    sampleRows: [
      ['热敏纸卷', '6', '15', '待检查'],
      ['打包胶带', '42', '20', '正常'],
    ],
    sampleFormulas: {},
    scriptCode: `function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('自动化助手')
    .addItem('巡检低库存商品', 'scanLowStock')
    .addToUi();
}

function scanLowStock() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 4).getValues();
  let alertCount = 0;
  for (let i = 0; i < data.length; i++) {
    const name = data[i][0];
    const stock = Number(data[i][1]);
    const min = Number(data[i][2]);
    if (stock < min) {
      sheet.getRange(i + 2, 4).setValue('需补货');
      alertCount++;
      Logger.log('告警：' + name + ' 当前仅剩 ' + stock);
    } else {
      sheet.getRange(i + 2, 4).setValue('正常');
    }
  }
  Logger.log('巡检完毕，共发现紧缺商品：' + alertCount + ' 项');
}`,
  },
  {
    id: 'tpl-appsheet-leave',
    title: 'AppSheet 请假审批应用结构蓝图',
    category: 'AppSheet应用',
    level: '专家级',
    scenario: '标准化请假审批 AppSheet 数据结构模板，含 Key/Label/Ref 与审批公式规范。',
    usageSteps: ['按表结构建好两张 Google 工作表', '扩展程序 -> AppSheet -> 创建应用并套用下方字段设置'],
    headers: ['请假ID(Key)', '员工ID(Ref)', '天数', '状态'],
    sampleRows: [
      ['LV-001', 'EMP-101', '2', '待审批'],
      ['LV-002', 'EMP-102', '1', '已批准'],
    ],
    sampleFormulas: {},
  },
];

export interface AppsScriptLabLesson {
  id: string;
  title: string;
  level: string;
  summary: string;
  code: string;
  lineExplanations: Array<{ line: string; explain: string }>;
  initialSheet: string[][];
}

export const APPS_SCRIPT_LAB_LESSONS: AppsScriptLabLesson[] = [
  {
    id: 'gas-1',
    title: '01. JavaScript 基础与二维数组读取',
    level: '初级脚本',
    summary: '理解变量、数组与 for 循环，一次性读取表格数据并打印汇总日志。',
    initialSheet: [
      ['商品', '单价', '数量', '小计'],
      ['笔记本', '18', '5', ''],
      ['钢笔', '45', '3', ''],
      ['文件夹', '12', '10', ''],
    ],
    code: `function calculateTotals() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const rows = sheet.getRange(2, 1, 3, 4).getValues();
  let grandTotal = 0;

  for (let i = 0; i < rows.length; i++) {
    const price = Number(rows[i][1]);
    const qty = Number(rows[i][2]);
    const subtotal = price * qty;
    sheet.getRange(i + 2, 4).setValue(subtotal);
    grandTotal += subtotal;
    Logger.log(rows[i][0] + ' 小计: ' + subtotal);
  }
  Logger.log('全部商品总金额 = ' + grandTotal);
}`,
    lineExplanations: [
      { line: 'SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()', explain: '获取当前正在操作的电子表格及当前激活的工作表对象。' },
      { line: 'sheet.getRange(2, 1, 3, 4).getValues()', explain: '从第 2 行第 1 列起，读取 3 行 4 列的二维数组。' },
      { line: 'sheet.getRange(i + 2, 4).setValue(subtotal)', explain: '因数组下标 i 从 0 开始且数据从第 2 行起，写回第 i+2 行第 4 列。' },
    ],
  },
  {
    id: 'gas-2',
    title: '02. 库存预警扫描与自动邮件提醒',
    level: '中级自动化',
    summary: '遍历库存表，找出低于安全线商品并调用 MailApp（沙盒模拟记录）发送补货通知。',
    initialSheet: [
      ['SKU', '品名', '当前库存', '安全线', '状态'],
      ['A01', '打印纸', '4', '10', '待检'],
      ['A02', '墨盒', '22', '8', '待检'],
      ['A03', '快递袋', '3', '15', '待检'],
    ],
    code: `function autoStockAlert() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  const data = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
  const alerts = [];

  for (let i = 0; i < data.length; i++) {
    const name = data[i][1];
    const stock = Number(data[i][2]);
    const safeLine = Number(data[i][3]);
    if (stock < safeLine) {
      sheet.getRange(i + 2, 5).setValue('需补货');
      alerts.push(name + '(剩' + stock + ')');
    } else {
      sheet.getRange(i + 2, 5).setValue('正常');
    }
  }

  if (alerts.length > 0) {
    MailApp.sendEmail('buyer@company.com', '每日低库存预警', '以下物资紧缺：' + alerts.join('、'));
  }
  Logger.log('扫描完成，触发告警项数：' + alerts.length);
}`,
    lineExplanations: [
      { line: 'sheet.getLastRow()', explain: '动态获取最后一行有数据的行号，新增商品后无需改代码。' },
      { line: 'alerts.push(...)', explain: '将所有缺货商品收集到数组中，最后合并成一封汇总邮件，避免发 10 封邮件轰炸同事。' },
      { line: 'MailApp.sendEmail(...)', explain: '在真实 Google 环境中发出通知邮件；在本安全沙盒中会输出完整模拟发送日志。' },
    ],
  },
  {
    id: 'gas-3',
    title: '03. 自动创建月度归档表与自定义菜单',
    level: '高级工作流',
    summary: '动态检查并新建工作表、写入标准表头，配合 onOpen 生成表格顶部专属工具菜单。',
    initialSheet: [
      ['日期', '事项', '负责人', '状态'],
      ['2026-12-10', '季度盘点', '林悦', '已完成'],
    ],
    code: `function createMonthlyArchive() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const targetName = '2026-12归档';
  let archive = ss.getSheetByName(targetName);
  if (!archive) {
    archive = ss.insertSheet(targetName);
    archive.getRange(1, 1, 1, 4).setValues([['日期', '事项', '负责人', '状态']]);
    Logger.log('已成功新建工作表：' + targetName);
  }
  archive.appendRow(['2026-12-10', '月度自动归档完成', 'System', '已归档']);
  Logger.log('已向 ' + targetName + ' 追加一条归档记录');
}`,
    lineExplanations: [
      { line: 'ss.getSheetByName(targetName)', explain: '先检查目标分页是否已存在，避免重复创建报错。' },
      { line: 'ss.insertSheet(targetName)', explain: '动态创建一张新的工作表标签页。' },
      { line: 'archive.appendRow([...])', explain: '自动在表格最末尾追加一行新数据，极适合记录操作日志。' },
    ],
  },
];

export interface AppSheetCourseModule {
  id: string;
  projectName: string;
  scenario: string;
  tables: Array<{ name: string; key: string; label: string; refs: string[]; fields: string[] }>;
  slices: string[];
  views: string[];
  actions: string[];
  bots: string[];
  securityRule: string;
  publishSteps: string[];
}

export const APPSHEET_PROJECTS: AppSheetCourseModule[] = [
  {
    id: 'as-1',
    projectName: '员工管理系统 App',
    scenario: 'HR 与各部门经理手机端随时查阅花名册、更新岗位状态与入离职记录。',
    tables: [{ name: '员工花名册', key: '员工ID', label: '姓名', refs: ['部门ID -> 部门表'], fields: ['员工ID(Text/UNIQUEID)', '姓名(Name)', '部门ID(Ref)', '手机号(Phone)', '邮箱(Email)', '在职状态(Enum)'] }],
    slices: ['在职员工 Slice: [在职状态]="在职"'],
    views: ['员工通讯录(Deck 卡片)', '部门分组列表(Table)', '新增员工(Form)'],
    actions: ['一键拨号(Call)', '发送邮件(Email)', '办理离职状态切换'],
    bots: ['新员工入职自动发送欢迎邮件 Bot'],
    securityRule: '普通员工仅只读通讯录，HR 角色 (`USERROLE()="Admin"`) 可编辑全部字段。',
    publishSteps: ['Manage -> Deploy -> Deployment Check 验证全绿', 'Share 分配使用成员邮箱即可在手机 AppSheet 安装使用'],
  },
  {
    id: 'as-2',
    projectName: '移动打卡考勤 App',
    scenario: '外勤人员手机 GPS 定位打卡与拍照签退，后台实时同步 Sheets。',
    tables: [{ name: '考勤记录', key: '打卡ID', label: '日期', refs: ['员工ID -> 员工表'], fields: ['打卡ID(UNIQUEID)', '员工邮箱(Email/USEREMAIL)', '打卡时间(DateTime/NOW)', '定位(LatLong/HERE)', '现场照片(Image)'] }],
    slices: ['今日我的打卡: AND([员工邮箱]=USEREMAIL(), DATE([打卡时间])=TODAY())'],
    views: ['今日打卡入口(Form)', '我的考勤地图(Map)'],
    actions: ['一键签到'],
    bots: ['外勤异常位置提醒主管 Bot'],
    securityRule: 'Security Filter: `[员工邮箱] = USEREMAIL()`',
    publishSteps: ['开启 Image 列离线缓存，保障地下室无网打卡后联网自动上传'],
  },
  {
    id: 'as-3',
    projectName: '扫码库存盘点 App',
    scenario: '仓库管理员手机摄像头扫描条形码直接完成入库/出库登记。',
    tables: [
      { name: '商品SKU', key: 'SKU编号', label: '商品名称', refs: [], fields: ['SKU编号(Text/Scannable)', '商品名称(Text)', '安全库存(Number)', '当前库存(Virtual Column)'] },
      { name: '出入库记录', key: '流水ID', label: '操作时间', refs: ['SKU编号 -> 商品SKU'], fields: ['流水ID(UNIQUEID)', 'SKU编号(Ref/Scannable)', '类型(Enum: 入库/出库)', '数量(Number)'] },
    ],
    slices: ['低库存补货清单: [当前库存] < [安全库存]'],
    views: ['扫码出入库(Form)', '预警货品(Deck)', '货品详情(含内嵌流水子表)'],
    actions: ['快捷入库 +10', '跳转到出入库表单并预填 SKU'],
    bots: ['库存跌破安全线触发采购推送邮件'],
    securityRule: '仅允许仓库组成员 (`IN(USEREMAIL(), {"wh1@co.com","wh2@co.com"})`) 写入流水。',
    publishSteps: ['为 SKU编号 开启 `Scannable` 勾选框激活手机扫码能力'],
  },
  {
    id: 'as-4',
    projectName: '移动订单管理 App',
    scenario: '业务员现场下单，支持一单多商品明细与仓库联动发货。',
    tables: [
      { name: '订单主表', key: '订单ID', label: '客户名称', refs: ['客户ID -> 客户表'], fields: ['订单ID', '客户ID(Ref)', '状态(Enum)', '总金额(SUM([Related 订单明细s][小计]))'] },
      { name: '订单明细', key: '明细ID', label: '商品', refs: ['订单ID(Ref + Is a part of)'], fields: ['明细ID', '订单ID(Ref)', '数量(Number)', '单价(Price)', '小计(App Formula)'] },
    ],
    slices: ['待发货订单: [状态]="待发货"'],
    views: ['订单看板(Board)', '录入订单(Form 内嵌明细)'],
    actions: ['一键确认发货'],
    bots: ['创建订单自动生成 PDF 电子订单发给客户'],
    securityRule: '业务员仅见本人负责订单 `[销售邮箱]=USEREMAIL()`',
    publishSteps: ['开启订单明细表 Ref 列的 `Is a part of` 开关实现主从一体化录入'],
  },
  {
    id: 'as-5',
    projectName: '移动 CRM 客户跟进 App',
    scenario: '销售外出拜访客户后在车上用手机录入沟通纪要，随时查看跟进历史。',
    tables: [{ name: '客户主表', key: '客户ID', label: '公司名', refs: [], fields: ['客户ID', '公司名', '联系人', '电话(Phone)', '等级(Enum: A/B/C)'] }],
    slices: ['A级重点客户: [等级]="A"'],
    views: ['重点客户(Deck)', '客户分布(Map)'],
    actions: ['添加拜访记录(LINKTOFORM)', '一键发短信/拨号'],
    bots: ['超过 14 天未联系客户每周一推送提醒'],
    securityRule: '按区域或负责人邮箱隔离查看权限',
    publishSteps: ['配置 `LINKTOFORM("拜访表单", "客户ID", [_THISROW].[客户ID])` 实现快捷带参跳转'],
  },
  {
    id: 'as-6',
    projectName: '移动报销与财务审批 App',
    scenario: '员工拍照上传发票报销，财务在线核对发票并打款归档。',
    tables: [{ name: '报销单', key: '报销ID', label: '报销事由', refs: [], fields: ['报销ID', '申请人', '金额(Price)', '发票照片(Image)', '状态(待审/已审/已打款)'] }],
    slices: ['待财务打款: [状态]="已审"'],
    views: ['提交报销(Form)', '审批看板(Table)'],
    actions: ['财务批准', '标记已打款'],
    bots: ['打款完成后自动邮件通知员工'],
    securityRule: '仅财务邮箱可见「标记已打款」Action 按钮',
    publishSteps: ['在 Action 的 `Only if this condition is true` 限制按钮仅对财务可见'],
  },
  {
    id: 'as-7',
    projectName: '请假审批工作流 App',
    scenario: '30 秒提交请假、主管手机端一键批复、自动回传年假扣减。',
    tables: [{ name: '请假单', key: '请假ID', label: '员工姓名', refs: [], fields: ['请假ID', '申请人邮箱', '主管邮箱', '天数(Decimal)', '审批状态(Enum)'] }],
    slices: ['待我审批: AND([主管邮箱]=USEREMAIL(), [审批状态]="待审批")'],
    views: ['我要请假(Form)', '主管审批台(Deck)'],
    actions: ['同意申请(Set column value -> 已批准)', '驳回申请'],
    bots: ['新建申请通知主管，状态变更通知申请人'],
    securityRule: 'Security Filter: `OR([申请人邮箱]=USEREMAIL(), [主管邮箱]=USEREMAIL())`',
    publishSteps: ['测试审批按钮并确认在手机端审批视图仅有“待审批”条目'],
  },
];

export const FORMS_MODULES = [
  {
    id: 'forms-1',
    title: '01. 高防错收集表单设计规范',
    points: ['姓名、工号设置必填（Required）与正则表达式校验（如手机号 `^1[3-9]\\d{9}$`）', '多选题与下拉列表使用统一规范选项，确保入库到 Sheets 后可直接做 QUERY / 透视表', '设置“逻辑跳转章节”，根据报销类型自动跳转到不同填写页'],
  },
  {
    id: 'forms-2',
    title: '02. Forms 与 Sheets 实时联动黄金法则',
    points: ['严禁在 `Form Responses 1` 原生表单响应页直接手写普通下拉公式（新提交会插入新行导致引用偏移）', '在表头第 1 行写 `={"处理状态"; ARRAYFORMULA(IF(A2:A="","","待处理"))}` 实现新增行自动带出公式', '另建一张工作表用 `=QUERY(\'Form Responses 1\'!A1:F, "SELECT *", 1)` 展示与加工'],
  },
  {
    id: 'forms-3',
    title: '03. 在线自动评分测验与 onFormSubmit 自动化',
    points: ['开启 Forms「设为测验」自动批改客观题并发送成绩回执', '在关联的 Sheets 中打开 Apps Script，绑定 `onFormSubmit(e)` 可安装触发器', '每当客户提交询价表单，1 秒内自动生成报价编号并向内部销售群发送邮件通知'],
  },
];
