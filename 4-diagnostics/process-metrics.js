/**
 * 4-diagnostics/process-metrics.js
 *
 * Objective: Demonstrate programmatically accessing Node.js process metrics.
 *
 * Key Takeaways:
 * 1. process.cpuUsage() returns user and system CPU time.
 * 2. process.memoryUsage() returns Heap, RSS, and External memory.
 * 3. process.uptime() provides process longevity.
 */

function logMetrics() {
  const memory = process.memoryUsage();
  const cpu = process.cpuUsage();

  console.clear();
  console.log("--- Node.js Process Metrics ---");
  console.log(`Uptime: ${process.uptime().toFixed(2)}s`);
  console.log(`PID: ${process.pid}`);

  console.log("--- Memory Usage ---");
  console.log(
    `RSS: ${(memory.rss / 1024 / 1024).toFixed(2)} MB (Total memory allocated for the process)`,
  );
  console.log(`Heap Total: ${(memory.heapTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Heap Used: ${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(
    `External: ${(memory.external / 1024 / 1024).toFixed(2)} MB (Memory used by C++ objects managed by V8)`,
  );

  console.log("--- CPU Usage ---");
  console.log(`User: ${cpu.user} microseconds`);
  console.log(`System: ${cpu.system} microseconds`);

  console.log("(Press Ctrl+C to stop)");
}

console.log("Starting metrics logger...");
setInterval(logMetrics, 2000);
