// Experiment 08: MongoDB CRUD Operations on studentDB.students
// Run with: mongosh --file crud.js
// Or with Atlas: mongosh "<YOUR_ATLAS_CONNECTION_STRING>" --file crud.js

const studentDb = db.getSiblingDB("studentDB");
const students = studentDb.getCollection("students");

const sampleStudents = [
  { rollNo: "2500320230001", name: "Aarav Sharma", age: 19, branch: "ELCE", email: "aarav@example.com" },
  { rollNo: "2500320230002", name: "Priya Verma", age: 21, branch: "CSE", email: "priya@example.com" },
  { rollNo: "2500320230003", name: "Rohan Gupta", age: 20, branch: "ELCE", email: "rohan@example.com" },
  { rollNo: "2500320230004", name: "Ananya Singh", age: 22, branch: "ECE", email: "ananya@example.com" },
  { rollNo: "2500320230005", name: "Kabir Mehta", age: 23, branch: "IT", email: "kabir@example.com" }
];

// Clean up matching sample records so re-running the script stays idempotent
students.deleteMany({ rollNo: { $in: sampleStudents.map((s) => s.rollNo) } });

// 1. CREATE: Insert five student records
print("=== 1. Insert Five Students ===");
const insertResult = students.insertMany(sampleStudents);
printjson(insertResult);

// 2. READ: Find students older than 20
print("\n=== 2. Students Older Than 20 ===");
printjson(students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 3. UPDATE: Update a student's age using $set
print("\n=== 3. Update Aarav Sharma's Age to 21 ===");
const updateResult = students.updateOne(
  { rollNo: "2500320230001" },
  { $set: { age: 21 } }
);
printjson(updateResult);
printjson(students.findOne({ rollNo: "2500320230001" }, { _id: 0 }));

// 4. DELETE: Delete one student
print("\n=== 4. Delete Kabir Mehta ===");
const deleteResult = students.deleteOne({ rollNo: "2500320230005" });
printjson(deleteResult);

// Final collection state
print("\n=== Final Students Collection (4 Records) ===");
printjson(students.find({}, { _id: 0 }).toArray());
