# Node.js Core Lab

Objective: This repository was created to deepen my understanding of Node.js core subsystems beyond basic async usage. It focuses on event loop internals, concurrency vs parallelism, and Node.js performance diagnostics.

This work addresses feedback related to:
- Concurrency vs Parallelism confusion
- Limited depth in Node.js core subsystems
- No prior evidence of diagnostics or profiling experience

## 1. Event Loop Exploration
**Folder: 1-event-loop/**

Topics Covered:
- Call stack and task queues
- Microtasks vs macrotasks
- process.nextTick
- setImmediate
- Timers phase behavior

Demonstrations:
- **event-loop-order.js**: Shows execution order experiments.
- **microtask-vs-macrotask.js**: Shows microtask queue priority over macrotask queue.

Learning Outcome:
I can now clearly explain:
- Event loop phases
- Why Promise callbacks execute before timers
- How Node schedules asynchronous operations

## 2. Concurrency vs Parallelism
**Folder: 2-concurrency-vs-parallelism/**

**Concurrency Demonstration**
- **concurrency-demo.js**: Uses `Promise.all` for I/O-bound tasks. Demonstrates how multiple asynchronous operations are handled concurrently by the Event Loop.

**Parallelism Demonstration**
- **worker-threads-demo.js**: Uses `worker_threads` for heavy CPU-bound tasks. Shows how heavy computation is offloaded to separate threads, maintaining main-thread responsiveness.
- **cluster-demo.js**: Uses the `cluster` module to scale the application horizontally by spawning multiple Node.js processes.

Learning Outcome:
I can now:
- Clearly distinguish between concurrency (single-threaded async) and parallelism (multi-core execution).
- Implement multi-threaded logic with `worker_threads`.
- Scale applications across CPU cores with the `cluster` module.

## 3. Performance & Profiling
**Folder: 3-performance-profiling/**

**CPU Profiling**
- **cpu-intensive.js**: Simulates a heavy CPU-bound task that blocks the Event Loop. Demonstrates the impact on responsiveness (timers being delayed).

**Memory Profiling**
- **memory-leak.js**: Creates an intentional memory leak. Shows how to use `process.memoryUsage()` and suggests profiling with `--inspect` and Chrome DevTools.

Learning Outcome:
I can now:
- Detect blocking operations and understand their impact on the Event Loop.
- Identify memory leaks and analyze heap growth over time.
- Use `node --inspect` for real-time memory and CPU analysis.

## 4. Diagnostics & Runtime Metrics
**Folder: 4-diagnostics/**

**Demonstrations**
- **process-metrics.js**: Programmatically logs and monitors real-time process metrics like CPU usage, memory (RSS, Heap), and uptime.
- **inspector-demo.js**: Shows how to use the built-in `inspector` module to take a heap snapshot from within the code.

Learning Outcome:
I can now:
- Access and interpret runtime metrics for monitoring.
- Programmatically manage diagnostics (like heap snapshots).
- Understand the difference between RSS, Heap Total, and Heap Used.

## Key Technical Takeaways

1.  **Event Loop Mastery**: Deep understanding of how Node.js schedules tasks (microtasks vs macrotasks).
2.  **Concurrency vs Parallelism**: Clear distinction between single-threaded async concurrency and multi-core parallelism (Workers/Cluster).
3.  **Performance Tooling**: Practical experience in detecting blocking operations and memory leaks.
4.  **Runtime Diagnostics**: Ability to monitor and analyze Node.js process internals.

## Development Justification (For Review Submission)

To strengthen my Node.js core knowledge, I created this laboratory repository to explore the internals of the Node runtime, specifically focusing on the event loop, concurrency vs parallelism, and performance diagnostics.

Through this hands-on exploration, I developed a deeper understanding of Node.js internals, runtime scheduling, and performance tooling beyond basic async usage. I am now confident in my ability to diagnose performance bottlenecks and scale Node.js applications effectively.
