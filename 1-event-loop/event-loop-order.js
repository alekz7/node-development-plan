/**
 * 1-event-loop/event-loop-order.js
 * 
 * Objective: Demonstrate the base execution order of Node.js Event Loop phases.
 * 
 * Key Takeaways:
 * 1. Synchronous code executes first (Call Stack).
 * 2. process.nextTick is a microtask that executes immediately after the current operation.
 * 3. Promise.then is a microtask that executes after nextTick but before Macrotasks (timers).
 * 4. setTimeout/setImmediate are macrotasks (Timers/Check phases).
 */

console.log('1. Start (Synchronous)');

setTimeout(() => {
  console.log('5. setTimeout (Macrotask - Timers Phase)');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate (Macrotask - Check Phase)');
});

process.nextTick(() => {
  console.log('2. process.nextTick (Microtask - Highest Priority)');
});

Promise.resolve().then(() => {
  console.log('3. Promise.then (Microtask - High Priority)');
});

console.log('4. End (Synchronous)');
