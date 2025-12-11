import { readLines } from '../../helpers/readInput/index.js';
import timedLog from '../../helpers/timedLog.js';
import { init } from 'z3-solver';

const { Context } = await init();

const data = readLines();

const MAX_QUEUE_SIZE = 100;

function str2bin(str) {
  return Number.parseInt(str.split('').map(c => c === '#' ? 1 : 0).join(''), 2);
}

function arr2bin(arr, size) {
  return arr.reduce((acc, val) => acc + (1 << (size - val - 1)), 0);
}

const machines = data.map(line => {
  const parts = line.split(' ');
  const target = parts.shift().slice(1,-1);
  const joltages = parts.pop().slice(1,-1).split(',').map(Number);
  const buttons = parts.map(part => part.slice(1,-1).split(',').map(Number));
  return { target, buttons, joltages };
});

function startMachine1(machine) {
  const { target, buttons } = machine;
  const binaryTarget = str2bin(target);
  const binaryButtons = buttons.map(button => arr2bin(button, target.length));
  const initialLights = 0;
  const seen = new Set([initialLights]);
  const queue = [{
      firstButton: 0,
      lights: initialLights,
      history: 0,
  }];
  let i = 0;
  while (queue.length > i) {
    const state = queue[i++];
    const { lights, history, firstButton } = state;
    for (let j = firstButton; j < buttons.length; j++) {
      const button = binaryButtons[j];
      const newLights = lights ^ button;
      if (newLights === binaryTarget) {
        return history + 1;
      }
      if (!seen.has(newLights)) {
        seen.add(newLights);
        queue.push({ firstButton: j, lights: newLights, history: history + 1 });
      }
    }
  }
  return null;
}

async function startMachine2(machine) {
  const { Optimize, Int } = new Context('main');
  const { buttons, joltages } = machine;

  const variables = buttons.map((_, i) => Int.const(`b${i}`));  
  const solver = new Optimize();
  for (let v of variables) {
    solver.add(v.ge(0));
  }

  for (let j = 0; j < joltages.length; j++) {
    let condition = Int.val(0);
    for (let b = 0; b < buttons.length; b++) {
      if (buttons[b].includes(j)) {
        condition = condition.add(variables[b]);
      }
    }
    condition = condition.eq(Int.val(joltages[j]));
    solver.add(condition);
  }

  const sum = variables.reduce((acc, x) => acc.add(x), Int.val(0));
  solver.minimize(sum);

  const result = await solver.check();
  if (result !== 'sat') {
    throw new Error('No solution found');
  }
  const count = Number(solver.model().eval(sum).toString());
  return count;

} 

timedLog('Preparation');

function solve1() {
  const results = machines.map(machine => startMachine1(machine));
  return results.reduce((acc, val) => acc + val, 0);
}

async function solve2() {
  let results = 0;
  for (const machine of machines) {
    results += await startMachine2(machine);
  }
  return results;
}

timedLog('Part 1:', solve1());
timedLog('Part 2:', await solve2());

console.log('---');
