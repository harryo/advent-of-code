import { readFile } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readFile().split(/[,\s]+/).map(s => s.split('-').map(Number));

timedLog('Preparation');

function testInvalidCodeForN(v, n) {
  const s = String(v);
  if (s.length % n !== 0) {
    return false;
  }
  const partLen = s.length / n;
  const part = s.slice(0, partLen);
  for (let i = 1; i < n; i++) {
    if (s.slice(i * partLen, (i + 1) * partLen) !== part) {
      return false;
    }
  }
  console.log(`Found invalid code for n=${n}: ${v}`);
  return true;
}

function testInvalidCode(v) {
  const nMax = String(v).length;
  for (let n = 2; n <= nMax; n++) {
    if (testInvalidCodeForN(v, n)) {
      return true;
    }
  }
  return false;
}

function solve1() {
  let count = 0;
  for (const [min, max] of data) {
    for (let v = min; v <= max; v++) {
      if (testInvalidCodeForN(v, 2)) {
        count += v;
      }
    }
  }
  return count;
}

function solve2() {
  let count = 0;
  for (const [min, max] of data) {
    for (let v = min; v <= max; v++) {
      if (testInvalidCode(v)) {
        count += v;
      }
    }
  }
  return count;
  
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());


// Too low: 48608287624