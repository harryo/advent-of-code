import { readBlocks } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readBlocks();

const ranges = data[0].split('\n').map(range => range.split('-').map(Number));

const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);

const idList = data[1].split('\n').map(Number);

timedLog('Preparation');

function isFresh(id) {
  return ranges.some(([min, max]) => id >= min && id <= max);
}

function mergeRanges(ranges) {
  const merged = [];
  let [currentMin, currentMax] = sortedRanges[0];
  
  for (let i = 1; i < sortedRanges.length; i++) { 
    const [nextMin, nextMax] = sortedRanges[i];
    if (nextMin <= currentMax + 1) {
      currentMax = Math.max(currentMax, nextMax);
    } else {
      merged.push([currentMin, currentMax]);
      [currentMin, currentMax] = [nextMin, nextMax];
    }
  }
  merged.push([currentMin, currentMax]);
  return merged;
}

const mergedRanges = mergeRanges(sortedRanges);

function solve1() {
  const freshIds = idList.filter(isFresh);
  return freshIds.length;
}

function solve2() {
  const totalFresh = mergedRanges.reduce((sum, [min, max]) => sum + (max - min + 1), 0);
  return totalFresh;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
