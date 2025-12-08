import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readLines();

const MAX = data.length < 100 ? 10 : 1000; 

function makeJBoxes(line, i) {
  const [x,y,z] = line.split(',').map(Number);
  return { x, y, z, i, group: i };
}

function getDistance(a, b) {
  return Math.hypot(
    a.x - b.x,
    a.y - b.y,
    a.z - b.z
  );
}

const jBoxes = data.map(makeJBoxes);

const distances = [];
for (let i = 0; i < jBoxes.length - 1; i++) {
  for (let j = i + 1; j < jBoxes.length; j++) {
    distances.push({
      a: jBoxes[i],
      b: jBoxes[j],
      distance: getDistance(jBoxes[i], jBoxes[j])
    });
  }
}
distances.sort((a, b) => a.distance - b.distance);

// A group is identified by the lowest index in the group

function groupBoxes(a, b) {
  if (a.group !== b.group) {
    const lowerGroup = Math.min(a.group, b.group);
    const higherGroup = Math.max(a.group, b.group);
    for (const box of jBoxes) {
      if (box.group === higherGroup) {
        box.group = lowerGroup;
      }
    }
  }
  return jBoxes.every(box => box.group === 0);
}

timedLog('Preparation');

function getGroups(show) {
  const groups = {};
  for (const box of jBoxes) {
    groups[box.group] = (groups[box.group] || 0) + 1;
  }
  return groups;
}

function solve1() {
  for(let i = 0; i < MAX; i++) {
    const { a,b } = distances[i];
    groupBoxes(a, b);
  }
  const groups = getGroups();
  const sizes = Object.values(groups).sort((a,b) => b - a);
  return sizes.slice(0,3).reduce((a,b) => a * b, 1);
}

function solve2() {
  let finalBoxes;
  for(let i = 0; i < distances.length; i++) {
    const { a,b } = distances[i];
    if (groupBoxes(a, b)) {
      finalBoxes = [a,b ];
      break;
    };
  }
  console.log(finalBoxes);
  return finalBoxes.reduce((sum, box) => sum * box.x, 1);
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
