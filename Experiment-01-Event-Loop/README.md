# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
```bash
npm install
node event-demo.js
```

## Result
Successfully demonstrated custom event emission (`greet`, `exit`), DOM-like multiple listeners (`click`), and the Node.js event loop execution order (`Synchronous` -> `process.nextTick` -> `setTimeout` / `setImmediate`).
