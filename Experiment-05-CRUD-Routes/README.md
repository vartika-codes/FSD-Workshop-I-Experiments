# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module.

## Steps to Run
```bash
npm install
node server.js
```
Test endpoints in Postman on `http://localhost:3000`:
- `GET /students`
- `POST /students` with JSON `{"name":"Diya","age":21}`
- `PUT /students/{id}` with JSON `{"name":"Diya Sharma","age":22}`
- `DELETE /students/{id}`

## Result
Successfully implemented in-memory CRUD routing using the built-in Node.js `http` module.
