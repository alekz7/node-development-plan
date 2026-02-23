/**
 * 3-performance-profiling/memory-leak.js
 * 
 * Objective: Demonstrate a simple memory leak and how to observe it.
 * 
 * Key Takeaways:
 * 1. Memory leaks occur when objects are no longer needed but are still referenced.
 * 2. process.memoryUsage() provides insights into Heap and RSS growth.
 * 3. Use `node --inspect memory-leak.js` and Chrome DevTools to take Heap Snapshots.
 */

const leakingArray = [];

function createLeak() {
  // Simulating a leak by pushing large strings into a global array
  const data = new Array(10000).fill('memory leak demonstration string').join('');
  leakingArray.push(data);
  
  const usage = process.memoryUsage();
  console.log(`Heap Used: ${(usage.heapUsed / 1024 / 1024).toFixed(2)} MB | RSS: ${(usage.rss / 1024 / 1024).toFixed(2)} MB`);
}

console.log('Starting memory leak simulation... (Press Ctrl+C to stop)');
console.log('To profile, run: node --inspect 3-performance-profiling/memory-leak.js');

// Run the leak every 500ms
setInterval(createLeak, 500);

/**
 * HOW TO ANALYZE THIS:
 * 1. Run the script with `node --inspect 3-performance-profiling/memory-leak.js`
 * 2. Open Chrome and go to `chrome://inspect`
 * 3. Click "Open dedicated DevTools for Node"
 * 4. Go to the "Memory" tab and take "Heap Snapshots" over time.
 * 5. Compare snapshots to identify which objects are growing.
 */
