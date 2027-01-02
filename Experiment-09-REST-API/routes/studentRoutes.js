import express from "express";
import mongoose from "mongoose";
import { Student } from "../models/Student.js";

const router = express.Router();

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function pickStudentFields(body = {}) {
  const fields = {};
  if (body.name !== undefined) fields.name = body.name;
  if (body.age !== undefined) fields.age = body.age;
  if (body.rollNo !== undefined) fields.rollNo = body.rollNo;
  if (body.branch !== undefined) fields.branch = body.branch;
  if (body.email !== undefined) fields.email = body.email;
  return fields;
}

// POST /students - Create a new student
router.post("/", async (req, res, next) => {
  try {
    const student = await Student.create(pickStudentFields(req.body));
    return res.status(201).json(student);
  } catch (error) {
    return next(error);
  }
});

// GET /students - Fetch all students
router.get("/", async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
});

// GET /students/:id - Fetch a single student by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
});

// PUT /students/:id - Update a student by ID
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }

    const updates = pickStudentFields(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "Provide at least one field to update" });
    }

    const student = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
});

// DELETE /students/:id - Delete a student by ID
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json({
      message: "Student deleted successfully",
      student: deletedStudent
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
