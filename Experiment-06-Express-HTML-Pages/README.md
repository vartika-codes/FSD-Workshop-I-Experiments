# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module.

## Steps to Run
```bash
npm install
node server.js
```
Visit in browser:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
- `http://localhost:3000/services` (returns `404 Page not found`)

## Result
Successfully served separate HTML pages using Express.js and `fs/promises`, with a 404 handler for unknown routes.
