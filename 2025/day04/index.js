import { DIRECTIONS_ALL, getAdjacent } from '../../helpers/getAdjacent.js';
import { readMatrix } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readMatrix();

const locations = data.flat();

function hasPaper(loc) {
  return loc.ch === '@';
}

function canAccess(loc) {
  const adj = getAdjacent(loc, data, DIRECTIONS_ALL);
  return adj.filter(hasPaper).length < 4;
}

timedLog('Preparation');

function solve1() {
  return locations.filter(hasPaper).filter(canAccess).length;
}

function solve2() {
  let count = 0;
  let accessible;
  do {
    accessible = locations.filter(hasPaper).filter(canAccess);
    for (const loc of accessible) {
      loc.ch = '.';
    };
    count += accessible.length;
  } while (accessible.length > 0);
  return count;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
