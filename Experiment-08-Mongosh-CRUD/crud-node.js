import "dotenv/config";
import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

const sampleStudents = [
  { rollNo: "2500320230001", name: "Aarav Sharma", age: 19, branch: "ELCE", email: "aarav@example.com" },
  { rollNo: "2500320230002", name: "Priya Verma", age: 21, branch: "CSE", email: "priya@example.com" },
  { rollNo: "2500320230003", name: "Rohan Gupta", age: 20, branch: "ELCE", email: "rohan@example.com" },
  { rollNo: "2500320230004", name: "Ananya Singh", age: 22, branch: "ECE", email: "ananya@example.com" },
  { rollNo: "2500320230005", name: "Kabir Mehta", age: 23, branch: "IT", email: "kabir@example.com" }
];

async function runCrud() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Clean up matching sample records so re-running stays idempotent
    await students.deleteMany({ rollNo: { $in: sampleStudents.map((s) => s.rollNo) } });

    // 1. CREATE: Insert five student records
    const insertResult = await students.insertMany(sampleStudents);
    console.log("1. Inserted count:", insertResult.insertedCount);

    // 2. READ: Find students older than 20
    const olderThan20 = await students
      .find({ age: { $gt: 20 } }, { projection: { _id: 0 } })
      .toArray();
    console.log("\n2. Students older than 20:", olderThan20);

    // 3. UPDATE: Update a student's age using $set
    const updateResult = await students.updateOne(
      { rollNo: "2500320230001" },
      { $set: { age: 21 } }
    );
    const updatedStudent = await students.findOne(
      { rollNo: "2500320230001" },
      { projection: { _id: 0 } }
    );
    console.log("\n3. Modified count:", updateResult.modifiedCount);
    console.log("Updated student:", updatedStudent);

    // 4. DELETE: Delete one student
    const deleteResult = await students.deleteOne({ rollNo: "2500320230005" });
    console.log("\n4. Deleted count:", deleteResult.deletedCount);

    // Final collection state
    const remaining = await students.find({}, { projection: { _id: 0 } }).toArray();
    console.log("\nFinal students:", remaining);
  } catch (error) {
    console.error("CRUD operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runCrud();
