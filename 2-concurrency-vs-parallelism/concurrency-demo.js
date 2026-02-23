/**
 * 2-concurrency-vs-parallelism/concurrency-demo.js
 * 
 * Objective: Demonstrate Node.js Concurrency with I/O-bound operations.
 * 
 * Key Takeaways:
 * 1. Concurrency is not Parallelism. Node handles multiple tasks concurrently 
 *    by interleaving their execution using the Event Loop.
 * 2. This is highly efficient for I/O tasks like API calls or database queries.
 */

function simulateIoTask(id, ms) {
  return new Promise((resolve) => {
    console.log(`Task ${id} started (I/O) - will take ${ms}ms`);
    setTimeout(() => {
      console.log(`Task ${id} completed`);
      resolve(id);
    }, ms);
  });
}

async function runConcurrency() {
  console.time('Concurrency Total Time');

  // Promise.all initiates multiple I/O tasks concurrently
  // These are handled by the event loop, not separate threads
  await Promise.all([
    simulateIoTask(1, 1000),
    simulateIoTask(2, 800),
    simulateIoTask(3, 1200)
  ]);

  console.timeEnd('Concurrency Total Time');
  console.log('Result: All I/O tasks completed concurrently in roughly the time of the longest task.');
}

runConcurrency();
