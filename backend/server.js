const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const student = require("./model/Student");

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

app.get("/api/students", (req, res) => {
  res.status(200).json({
    message: "Students fatched successfully",
    data: students,
  });
});

app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log(id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }

  res.status(200).json({
    message: "Student fetched successfully",
    data: student,
  });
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

    const saveStudent = await newStudent.save();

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

app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }

  const { name, course } = req.body;

  if (!name || !course) {
    return res.status(400).json({
      message: "Name and course are required",
    });
  }

  student.name = name;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully",
    data: student,
  });
});

app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }

  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully",
    data: deletedStudent[0],
  });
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
