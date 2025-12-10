import { readFile } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readFile();

const tiles = data.split('\n').map(line => {
  const [x, y] = line.split(',').map(Number);
  return { x, y };
});

const allLines = getLines();

const allAreas = getAreas();

function getAreas() {
  const areas = [];
  for (let i = 0; i < tiles.length - 1; i++) {
    const { x } = tiles[i];
    for (let j = i + 1; j < tiles.length; j++) {
      const { y } = tiles[j];
      const left = Math.min(x, tiles[j].x);
      const right = Math.max(x, tiles[j].x);
      const top = Math.min(tiles[i].y, y);
      const bottom = Math.max(tiles[i].y, y);
      const size = (1 + right - left) * (1 + bottom - top);
      areas.push({ left, right, top, bottom, size });
    } 
  }
  areas.sort((a, b) => b.size - a.size);
  return areas;
}

function getLines() {
  const allLines = [];
  let lastPoint = tiles.at(-1);

  for (const point of tiles) {
    allLines.push({ 
      left: Math.min(lastPoint.x, point.x),
      right: Math.max(lastPoint.x, point.x),
      top: Math.min(lastPoint.y, point.y),
      bottom: Math.max(lastPoint.y, point.y),
    });
    lastPoint = point;
  }
  return allLines;
}

function hasOverlap(a1, a2) {
  return !(a1.left >= a2.right || a1.right <= a2.left || a1.top >= a2.bottom || a1.bottom <= a2.top);
}

function noOverlaps(area) {
  return allLines.every(otherArea => !hasOverlap(area, otherArea));
}
 
timedLog('Preparation');

function solve1() {
  return allAreas[0].size;
}

function solve2() {
  const area = allAreas.find(noOverlaps);
  console.log('Found area size:', area.size);
  return area.size;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2().toLocaleString());
