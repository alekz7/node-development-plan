/**
 * 2-concurrency-vs-parallelism/worker-threads-demo.js
 * 
 * Objective: Demonstrate True Parallelism using worker_threads for CPU-bound tasks.
 * 
 * Key Takeaways:
 * 1. CPU-bound tasks block the Event Loop if run on the main thread.
 * 2. Worker Threads allow offloading heavy computation to separate threads,
 *    achieving true multi-core execution (Parallelism).
 */

const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  function runWorker(n) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData: n });
      worker.on('message', resolve);
      worker.on('error', reject);
    });
  }

  async function main() {
    console.log('Starting CPU-heavy tasks in parallel...');
    console.time('Parallelism Total Time');

    // Spawning workers to calculate heavy tasks on separate threads
    await Promise.all([
      runWorker(40),
      runWorker(40)
    ]);

    console.timeEnd('Parallelism Total Time');
    console.log('Main thread remained responsive throughout the calculation.');
  }

  main();

} else {
  // Worker Thread logic: CPU-bound operation (Fibonacci)
  function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }

  const result = fibonacci(workerData);
  parentPort.postMessage(result);
}
