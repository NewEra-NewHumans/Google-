export function colIndexToLetter(col: number): string {
  let result = '';
  let n = col;
  while (n >= 0) {
    result = String.fromCharCode((n % 26) + 65) + result;
    n = Math.floor(n / 26) - 1;
  }
  return result;
}

export function letterToColIndex(letters: string): number {
  let col = 0;
  for (let i = 0; i < letters.length; i++) {
    col = col * 26 + (letters.charCodeAt(i) - 64);
  }
  return col - 1;
}

export function parseCellRef(ref: string): { row: number; col: number } | null {
  const match = ref.trim().replace(/\$/g, '').match(/^([A-Z]{1,3})(\d+)$/i);
  if (!match) return null;
  const col = letterToColIndex(match[1].toUpperCase());
  const row = parseInt(match[2], 10) - 1;
  if (row < 0 || col < 0) return null;
  return { row, col };
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let current = '';
  let depth = 0;
  let inQuote = false;
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (ch === '"' && argStr[i - 1] !== '\\') {
      inQuote = !inQuote;
      current += ch;
    } else if (!inQuote) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
      current += ch;
    } else {
      current += ch;
    }
  }
  if (current.trim().length > 0 || argStr.endsWith(',')) {
    args.push(current.trim());
  }
  return args;
}

function getRangeCoords(rangeStr: string): Array<{ row: number; col: number }> {
  const parts = rangeStr.split(':');
  if (parts.length === 1) {
    const single = parseCellRef(parts[0]);
    return single ? [single] : [];
  }
  if (parts.length === 2) {
    const start = parseCellRef(parts[0]);
    const end = parseCellRef(parts[1]);
    if (!start || !end) return [];
    const rMin = Math.min(start.row, end.row);
    const rMax = Math.max(start.row, end.row);
    const cMin = Math.min(start.col, end.col);
    const cMax = Math.max(start.col, end.col);
    const coords: Array<{ row: number; col: number }> = [];
    for (let r = rMin; r <= rMax; r++) {
      for (let c = cMin; c <= cMax; c++) {
        coords.push({ row: r, col: c });
      }
    }
    return coords;
  }
  return [];
}

function isErrorValue(val: unknown): val is string {
  return typeof val === 'string' && /^#[A-Z0-9/!?\s]+$/.test(val) && val.startsWith('#');
}

function toNum(val: unknown): number | null {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  if (typeof val === 'boolean') return val ? 1 : 0;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed === '') return null;
    const n = Number(trimmed);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

function matchesCriteria(val: string | number | boolean, criteriaRaw: string): boolean {
  const criteria = criteriaRaw.trim();
  const strVal = String(val);
  const opMatch = criteria.match(/^(<=|>=|<>|<|>|=)(.*)$/);
  if (opMatch) {
    const [, op, rhsRaw] = opMatch;
    const rhsNum = Number(rhsRaw.trim());
    const lhsNum = Number(strVal);
    const bothNumeric = strVal.trim() !== '' && rhsRaw.trim() !== '' && !Number.isNaN(rhsNum) && !Number.isNaN(lhsNum);
    if (bothNumeric) {
      if (op === '>') return lhsNum > rhsNum;
      if (op === '<') return lhsNum < rhsNum;
      if (op === '>=') return lhsNum >= rhsNum;
      if (op === '<=') return lhsNum <= rhsNum;
      if (op === '<>') return lhsNum !== rhsNum;
      if (op === '=') return lhsNum === rhsNum;
    }
    if (op === '<>') return strVal !== rhsRaw.trim();
    if (op === '=') return strVal === rhsRaw.trim();
    return false;
  }
  return strVal.toLowerCase() === criteria.toLowerCase();
}

export function evaluateSheetGrid(grid: string[][]): string[][] {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const cache = new Map<string, string | number | boolean>();
  const visiting = new Set<string>();

  function evalCell(r: number, c: number): string | number | boolean {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return '';
    const key = `${r},${c}`;
    if (cache.has(key)) return cache.get(key)!;
    if (visiting.has(key)) return '#REF!';
    visiting.add(key);

    const raw = (grid[r][c] ?? '').trim();
    let result: string | number | boolean = raw;
    if (raw.startsWith('=')) {
      result = evalExpr(raw.slice(1).trim());
    } else if (raw !== '' && !Number.isNaN(Number(raw))) {
      result = Number(raw);
    }

    visiting.delete(key);
    cache.set(key, result);
    return result;
  }

  function resolveArgValues(arg: string): Array<string | number | boolean> {
    if (/^(\$?[A-Z]{1,3}\$?\d+):(\$?[A-Z]{1,3}\$?\d+)$/i.test(arg.trim())) {
      return getRangeCoords(arg.trim()).map(({ row, col }) => evalCell(row, col));
    }
    return [evalExpr(arg)];
  }

  function evalFunction(name: string, argsRaw: string[]): string | number | boolean {
    const fn = name.toUpperCase();

    if (fn === 'IFERROR') {
      const primary = evalExpr(argsRaw[0] ?? '');
      if (isErrorValue(primary)) return argsRaw[1] !== undefined ? evalExpr(argsRaw[1]) : '';
      return primary;
    }

    if (fn === 'IF') {
      const cond = evalExpr(argsRaw[0] ?? '');
      if (isErrorValue(cond)) return cond;
      const truthy = Boolean(cond) && cond !== 0 && String(cond).toUpperCase() !== 'FALSE';
      if (truthy) return argsRaw[1] !== undefined ? evalExpr(argsRaw[1]) : true;
      return argsRaw[2] !== undefined ? evalExpr(argsRaw[2]) : false;
    }

    if (fn === 'AND') {
      for (const a of argsRaw) {
        const vals = resolveArgValues(a);
        for (const v of vals) {
          if (isErrorValue(v)) return v;
          if (!v || v === 0 || String(v).toUpperCase() === 'FALSE') return false;
        }
      }
      return true;
    }

    if (fn === 'OR') {
      for (const a of argsRaw) {
        const vals = resolveArgValues(a);
        for (const v of vals) {
          if (isErrorValue(v)) return v;
          if (v && v !== 0 && String(v).toUpperCase() !== 'FALSE') return true;
        }
      }
      return false;
    }

    if (fn === 'SUM') {
      let total = 0;
      for (const a of argsRaw) {
        for (const v of resolveArgValues(a)) {
          if (isErrorValue(v)) return v;
          const n = toNum(v);
          if (n !== null) total += n;
        }
      }
      return Number(total.toFixed(6));
    }

    if (fn === 'AVERAGE') {
      let total = 0;
      let count = 0;
      for (const a of argsRaw) {
        for (const v of resolveArgValues(a)) {
          if (isErrorValue(v)) return v;
          if (typeof v === 'number') {
            total += v;
            count++;
          }
        }
      }
      if (count === 0) return '#DIV/0!';
      return Number((total / count).toFixed(2));
    }

    if (fn === 'COUNT') {
      let count = 0;
      for (const a of argsRaw) {
        for (const v of resolveArgValues(a)) {
          if (typeof v === 'number') count++;
        }
      }
      return count;
    }

    if (fn === 'COUNTA') {
      let count = 0;
      for (const a of argsRaw) {
        for (const v of resolveArgValues(a)) {
          if (String(v).trim() !== '') count++;
        }
      }
      return count;
    }

    if (fn === 'MAX' || fn === 'MIN') {
      const nums: number[] = [];
      for (const a of argsRaw) {
        for (const v of resolveArgValues(a)) {
          if (isErrorValue(v)) return v;
          if (typeof v === 'number') nums.push(v);
        }
      }
      if (nums.length === 0) return 0;
      return fn === 'MAX' ? Math.max(...nums) : Math.min(...nums);
    }

    if (fn === 'ROUND') {
      const num = toNum(evalExpr(argsRaw[0] ?? '0'));
      const digits = toNum(evalExpr(argsRaw[1] ?? '0')) ?? 0;
      if (num === null) return '#VALUE!';
      return Number(num.toFixed(Math.max(0, Math.min(6, digits))));
    }

    if (fn === 'LEN') {
      return String(evalExpr(argsRaw[0] ?? '')).length;
    }

    if (fn === 'TRIM') {
      return String(evalExpr(argsRaw[0] ?? '')).trim().replace(/\s+/g, ' ');
    }

    if (fn === 'UPPER') {
      return String(evalExpr(argsRaw[0] ?? '')).toUpperCase();
    }

    if (fn === 'LOWER') {
      return String(evalExpr(argsRaw[0] ?? '')).toLowerCase();
    }

    if (fn === 'CONCAT' || fn === 'CONCATENATE') {
      return argsRaw.map((a) => String(evalExpr(a))).join('');
    }

    if (fn === 'COUNTIF') {
      if (argsRaw.length < 2) return '#VALUE!';
      const rangeVals = resolveArgValues(argsRaw[0]);
      const crit = String(evalExpr(argsRaw[1]));
      return rangeVals.filter((v) => matchesCriteria(v, crit)).length;
    }

    if (fn === 'SUMIF') {
      if (argsRaw.length < 2) return '#VALUE!';
      const critVals = resolveArgValues(argsRaw[0]);
      const crit = String(evalExpr(argsRaw[1]));
      const sumVals = argsRaw[2] ? resolveArgValues(argsRaw[2]) : critVals;
      let sum = 0;
      for (let i = 0; i < critVals.length; i++) {
        if (matchesCriteria(critVals[i], crit)) {
          const n = toNum(sumVals[i]);
          if (n !== null) sum += n;
        }
      }
      return Number(sum.toFixed(6));
    }

    if (fn === 'VLOOKUP') {
      if (argsRaw.length < 3) return '#VALUE!';
      const key = String(evalExpr(argsRaw[0]));
      const parts = argsRaw[1].trim().split(':');
      if (parts.length !== 2) return '#VALUE!';
      const s = parseCellRef(parts[0]);
      const e = parseCellRef(parts[1]);
      const colIdx = toNum(evalExpr(argsRaw[2]));
      if (!s || !e || colIdx === null || colIdx < 1) return '#VALUE!';
      const rMin = Math.min(s.row, e.row);
      const rMax = Math.max(s.row, e.row);
      const cMin = Math.min(s.col, e.col);
      const cMax = Math.max(s.col, e.col);
      if (cMin + colIdx - 1 > cMax) return '#REF!';
      for (let r = rMin; r <= rMax; r++) {
        const cellVal = String(evalCell(r, cMin));
        if (cellVal === key) {
          return evalCell(r, cMin + colIdx - 1);
        }
      }
      return '#N/A';
    }

    if (fn === 'XLOOKUP') {
      if (argsRaw.length < 3) return '#VALUE!';
      const key = String(evalExpr(argsRaw[0]));
      const lookupVals = resolveArgValues(argsRaw[1]);
      const returnVals = resolveArgValues(argsRaw[2]);
      const fallback = argsRaw[3] !== undefined ? evalExpr(argsRaw[3]) : '#N/A';
      for (let i = 0; i < lookupVals.length; i++) {
        if (String(lookupVals[i]) === key) {
          return returnVals[i] ?? fallback;
        }
      }
      return fallback;
    }

    return '#NAME?';
  }

  function evalExpr(exprRaw: string): string | number | boolean {
    const expr = exprRaw.trim();
    if (expr === '') return '';

    if (/^"[^"]*"$/.test(expr)) {
      return expr.slice(1, -1);
    }

    if (/^TRUE$/i.test(expr)) return true;
    if (/^FALSE$/i.test(expr)) return false;

    if (/^-?\d+(\.\d+)?$/.test(expr)) {
      return Number(expr);
    }

    const singleRef = parseCellRef(expr);
    if (singleRef && !expr.includes('(')) {
      return evalCell(singleRef.row, singleRef.col);
    }

    const fnMatch = expr.match(/^([A-Z_][A-Z0-9_]*)\((.*)\)$/i);
    if (fnMatch) {
      // Check if outer parens wrap the whole expression (not e.g. IF(a,1,2)+1)
      let depth = 0;
      let inQuote = false;
      let wrapsWhole = true;
      const startParen = expr.indexOf('(');
      for (let i = startParen; i < expr.length; i++) {
        const ch = expr[i];
        if (ch === '"') inQuote = !inQuote;
        else if (!inQuote) {
          if (ch === '(') depth++;
          else if (ch === ')') {
            depth--;
            if (depth === 0 && i < expr.length - 1) {
              wrapsWhole = false;
              break;
            }
          }
        }
      }
      if (wrapsWhole) {
        const args = fnMatch[2].trim() === '' ? [] : splitTopLevelArgs(fnMatch[2]);
        return evalFunction(fnMatch[1], args);
      }
    }

    // Handle comparison operators outside parens/quotes
    const compOps = ['<=', '>=', '<>', '=', '<', '>'];
    for (const op of compOps) {
      const idx = findTopLevelOp(expr, op);
      if (idx > 0) {
        const lhs = evalExpr(expr.slice(0, idx));
        const rhs = evalExpr(expr.slice(idx + op.length));
        if (isErrorValue(lhs)) return lhs;
        if (isErrorValue(rhs)) return rhs;
        const ln = toNum(lhs);
        const rn = toNum(rhs);
        if (op === '=') return String(lhs) === String(rhs) || (ln !== null && rn !== null && ln === rn);
        if (op === '<>') return String(lhs) !== String(rhs);
        if (ln !== null && rn !== null) {
          if (op === '>') return ln > rn;
          if (op === '<') return ln < rn;
          if (op === '>=') return ln >= rn;
          if (op === '<=') return ln <= rn;
        }
        return false;
      }
    }

    // String concatenation &
    const ampIdx = findTopLevelOp(expr, '&');
    if (ampIdx > 0) {
      const lhs = evalExpr(expr.slice(0, ampIdx));
      const rhs = evalExpr(expr.slice(ampIdx + 1));
      return `${lhs}${rhs}`;
    }

    // Addition / Subtraction (scan right-to-left)
    const addSub = findLastTopLevelAddSub(expr);
    if (addSub) {
      const lhs = evalExpr(expr.slice(0, addSub.idx));
      const rhs = evalExpr(expr.slice(addSub.idx + 1));
      if (isErrorValue(lhs)) return lhs;
      if (isErrorValue(rhs)) return rhs;
      const ln = toNum(lhs) ?? 0;
      const rn = toNum(rhs) ?? 0;
      if (typeof lhs === 'string' && lhs !== '' && toNum(lhs) === null) return '#VALUE!';
      if (typeof rhs === 'string' && rhs !== '' && toNum(rhs) === null) return '#VALUE!';
      return addSub.op === '+' ? Number((ln + rn).toFixed(6)) : Number((ln - rn).toFixed(6));
    }

    // Multiplication / Division (scan right-to-left)
    const mulDiv = findLastTopLevelMulDiv(expr);
    if (mulDiv) {
      const lhs = evalExpr(expr.slice(0, mulDiv.idx));
      const rhs = evalExpr(expr.slice(mulDiv.idx + 1));
      if (isErrorValue(lhs)) return lhs;
      if (isErrorValue(rhs)) return rhs;
      const ln = toNum(lhs) ?? 0;
      const rn = toNum(rhs) ?? 0;
      if (mulDiv.op === '/') {
        if (rn === 0) return '#DIV/0!';
        return Number((ln / rn).toFixed(4));
      }
      return Number((ln * rn).toFixed(6));
    }

    if (expr.startsWith('(') && expr.endsWith(')')) {
      return evalExpr(expr.slice(1, -1));
    }

    return '#ERROR!';
  }

  function findTopLevelOp(expr: string, op: string): number {
    let depth = 0;
    let inQuote = false;
    for (let i = 0; i <= expr.length - op.length; i++) {
      const ch = expr[i];
      if (ch === '"') inQuote = !inQuote;
      else if (!inQuote) {
        if (ch === '(') depth++;
        else if (ch === ')') depth--;
        else if (depth === 0 && expr.slice(i, i + op.length) === op) {
          // Ensure '<' doesn't match '<=' or '<>'
          if ((op === '<' || op === '>') && (expr[i + 1] === '=' || expr[i + 1] === '>')) continue;
          if (op === '=' && (expr[i - 1] === '<' || expr[i - 1] === '>')) continue;
          return i;
        }
      }
    }
    return -1;
  }

  function findLastTopLevelAddSub(expr: string): { idx: number; op: '+' | '-' } | null {
    let depth = 0;
    let inQuote = false;
    for (let i = expr.length - 1; i > 0; i--) {
      const ch = expr[i];
      if (ch === '"') inQuote = !inQuote;
      else if (!inQuote) {
        if (ch === ')') depth++;
        else if (ch === '(') depth--;
        else if (depth === 0 && (ch === '+' || ch === '-')) {
          const prev = expr[i - 1];
          if (prev && !'+-*/(<>=&'.includes(prev)) {
            return { idx: i, op: ch };
          }
        }
      }
    }
    return null;
  }

  function findLastTopLevelMulDiv(expr: string): { idx: number; op: '*' | '/' } | null {
    let depth = 0;
    let inQuote = false;
    for (let i = expr.length - 1; i > 0; i--) {
      const ch = expr[i];
      if (ch === '"') inQuote = !inQuote;
      else if (!inQuote) {
        if (ch === ')') depth++;
        else if (ch === '(') depth--;
        else if (depth === 0 && (ch === '*' || ch === '/')) {
          return { idx: i, op: ch };
        }
      }
    }
    return null;
  }

  const output: string[][] = [];
  for (let r = 0; r < rows; r++) {
    const outRow: string[] = [];
    for (let c = 0; c < cols; c++) {
      const v = evalCell(r, c);
      if (typeof v === 'boolean') outRow.push(v ? 'TRUE' : 'FALSE');
      else outRow.push(String(v));
    }
    output.push(outRow);
  }
  return output;
}
