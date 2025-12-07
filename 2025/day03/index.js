import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const banks = readLines();

function firstLargest(str) {
  const max = Math.max(...str.split('').map(Number));
  const pos = str.indexOf(max.toString());
  return [ max, pos ];
}

function maxJoltage(bank, size = 2) {
  const digits = [];
  for (let i = size - 1; i >= 0; i--) {
    const [ digit, pos] = firstLargest(i ? bank.slice(0, -i) : bank);
    digits.push(digit);
    bank = bank.slice(pos + 1);
  }
  return Number(digits.join(''));
}

timedLog('Preparation');

function solve1() {
  const joltages = banks.map(b => maxJoltage(b, 2));
  return joltages.reduce((a, b) => a + b, 0);
}

function solve2() {
  const joltages = banks.map(b => maxJoltage(b, 12));
  return joltages.reduce((a, b) => a + b, 0);}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
