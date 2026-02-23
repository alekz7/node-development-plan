/**
 * 1-event-loop/microtask-vs-macrotask.js
 * 
 * Objective: Show the difference and priority between Microtasks and Macrotasks.
 * 
 * Key Takeaways:
 * 1. Microtask queue (process.nextTick, Promises) is cleared before the Event Loop moves to the next phase.
 * 2. This includes microtasks scheduled within a Macrotask.
 */

console.log('--- Start Main Execution ---');

setTimeout(() => {
  console.log('Macrotask: Timeout 1');
  Promise.resolve().then(() => console.log('  Microtask inside Timeout 1 (executes before Timeout 2)'));
}, 0);

setTimeout(() => {
  console.log('Macrotask: Timeout 2');
}, 0);

process.nextTick(() => {
  console.log('Microtask: NextTick 1');
});

Promise.resolve().then(() => {
  console.log('Microtask: Promise 1');
});

console.log('--- End Main Execution ---');
