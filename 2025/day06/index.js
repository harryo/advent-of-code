import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const lines = readLines().filter(Boolean);
const data = lines.map(line => line.trim().split(/\s+/));

timedLog('Preparation');

function solveSum(i) {
  const operands = data.slice(0, -1).map(row => Number(row[i]));
  return data[data.length - 1][i] == '+' 
  ? operands.reduce((a, b) => a + b, 0)
  : operands.reduce((a, b) => a * b, 1);
}

function readCol(i) {
  if (i >= lines[0].length) return null;
  const digits = lines.slice(0, -1).map(line => line[i].trim()).filter(Boolean).join('');
  if (digits.length === 0) return null;
  return { 
    value: Number(digits),
    op: lines[lines.length - 1][i]?.trim(),
  };
}

function solveFrom(i) {
  const col = readCol(i);
  if (!col) return null;
  const { value, op } = col;
  const add = op === '+';
  let result = value;
  let j = i + 1;
  while (true) {
    const nextCol = readCol(j++);
    if (!nextCol) break;
    if (add) {
      result += nextCol.value;
    } else {
      result *= nextCol.value;
    }  
  }
  return { result, nextI: j };
}

function solve1() {
  return data[0].map((_, i) => solveSum(i)).reduce((a, b) => a + b, 0);
}

function solve2() {
  let total = 0;
  let i = 0;
  while (true) {
    const res = solveFrom(i);
    if (!res) break;
    total += res.result;
    i = res.nextI;
  }
  return total;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
