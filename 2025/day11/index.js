// import Heap from '../../helpers/Heap.js';
import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines();

const devices = {};

for (const line of data) {
  const outputs = line.split(/:? /);
  const device = outputs.shift();
  devices[device] = outputs;
}

timedLog('Preparation');

const memo = new Map();

function countPaths(key, target, visited = new Set()) {
  if (visited.has(key)) {
    return 0;
  }
  // Memoization key (without visited for broader caching)
  const memoKey = `${key}->${target}`;
  if (memo.has(memoKey)) {
    return memo.get(memoKey);
  }

  if (key === target) {
    return 1;
  }

  const newVisited = new Set(visited);
  newVisited.add(key);
  const result = devices[key].reduce((count, output) => count + countPaths(output, target, newVisited), 0);
  memo.set(memoKey, result);
  return result;
}

function countViaPaths(keys) {
  memo.clear();
  let result = 1;
  for (let i = 0; i < keys.length - 1; i++) {
    const visitedSet = new Set(keys.slice(i + 2));
    const count = countPaths(keys[i], keys[i + 1], visitedSet);
    console.log(keys[i], keys[i + 1], count);
    result *= count;
    if (count === 0) {
      break;
    }
  }
  return result;
}

function solve1() {
  return countPaths('you');
}

function solve2() {
  return countViaPaths(['svr', 'dac', 'fft', 'out']) + countViaPaths(['svr', 'fft', 'dac', 'out']);
}

// timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
