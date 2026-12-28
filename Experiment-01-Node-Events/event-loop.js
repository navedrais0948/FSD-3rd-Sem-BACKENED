/**
 * Experiment 1.3: Visualizing the Node.js Event Loop
 *
 * Demonstrates the execution order of:
 * 1. Synchronous code (Call Stack)
 * 2. process.nextTick() (nextTick microtask queue — runs before Promises & timers)
 * 3. Promise.resolve().then() (Promise microtask queue)
 * 4. setTimeout(..., 0) (Timers phase)
 * 5. setImmediate(...) (Check phase)
 *
 * Also demonstrates timers vs setImmediate INSIDE an I/O callback (fs.readFile),
 * where setImmediate is guaranteed to execute BEFORE setTimeout(..., 0).
 */

const fs = require("fs");

console.log("1. [Sync] Start of script");

// Scheduled in the Timers phase
setTimeout(() => {
  console.log("5. [setTimeout 0ms] Timers phase callback (top-level)");
}, 0);

// Scheduled in the Check phase
setImmediate(() => {
  console.log("6. [setImmediate] Check phase callback (top-level)");
});

// Scheduled in the Promise microtask queue (runs after nextTick, before event loop phases)
Promise.resolve().then(() => {
  console.log("4. [Promise.then] Promise microtask queue");
});

// Scheduled in the nextTick queue (highest priority after current synchronous code)
process.nextTick(() => {
  console.log("3. [process.nextTick] Runs immediately after sync code, before Promises");
});

console.log("2. [Sync] End of script");

// Inside an I/O callback (Poll phase), setImmediate ALWAYS runs before setTimeout(0)
fs.readFile(__filename, () => {
  console.log("\n--- Inside fs.readFile I/O callback (Poll phase) ---");

  setTimeout(() => {
    console.log("D. [I/O -> setTimeout 0ms] Executed in next Timers phase");
  }, 0);

  setImmediate(() => {
    console.log("C. [I/O -> setImmediate] Executed immediately in Check phase");
  });

  Promise.resolve().then(() => {
    console.log("B. [I/O -> Promise.then] Microtask inside I/O callback");
  });

  process.nextTick(() => {
    console.log("A. [I/O -> process.nextTick] Highest priority inside I/O callback");
  });
});

/*
 * Note on top-level order:
 * At the top level (outside I/O), the order between setTimeout(..., 0) and
 * setImmediate() is non-deterministic because it depends on process startup timing.
 * Inside an I/O callback (like fs.readFile), setImmediate ALWAYS runs before setTimeout(0).
 */
