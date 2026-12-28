const test = require("node:test");
const assert = require("node:assert/strict");
const EventEmitter = require("node:events");

test("EventEmitter passes multiple arguments and .once() removes listener after firing", () => {
  const emitter = new EventEmitter();
  const received = [];
  let exitCount = 0;

  emitter.on("greet", (name, role) => received.push(`${name}:${role}`));
  emitter.once("exit", () => exitCount++);

  emitter.emit("greet", "Aarav", "CSE");
  emitter.emit("greet", "Priya", "IT");
  emitter.emit("exit");
  emitter.emit("exit");

  assert.deepEqual(received, ["Aarav:CSE", "Priya:IT"]);
  assert.equal(exitCount, 1);
  assert.equal(emitter.listenerCount("exit"), 0);
});
