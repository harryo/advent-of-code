import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines();

timedLog('Preparation');

function getMinSize(str) {
  const chars = new Set(str.split('').filter((c) => c !== '?'));
  return chars.size;
}

function checkSize(str, size) {
  // split str in chunks of size `size`
  const result = [];
  for (let i = 0; i < size; i++) {
    const charsSet = new Set();
    for (let j = i; j < str.length; j += size) {
      const char = str[j];
      if (char !== '?') {
        charsSet.add(char);
      }
      if (charsSet.size > 1) {
        return null;
      }
    }
    result.push([...charsSet][0] ?? '?');
  }
  return result.join('');
}

function processCode(str) {
  // Start counting the different characters in the code, excluding '?'
  let minSize = getMinSize(str);
  while (minSize < str.length) {
    const instructions = checkSize(str, minSize);
    if (instructions) {
      return instructions.length;
    }
    minSize++;
  }
  return str.length;
}

function solve1() {
  let sum = 0;
  for (const line of data) {
    sum += processCode(line);
  }
  return sum;
}

function solve2() {
  const line = data.join('');
  return processCode(line);
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
