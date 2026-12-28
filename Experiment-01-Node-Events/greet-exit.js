/**
 * Experiment 1.1: Custom EventEmitter ("greet" and "exit")
 *
 * Demonstrates how to create a custom class extending Node.js EventEmitter,
 * register event listeners using .on() and .once(), pass data with events,
 * and trigger them using .emit().
 */

const EventEmitter = require("events");

// Create a custom EventEmitter class for application lifecycle events
class AppEmitter extends EventEmitter {}

// Instantiate the custom emitter
const appEvents = new AppEmitter();

// Register a listener for the "greet" event (runs every time it is emitted)
appEvents.on("greet", (name, role = "Student") => {
  console.log(`[greet] Hello, ${name}! Welcome to the Node.js Events practical (${role}).`);
});

// Register a one-time listener for the "exit" event using .once()
// Using .once() ensures cleanup/goodbye runs only a single time
appEvents.once("exit", (code = 0) => {
  console.log(`[exit] Application is shutting down gracefully with exit code: ${code}`);
  console.log("[exit] Goodbye!");
});

// Trigger the "greet" event with arguments
console.log("--- Triggering 'greet' events ---");
appEvents.emit("greet", "Aarav", "B.Tech CSE");
appEvents.emit("greet", "Neha");

// Trigger the "exit" event
console.log("\n--- Triggering 'exit' event ---");
appEvents.emit("exit", 0);

// Emitting "exit" a second time will NOT invoke the .once() listener again
console.log("\n--- Attempting to trigger 'exit' a second time ---");
appEvents.emit("exit", 1);
console.log("Done. Notice the 'exit' listener ran only once.");
