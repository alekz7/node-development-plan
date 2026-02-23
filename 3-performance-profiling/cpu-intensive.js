/**
 * 3-performance-profiling/cpu-intensive.js
 * 
 * Objective: Demonstrate the impact of CPU-intensive operations on the Event Loop.
 * 
 * Key Takeaways:
 * 1. Synchronous, heavy CPU tasks block the single-threaded Event Loop.
 * 2. This prevents I/O tasks or timers from executing until the calculation is complete.
 * 3. We can measure execution time using console.time() and identify bottlenecks.
 */

function blockEventLoop(durationMs) {
  console.log(`Blocking event loop for ${durationMs}ms...`);
  const start = Date.now();
  // Intensive loop that does nothing but consume CPU cycles
  while (Date.now() - start < durationMs) {}
  console.log('Event loop unblocked!');
}

console.log('--- Start Execution ---');

// Schedule a timer that should execute in 100ms
setTimeout(() => {
  console.log('Timer executed! (This should have taken ~100ms)');
}, 100);

// Perform a blocking operation for 2 seconds
console.time('Blocking Operation');
blockEventLoop(2000);
console.timeEnd('Blocking Operation');

console.log('--- End Execution ---');

/**
 * OBSERVATION: 
 * Notice that the "Timer executed!" message only appears AFTER 
 * the blocking operation is finished, even though it was scheduled for 100ms.
 * This is because the Event Loop was blocked and couldn't process the timer queue.
 */
