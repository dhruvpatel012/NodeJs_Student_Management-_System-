const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const Student = require("./model/Student");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(express.json());

// Data will be reset after server restart
// let students = [
//   {
//     id: 1,
//     name: "Amit",
//     course: "Node.js",
//   },
//   {
//     id: 2,
//     name: "Riya",
//     course: "React.js",
//   },
// ];

app.get("/", (req, res) => {
  res.send("Student Managment System - Backend_Project");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await mongoose.connection.db.collection("test").insertOne({
      message: "My First MongoDB record",
      createdAt: new Date(),
    });

    res.json({
      message: "Dat a inserted successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      total: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Always define this route before the /api/students/:id route. Otherwise, Express may try to match search as an ID.
app.get("/api/students/search", async (req, res) => {
  try {
    const { course } = req.query;

    if (!course) {
      return res.status(400).json({
        success: false,
        message: "Please provide a course query parameter",
      });
    }

    const students = await Student.find({
      course: { $regex: course.trim(), $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.get("/api/students/:id", async (req, res) => {
  try {
    // Get student ID from URL
    const id = req.params.id;

    // Find student by MongoDB ID
    const student = await Student.findById(id);

    // Check student exists or not
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid Student ID",
    });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const { name, email, mobile, course, fees, address } = req.body;

    const newStudent = new Student({
      name,
      email,
      mobile,
      course,
      fees,
      address,
    });

    const savedStudent = await newStudent.save();

    res.status(201).json({
      message: "Student added successfully",
      data: savedStudent,
    });
  } catch (error) {
    res.status(400).json({
      message: "Student insertion failed",
      error: error.message,
    });
  }
});

app.put("/api/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const updatedStudent = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid Student ID",
    });
  }
});

app.get("/about", (req, res) => {
  res.send("Welcome to Student Management System");
});

const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
