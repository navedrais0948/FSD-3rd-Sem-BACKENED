const test = require("node:test");
const assert = require("node:assert/strict");
const { MockElement } = require("../dom-events");

test("MockElement supports addEventListener, dispatchEvent, and removeEventListener", () => {
  const button = new MockElement("button", "save-btn");
  const received = [];

  function onClick(event) {
    received.push(event);
  }

  button.addEventListener("click", onClick);
  button.dispatchEvent("click", { label: "Save" });

  assert.equal(received.length, 1);
  assert.equal(received[0].type, "click");
  assert.equal(received[0].target.id, "save-btn");
  assert.equal(received[0].detail.label, "Save");
  assert.ok(received[0].timestamp);

  button.removeEventListener("click", onClick);
  button.dispatchEvent("click", { label: "Save again" });
  assert.equal(received.length, 1);
});
