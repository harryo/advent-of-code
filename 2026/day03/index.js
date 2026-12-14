import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines().map((line) => line.split('').map((c) => c === '#'));
const h = data.length;
const w = data[0].length;

timedLog('Preparation');

function countSquares(grid, cb) {
  let count = 0;
  for (let r = 0; r < h - 1; r++) {
    for (let c = 0; c < w - 1; c++) {
      const sMax = Math.min(h - r, w - c);
      for (let s = 1; s <= sMax; s++) {
        count += cb(grid, r, c, s);
      }
    }
  }
  return count;
}

function check1(grid, r, c, s) {
  return grid[r][c] && grid[r][c + s] && grid[r + s]?.[c] && grid[r + s]?.[c + s] ? 1 : 0;
}

function check2(grid, r, c, s) {
  if (!grid[r][c]) return 0;
  let count = 0;
  for (let d = 0; d < h; d++) {
    if (grid[r + d]?.[c + s] && grid[r + d + s]?.[c - d + s] && grid[r + s]?.[c - d]) {
      count++;
    }
  }
  return count;
}

function solve1() {
  return countSquares(data, check1);
}

function solve2() {
  return countSquares(data, check2);
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
