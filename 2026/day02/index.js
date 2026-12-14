import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const path = 'roygbv';

const data = readLines();

timedLog('Preparation');

function step(src, dest) {
  const srcIndex = path.indexOf(src);
  const destIndex = path.indexOf(dest);
  const distance = destIndex - srcIndex;
  return distance <= 0 ? distance + path.length : distance;
}

function sortProg(posList) {
  return posList.toSorted((a, b) => step('r', b) - step('r', a));
}

function solve1() {
  let lastDistance = 0;
  data.forEach((line) => {
    const posList = line.split('');
    let distance = 0;
    let pos = 'r';
    for (const nextPos of posList) {
      distance += step(pos, nextPos);
      pos = nextPos;
    }
    console.log(distance);
    lastDistance = distance;
  });
  return lastDistance;
}

function solve2() {
  let lastDistance = 0;
  data.forEach((line) => {
    const posList = sortProg(line.split(''));
    console.log(line, posList.join(''));
    let distance = 0;
    let pos = 'r';
    for (const nextPos of posList) {
      distance += step(pos, nextPos);
      pos = nextPos;
    }
    console.log(distance);
    lastDistance = distance;
  });
  return lastDistance;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
