import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines();
const initialNumber = 50;
const range = 100;
const turn_regex = /^([RL])(\d+)$/;

timedLog('Preparation');

function turnValue(turn) {
  const [_, direction, distanceStr] = turn_regex.exec(turn);
  const fullDistance = Number(distanceStr);
  const rounds = Math.floor(fullDistance / range);
  const step = fullDistance % range;
  const diff = direction === 'R' ? step : -step;
  return { diff, rounds };
  
}

function solve1() {
  let count = 0;
  let num = initialNumber;
  for (const line of data) {
    num = ( num + turnValue(line).diff + range ) % range;
    if (num === 0) {
      count++;
    }
  }
  return count;
}

function solve2() {
  let count = 0;
  let num = initialNumber;
  for (const line of data) {
    const { diff, rounds } = turnValue(line);
    count += rounds;
    const newNum = num + diff;
    if ((newNum <= 0 && num !== 0) || newNum >= range) {
      count++;
    }
    num = ( newNum + range ) % range;
  }
  return count;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
