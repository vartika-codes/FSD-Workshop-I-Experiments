# Experiment 08: MongoDB CRUD Operations Using mongosh

## Aim
On `studentDB.students`, insert five student records, find students older than 20, update a student's age using `$set`, and delete one student.

## Interactive `mongosh` Commands
```javascript
use studentDB

// 1. Insert five student records
db.students.insertMany([
  { rollNo: "2500320230001", name: "Aarav Sharma", age: 19, branch: "ELCE", email: "aarav@example.com" },
  { rollNo: "2500320230002", name: "Priya Verma", age: 21, branch: "CSE", email: "priya@example.com" },
  { rollNo: "2500320230003", name: "Rohan Gupta", age: 20, branch: "ELCE", email: "rohan@example.com" },
  { rollNo: "2500320230004", name: "Ananya Singh", age: 22, branch: "ECE", email: "ananya@example.com" },
  { rollNo: "2500320230005", name: "Kabir Mehta", age: 23, branch: "IT", email: "kabir@example.com" }
])

// 2. Find students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne({ rollNo: "2500320230001" }, { $set: { age: 21 } })

// 4. Delete one student
db.students.deleteOne({ rollNo: "2500320230005" })

// View remaining records
db.students.find()
```

## Steps to Run the Scripts

### Option 1: Using `mongosh`
```bash
mongosh --file crud.js
```

### Option 2: Using Node.js
```bash
npm install
cp .env.example .env   # Optional: update MONGO_URI if using Atlas
npm start
```

## Result
Successfully performed Create (`insertMany`), Read (`find` with `$gt`), Update (`updateOne` with `$set`), and Delete (`deleteOne`) operations on `studentDB.students`.
