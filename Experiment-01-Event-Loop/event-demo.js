const EventEmitter = require("events");

// 1. Custom EventEmitter for "greet" and "exit"
const customEmitter = new EventEmitter();

customEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

customEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

customEmitter.emit("greet", "Student");
customEmitter.emit("exit", 0);

// 2. Simulate DOM-like event handling
const buttonEmitter = new EventEmitter();

buttonEmitter.on("click", () => {
  console.log("Listener 1: button clicked");
});

buttonEmitter.on("click", () => {
  console.log("Listener 2: update interface");
});

buttonEmitter.emit("click");

// 3. Visualize the Event Loop
console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
