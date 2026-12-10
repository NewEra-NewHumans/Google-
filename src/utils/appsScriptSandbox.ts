export interface SandboxRunResult {
  success: boolean;
  logs: string[];
  emails: Array<{ to: string; subject: string; body: string }>;
  sheets: Record<string, string[][]>;
  activeSheetName: string;
  error?: string;
  durationMs: number;
}

const FORBIDDEN_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  { pattern: /\b(window|document|globalThis|self|fetch|XMLHttpRequest|WebSocket|eval|Function|import|require|process|localStorage|sessionStorage|indexedDB|cookie)\b/, reason: '安全沙盒禁止访问浏览器全局对象、网络请求或服务端环境。' },
  { pattern: /\bconstructor\b/, reason: '安全沙盒禁止原型链 constructor 反射访问。' },
];

export function runAppsScriptSandbox(
  code: string,
  initialSheets: Record<string, string[][]>,
  initialActiveSheet = '工作表1',
): SandboxRunResult {
  const start = performance.now();

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.pattern.test(code)) {
      return {
        success: false,
        logs: [],
        emails: [],
        sheets: initialSheets,
        activeSheetName: initialActiveSheet,
        error: `安全拦截：${rule.reason}`,
        durationMs: Math.round(performance.now() - start),
      };
    }
  }

  // Deep clone sheets into isolated memory
  const sheetsState: Record<string, string[][]> = {};
  for (const [name, grid] of Object.entries(initialSheets)) {
    sheetsState[name] = grid.map((row) => [...row]);
  }
  let currentSheetName = sheetsState[initialActiveSheet]
    ? initialActiveSheet
    : Object.keys(sheetsState)[0] || '工作表1';
  if (!sheetsState[currentSheetName]) {
    sheetsState[currentSheetName] = [['']];
  }

  const logs: string[] = [];
  const emails: Array<{ to: string; subject: string; body: string }> = [];

  const ensureSize = (grid: string[][], targetRows: number, targetCols: number) => {
    while (grid.length < targetRows) grid.push([]);
    for (let r = 0; r < grid.length; r++) {
      while (grid[r].length < targetCols) grid[r].push('');
    }
  };

  const makeSheetProxy = (name: string) => {
    const getGrid = () => sheetsState[name];
    return {
      getName: () => name,
      getLastRow: () => {
        const g = getGrid();
        for (let r = g.length - 1; r >= 0; r--) {
          if (g[r].some((cell) => String(cell).trim() !== '')) return r + 1;
        }
        return 0;
      },
      getLastColumn: () => {
        const g = getGrid();
        return g.reduce((max, row) => Math.max(max, row.length), 0);
      },
      getDataRange: () => {
        const g = getGrid();
        const rCount = Math.max(1, g.length);
        const cCount = Math.max(1, g.reduce((max, row) => Math.max(max, row.length), 1));
        return makeRangeProxy(name, 1, 1, rCount, cCount);
      },
      getRange: (row: number, col: number, numRows = 1, numCols = 1) => {
        if (row < 1 || col < 1 || numRows < 1 || numCols < 1) {
          throw new Error('getRange 行列参数必须从 1 开始且大于 0');
        }
        return makeRangeProxy(name, row, col, numRows, numCols);
      },
      appendRow: (rowValues: unknown[]) => {
        if (!Array.isArray(rowValues)) throw new Error('appendRow 参数必须为数组');
        getGrid().push(rowValues.map((v) => String(v ?? '')));
      },
    };
  };

  const makeRangeProxy = (sheetName: string, row: number, col: number, numRows: number, numCols: number) => {
    const grid = sheetsState[sheetName];
    ensureSize(grid, row + numRows - 1, col + numCols - 1);
    return {
      getValues: () => {
        const out: string[][] = [];
        for (let r = 0; r < numRows; r++) {
          const line: string[] = [];
          for (let c = 0; c < numCols; c++) {
            line.push(grid[row - 1 + r][col - 1 + c] ?? '');
          }
          out.push(line);
        }
        return out;
      },
      getValue: () => grid[row - 1][col - 1] ?? '',
      setValue: (val: unknown) => {
        grid[row - 1][col - 1] = String(val ?? '');
      },
      setValues: (matrix: unknown[][]) => {
        if (!Array.isArray(matrix) || matrix.length !== numRows) {
          throw new Error(`setValues 行数不匹配：期望 ${numRows} 行`);
        }
        for (let r = 0; r < numRows; r++) {
          if (!Array.isArray(matrix[r]) || matrix[r].length !== numCols) {
            throw new Error(`setValues 第 ${r + 1} 行列数不匹配：期望 ${numCols} 列`);
          }
          for (let c = 0; c < numCols; c++) {
            grid[row - 1 + r][col - 1 + c] = String(matrix[r][c] ?? '');
          }
        }
      },
    };
  };

  const mockSpreadsheet = {
    getActiveSheet: () => makeSheetProxy(currentSheetName),
    getSheetByName: (name: string) => (sheetsState[name] ? makeSheetProxy(name) : null),
    insertSheet: (name: string) => {
      const cleanName = String(name || '新工作表').slice(0, 40);
      if (sheetsState[cleanName]) throw new Error(`工作表 "${cleanName}" 已存在`);
      sheetsState[cleanName] = [['']];
      currentSheetName = cleanName;
      return makeSheetProxy(cleanName);
    },
    getSheets: () => Object.keys(sheetsState).map((n) => makeSheetProxy(n)),
  };

  const mockSpreadsheetApp = {
    getActiveSpreadsheet: () => mockSpreadsheet,
    getUi: () => ({
      createMenu: (title: string) => {
        const menuChain = {
          addItem: (label: string, fnName: string) => {
            logs.push(`[UI菜单模拟] 添加菜单「${title}」-> 按钮「${label}」(绑定 ${fnName})`);
            return menuChain;
          },
          addToUi: () => {
            logs.push(`[UI菜单模拟] 菜单「${title}」已挂载至虚拟表格顶部工具栏`);
          },
        };
        return menuChain;
      },
    }),
  };

  const mockLogger = {
    log: (...args: unknown[]) => {
      logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
    },
  };

  const mockMailApp = {
    sendEmail: (to: string, subject: string, body: string) => {
      emails.push({ to: String(to), subject: String(subject), body: String(body) });
      logs.push(`[MailApp 模拟发信] 收件人: ${to} | 主题: ${subject}`);
    },
  };

  // Detect declared function names to automatically invoke the first runnable function (except onOpen if another exists)
  const fnNames = Array.from(code.matchAll(/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g)).map((m) => m[1]);
  const entryFn = fnNames.find((n) => n !== 'onOpen') ?? fnNames[0];

  // Instrument while/for loops with an iteration guard to prevent infinite loop freeze
  let guardedCode = code;
  let loopCounter = 0;
  guardedCode = guardedCode.replace(/(for\s*\([^)]*\)\s*\{|while\s*\([^)]*\)\s*\{)/g, (match) => {
    loopCounter++;
    return `${match} if (++__steps_${loopCounter} > 2000) throw new Error('执行超过安全迭代上限 (2000 次)');`;
  });
  const counterDecls = Array.from({ length: loopCounter }, (_, i) => `let __steps_${i + 1} = 0;`).join('\n');

  try {
    const runner = new Function(
      'SpreadsheetApp',
      'Logger',
      'MailApp',
      'console',
      `"use strict";
      ${counterDecls}
      ${guardedCode}
      if (typeof ${entryFn || 'undefined'} === 'function') {
        ${entryFn}();
      }`,
    );

    // Shadow console.log into Logger
    const safeConsole = { log: mockLogger.log, warn: mockLogger.log, error: mockLogger.log };
    runner(mockSpreadsheetApp, mockLogger, mockMailApp, safeConsole);

    return {
      success: true,
      logs: logs.length > 0 ? logs : ['脚本执行完毕（无 Logger 输出）。'],
      emails,
      sheets: sheetsState,
      activeSheetName: currentSheetName,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      logs,
      emails,
      sheets: sheetsState,
      activeSheetName: currentSheetName,
      error: `运行报错：${msg}`,
      durationMs: Math.round(performance.now() - start),
    };
  }
}
