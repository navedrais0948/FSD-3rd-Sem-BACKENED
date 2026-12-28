/**
 * Experiment 1.2: Simulating DOM-like Event Handling in Node.js
 *
 * Browsers have DOM events like "click", "input", and "submit" with
 * addEventListener() / removeEventListener() / dispatchEvent().
 * Node.js does not have a browser DOM, so this program simulates a simple
 * button/input/form element model using Node's built-in `events` module.
 */

const EventEmitter = require("events");

// A lightweight DOM-like Element class backed by EventEmitter
class MockElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName;
    this.id = id;
    this.value = "";
  }

  // DOM-style alias for adding a listener
  addEventListener(eventName, handler) {
    this.on(eventName, handler);
  }

  // DOM-style alias for removing a listener
  removeEventListener(eventName, handler) {
    this.off(eventName, handler);
  }

  // DOM-style method to fire an event with an event object
  dispatchEvent(eventName, detail = {}) {
    const eventObject = {
      type: eventName,
      target: { tagName: this.tagName, id: this.id, value: this.value },
      timestamp: new Date().toISOString(),
      detail,
    };
    this.emit(eventName, eventObject);
  }
}

// Create simulated DOM elements
const nameInput = new MockElement("input", "student-name");
const submitButton = new MockElement("button", "submit-btn");

// Listener for typing into the input box
function handleInputChange(event) {
  nameInput.value = event.detail.newValue;
  console.log(
    `[${event.type}] #${event.target.id} updated value -> "${nameInput.value}"`
  );
}

// Listener 1 for button click
function handleButtonClick(event) {
  console.log(
    `[${event.type}] #${event.target.id} clicked! Current input: "${nameInput.value}"`
  );
}

// Listener 2 for button click (demonstrates multiple listeners on the same event)
function logAnalytics(event) {
  console.log(
    `[analytics] Recorded '${event.type}' on <${event.target.tagName} id="${event.target.id}"> at ${event.timestamp}`
  );
}

// Attach listeners (like DOM addEventListener)
if (require.main === module) {
  nameInput.addEventListener("change", handleInputChange);
  submitButton.addEventListener("click", handleButtonClick);
  submitButton.addEventListener("click", logAnalytics);

  console.log("--- Simulating User Interactions ---");

  // 1. User types into input field
  nameInput.dispatchEvent("change", { newValue: "Riya Sharma" });

  // 2. User clicks the submit button
  submitButton.dispatchEvent("click");

  // 3. Remove the analytics listener (like DOM removeEventListener)
  console.log("\n--- Removing analytics listener and clicking again ---");
  submitButton.removeEventListener("click", logAnalytics);
  submitButton.dispatchEvent("click");
}

// Export MockElement so unit tests can verify listener behavior directly
module.exports = { MockElement };
