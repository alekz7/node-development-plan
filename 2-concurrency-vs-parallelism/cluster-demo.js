/**
 * 2-concurrency-vs-parallelism/cluster-demo.js
 *
 * Objective: Demonstrate Horizontal Scaling with the cluster module.
 *
 * Key Takeaways:
 * 1. The cluster module allows spawning multiple Node.js processes.
 * 2. Each worker has its own memory space and Event Loop.
 * 3. The master process can load balance incoming requests among workers.
 */

const cluster = require("cluster");
const http = require("http");
const os = require("os");

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;
  console.log(
    `Master process ${process.pid} is running. Spawning ${numCPUs} workers...`,
  );

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Reviving...`);
    cluster.fork();
  });
} else {
  // Workers can share any TCP connection
  // In this case, it is an HTTP server
  http
    .createServer((req, res) => {
      res.writeHead(200);
      res.end(`Hello from Worker ${process.pid}`);
    })
    .listen(8000);

  console.log(`Worker ${process.pid} started.`);
}
