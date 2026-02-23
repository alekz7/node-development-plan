/**
 * 4-diagnostics/inspector-demo.js
 * 
 * Objective: Demonstrate the built-in Inspector module for runtime diagnostics.
 * 
 * Key Takeaways:
 * 1. The 'inspector' module allows programmatically interacting with the V8 inspector.
 * 2. We can take heap snapshots or start/stop CPU profiling from within the code.
 */

const inspector = require('inspector');
const fs = require('fs');

console.log('Inspector demo started.');

function takeHeapSnapshot() {
  const session = new inspector.Session();
  session.connect();

  console.log('Taking heap snapshot...');
  
  let data = '';
  session.on('HeapProfiler.addHeapSnapshotChunk', (m) => {
    data += m.params.chunk;
  });

  session.post('HeapProfiler.takeHeapSnapshot', null, (err) => {
    if (err) {
      console.error('Error taking snapshot:', err);
    } else {
      const filename = `snapshot-${Date.now()}.heapsnapshot`;
      fs.writeFileSync(filename, data);
      console.log(`Snapshot saved to ${filename}`);
      console.log('You can load this file in Chrome DevTools (Memory tab -> Load).');
    }
    session.disconnect();
  });
}

// Take a snapshot after 2 seconds
setTimeout(takeHeapSnapshot, 2000);
