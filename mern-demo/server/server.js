const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("../models/Student");

const app = express();
app.use(cors());
app.use(express.json());

// POST: Tạo sinh viên
app.post("/api/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();

    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({
      message: "Không thể tạo sinh viên",
      error: error.message
    });
  }
});
// PUT: Cập nhật sinh viên
app.put("/api/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên"
      });
    }

    res.json(updatedStudent);
  } catch (error) {
    res.status(400).json({
      message: "Không thể cập nhật sinh viên",
      error: error.message
    });
  }
});

// DELETE: Xóa sinh viên
app.delete("/api/students/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(
      req.params.id
    );

    if (!deletedStudent) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên"
      });
    }

    res.json({
      message: "Xóa sinh viên thành công",
      student: deletedStudent
    });
  } catch (error) {
    res.status(400).json({
      message: "Không thể xóa sinh viên",
      error: error.message
    });
  }
});
// GET: Lấy danh sách sinh viên
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: "Không thể lấy danh sách sinh viên",
      error: error.message
    });
  }
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error(error);
  });