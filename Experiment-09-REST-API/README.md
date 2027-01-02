# Experiment 09: REST API Using Express and MongoDB

## Aim
Create a REST API using Express and MongoDB with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Folder Structure
```text
Experiment-09-REST-API/
├── config/
│   └── db.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Setup & Steps to Run
1. Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/studentDB`) or have a MongoDB Atlas connection string ready.
2. Install dependencies and configure environment variables:
   ```bash
   npm install
   cp .env.example .env
   ```
   Update `MONGO_URI` in `.env` if using MongoDB Atlas.
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API info and available endpoints |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Fetch all students |
| `GET` | `/students/:id` | Fetch a single student by ID |
| `PUT` | `/students/:id` | Update a student record by ID |
| `DELETE` | `/students/:id` | Delete a student record by ID |

## Sample `curl` Requests

### Create a student (`POST /students`)
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":20,"rollNo":"2500320230001","branch":"ELCE","email":"aarav@example.com"}'
```

### Get all students (`GET /students`)
```bash
curl http://localhost:3000/students
```

### Update a student (`PUT /students/:id`)
```bash
curl -X PUT http://localhost:3000/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'
```

### Delete a student (`DELETE /students/:id`)
```bash
curl -X DELETE http://localhost:3000/students/<STUDENT_ID>
```

## Result
Successfully built and structured a CRUD REST API for `studentDB.students` using Express.js and Mongoose with proper validation, HTTP status codes, and error handling.
