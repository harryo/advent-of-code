import { readBlocks } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';

const data = readBlocks();

const shapes = {};
const counts = {};

const DIM = 3;

const dimArray = new Array(DIM).fill(0).map((_, i) => i);

for (const block of data.slice(0, -1)) {
  const { key, variations, count } = parseShape(block);
  shapes[key] = variations;
  counts[key] = count;
}

const regions = getRegions(data[data.length - 1]);

function parseShape(block) {
  const lines = block.split('\n');
  const key = lines[0].slice(0, -1);
  const matrix = lines.slice(1).map((line) => line.split(''));
  const count = matrix.reduce((acc, row) => acc + row.filter((cell) => cell === '#').length, 0);
  const variations = new Array(8).fill(null).map(() => new Array(DIM).fill(0));
  for (let i = 0; i < DIM; i++) {
    for (let j = 0; j < DIM; j++) {
      if (matrix[i][j] === '#') {
        variations[0][i] += 1 << (DIM - j - 1);
        variations[1][j] += 1 << i;
        variations[2][DIM - i - 1] += 1 << j;
        variations[3][DIM - j - 1] += 1 << (DIM - i - 1);
        variations[4][i] += 1 << j;
        variations[5][j] += 1 << (DIM - i - 1);
        variations[6][DIM - i - 1] += 1 << (DIM - j - 1);
        variations[7][DIM - j - 1] += 1 << i;
      }
    }
  }
  return { key, variations, count };
}

function getRegions(block) {
  const lines = block.split('\n');
  const regEx = /(\d+)x(\d+):\s+([\d\s]+)/;
  return lines.map((line) => {
    const match = line.match(regEx);
    const width = Number(match[1]);
    const height = Number(match[2]);
    const shapeKeys = match[3].trim().split(/\s+/).map(Number);
    const shapesInRegion = shapeKeys.flatMap((key, idx) => new Array(key).fill(idx));
    const maxRow = height - DIM + 1;
    const maxCol = width - DIM + 1;
    const maxIndex = maxRow * maxCol;
    return {
      width, height, maxRow, maxCol, maxIndex, shapeKeys, shapesInRegion,
    };
  });
}

function tryShapesPlacement(region, gridString, lastShapeKey, lastStartIndex, shapeIdx = 0) {
  const {
    height, width, maxCol, maxIndex, shapesInRegion,
  } = region;
  if (shapeIdx >= shapesInRegion.length) {
    return 1;
  }
  const emptyDiagram = Array.from({ length: height }, () => '.'.repeat(width));
  const grid = gridString.split(',').map(Number);
  const shapeKey = shapesInRegion[shapeIdx];
  const nextStartIndex = shapeKey === lastShapeKey ? lastStartIndex + 1 : 0;
  for (let index = nextStartIndex; index < maxIndex; index++) {
    const r = Math.floor(index / maxCol);
    const c = index % maxCol;
    const nShift = width - DIM - c;
    const variations = shapes[shapeKey];
    for (const variation of variations) {
      const canPlace = dimArray.every((i) => {
        const shapeRow = variation[i] << nShift;
        return (grid[r + i] & shapeRow) === 0;
      });
      if (canPlace) {
        const newGrid = grid.slice();
        const diagram = emptyDiagram.slice();
        for (let i = 0; i < DIM; i++) {
          const shapeRow = variation[i] << nShift;
          diagram[r + i] = shapeRow.toString(2).padStart(width, '.').replace(/0/g, '.').replace(/1/g, '#');
          newGrid[r + i] |= shapeRow;
        }
        const result = tryShapesPlacement(region, newGrid.join(','), shapeKey, index, shapeIdx + 1);
        if (result === 1) {
          // console.log([`${shapeIdx} - ${shapeKey}`, ...diagram].join('\n'));
          return 1;
        }
      }
    }
  }
  return 0;
}

function fillRegion(region) {
  const { height, width, shapesInRegion } = region;
  const totalCount = shapesInRegion.reduce((acc, key) => acc + counts[key], 0);
  console.log('Filling region of size', region.width, 'x', region.height, 'with shapes count', totalCount);
  const perc = (totalCount / (height * width)) * 100;
  console.log(`Total filled area: ${totalCount} (${perc.toFixed(2)}%)`);
  if (totalCount > height * width) {
    console.log('Region cannot be filled due to size mismatch');
    return 0;
  }
  return 1;
  const grid = new Array(height).fill(0);
  const result = tryShapesPlacement(region, grid.join(','), -1, -1);
  console.log('Result:', result);
  return result;
}

timedLog('Preparation');

function solve1() {
  return regions.reduce((acc, region) => acc + fillRegion(region), 0);
}

function solve2() {
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', solve2());
