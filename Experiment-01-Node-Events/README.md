# Experiment 1: Node.js Events

## Aim
To understand and implement event-driven programming in Node.js using the built-in `events` module by:
1. Creating a custom `EventEmitter` that triggers `greet` and `exit` events.
2. Simulating DOM-like event handling (`addEventListener`, `removeEventListener`, `dispatchEvent`).
3. Visualizing the Node.js event loop execution order using `setTimeout`, `setImmediate`, `Promise.then`, and `process.nextTick`.

## Theory
Node.js is built on an **event-driven, non-blocking I/O architecture**:
- **`EventEmitter`**: Provided by the built-in `events` module. Listeners are registered with `.on()` (runs on every emit) or `.once()` (runs only once) and triggered with `.emit()`. Listeners can be removed using `.off()`.
- **DOM-like Events**: Unlike browsers, Node.js has no DOM. However, objects extending `EventEmitter` can mirror browser methods (`addEventListener`, `removeEventListener`, `dispatchEvent`) with structured event objects.
- **`Event Loop Phases`**: Synchronous code runs first on the call stack. Next, microtask queues execute (`process.nextTick` before `Promise.then`), followed by event loop phases such as **Timers** (`setTimeout`), **Poll** (I/O callbacks like `fs.readFile`), and **Check** (`setImmediate`). Inside an I/O callback, `setImmediate` always runs before `setTimeout(0)`.

```text
   ┌───────────────────────────┐
┌─>│           timers          │  <- setTimeout / setInterval
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           poll            │  <- fs.readFile / I/O callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           check           │  <- setImmediate
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤      close callbacks      │
   └───────────────────────────┘
   (process.nextTick -> Promise.then drain between every phase)
```

> **Troubleshooting:** On top-level code (outside I/O), `setTimeout(fn, 0)` vs `setImmediate(fn)` order can vary slightly depending on OS timer resolution. Always place them inside an I/O callback (like `fs.readFile`) when testing guaranteed ordering.

## Procedure
1. Open a terminal inside `Experiment-01-Node-Events/`.
2. Run each program individually or run all three together using `npm start`:
   ```bash
   node greet-exit.js
   node dom-events.js
   node event-loop.js
   # Or run all three:
   npm start
   ```
   Available `package.json` scripts: `npm run greet`, `npm run dom`, `npm run loop`, `npm start`.
3. Observe how `.once()` limits `exit` to a single execution, how `removeEventListener` stops the analytics callback, and how callbacks execute in the event loop.

## Code
- [greet-exit.js](./greet-exit.js) — Custom `AppEmitter` extending `EventEmitter` for `greet` and `exit`.
- [dom-events.js](./dom-events.js) — `MockElement` class simulating DOM event listeners on input and button elements.
- [event-loop.js](./event-loop.js) — Demonstrates `process.nextTick`, `Promise.then`, `setTimeout(..., 0)`, and `setImmediate` at top level and inside `fs.readFile`.

## Output (Verified on Node.js v24.13.1)
```text
--- Triggering 'greet' events ---
[greet] Hello, Aarav! Welcome to the Node.js Events practical (B.Tech CSE).
[greet] Hello, Neha! Welcome to the Node.js Events practical (Student).

--- Triggering 'exit' event ---
[exit] Application is shutting down gracefully with exit code: 0
[exit] Goodbye!

--- Attempting to trigger 'exit' a second time ---
Done. Notice the 'exit' listener ran only once.

--- Simulating User Interactions ---
[change] #student-name updated value -> "Riya Sharma"
[click] #submit-btn clicked! Current input: "Riya Sharma"
[analytics] Recorded 'click' on <button id="submit-btn"> at <ISO timestamp>

--- Removing analytics listener and clicking again ---
[click] #submit-btn clicked! Current input: "Riya Sharma"

1. [Sync] Start of script
2. [Sync] End of script
3. [process.nextTick] Runs immediately after sync code, before Promises
4. [Promise.then] Promise microtask queue
5. [setTimeout 0ms] Timers phase callback (top-level)
6. [setImmediate] Check phase callback (top-level)

--- Inside fs.readFile I/O callback (Poll phase) ---
A. [I/O -> process.nextTick] Highest priority inside I/O callback
B. [I/O -> Promise.then] Microtask inside I/O callback
C. [I/O -> setImmediate] Executed immediately in Check phase
D. [I/O -> setTimeout 0ms] Executed in next Timers phase
```

## Result
All three Node.js event programs executed successfully without errors, demonstrating custom `EventEmitter` usage, DOM-like event simulation, and the priority order of microtasks and event loop phases.
