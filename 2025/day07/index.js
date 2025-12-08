import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines().map(line => line.split(''));

timedLog('Preparation');

function downward(row, beams, quantum = false) {
  if (row == 0) {
    for (let i = 0; i < data[0].length; i++) {
      beams[i] = data[0][i] === 'S' ? 1 : 0;
    }
    return 0;
  };
  let splits = 0;
  for (let i = 0; i < data[0].length; i++) {
    const cell = data[row][i];
    if (cell !== '^' || beams[i] === 0) {
      continue;
    }
    const nBeams= quantum ? beams[i] : 1;
    splits += nBeams;
    beams[i - 1] = beams[i - 1] + nBeams;
    beams[i] = 0;
    beams[i + 1] = beams[i + 1] + nBeams;
  }
  return splits;
}

function solve(quantum ) {
  let splits = quantum ? 1 : 0;
  const beams = {};
  for (let row = 0; row < data.length; row++) {
    const newSplits = downward(row, beams, quantum);
    if (newSplits > 0) {
      splits += newSplits;
      console.log(row, newSplits, splits);
    }
  }
  return splits;}


function solve1() {
  return solve(false);
}

function solve2() {
  return solve(true); 
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
