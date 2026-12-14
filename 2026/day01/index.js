import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines().map(Number);

timedLog('Preparation');

function countIndexes() {
  const indexCount = {};
  for (const num of data) {
    indexCount[num] = (indexCount[num] || 0) + 1;
  }
  const indexes = Object.keys(indexCount).map(Number);
  return indexes.toSorted((a, b) => indexCount[b] - indexCount[a]);
}

function solve1() {
  const topIndexes = countIndexes().slice(0, 3);
  return topIndexes.reduce((acc, val) => acc * val, 1);
}

function solve2() {
  const bottomIndexes = countIndexes().slice(-3);
  return bottomIndexes.reduce((acc, val) => acc * val, 1);
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
