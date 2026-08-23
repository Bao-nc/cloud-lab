const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

// ===============================
// LOAD ENVIRONMENT VARIABLES
// ===============================

const envPath = path.resolve(__dirname, "../mern-demo/.env");

require("dotenv").config({
  path: envPath
});

// ===============================
// CHECK ENV
// ===============================

console.log("ENV file:", envPath);

if (!process.env.MONGODB_URI) {
  console.error("❌ Không tìm thấy MONGODB_URI trong file .env");
  console.error("Hãy kiểm tra file:");
  console.error(envPath);
  process.exit(1);
}

const PORT = process.env.PORT || 5000;

// ===============================
// IMPORT MODEL
// ===============================

const Student = require("../models/Student");

// ===============================
// CREATE EXPRESS APP
// ===============================

const app = express();

app.use(express.json());

// ===============================
// TEST ROUTE
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "Cloud Lab Server đang chạy",
    status: "OK"
  });
});

// ===============================
// POST: TẠO SINH VIÊN
// ===============================

app.post("/api/students", async (req, res) => {
  try {
    const student = new Student(req.body);

    const savedStudent = await student.save();

    res.status(201).json(savedStudent);
  } catch (error) {
    console.error("❌ Lỗi tạo sinh viên:", error);

    res.status(400).json({
      message: "Không thể tạo sinh viên",
      error: error.message
    });
  }
});

// ===============================
// GET: LẤY DANH SÁCH SINH VIÊN
// ===============================

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);
  } catch (error) {
    console.error("❌ Lỗi lấy danh sách sinh viên:", error);

    res.status(500).json({
      message: "Không thể lấy danh sách sinh viên",
      error: error.message
    });
  }
});

// ===============================
// GET: LẤY 1 SINH VIÊN THEO ID
// ===============================

app.get("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên"
      });
    }

    res.status(200).json(student);
  } catch (error) {
    console.error("❌ Lỗi tìm sinh viên:", error);

    res.status(400).json({
      message: "ID sinh viên không hợp lệ",
      error: error.message
    });
  }
});

// ===============================
// DELETE: XÓA SINH VIÊN
// ===============================

app.delete("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên"
      });
    }

    res.status(200).json({
      message: "Xóa sinh viên thành công",
      student
    });
  } catch (error) {
    console.error("❌ Lỗi xóa sinh viên:", error);

    res.status(400).json({
      message: "Không thể xóa sinh viên",
      error: error.message
    });
  }
});

// ===============================
// PUT: CẬP NHẬT SINH VIÊN
// ===============================

app.put("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên"
      });
    }

    res.status(200).json(student);
  } catch (error) {
    console.error("❌ Lỗi cập nhật sinh viên:", error);

    res.status(400).json({
      message: "Không thể cập nhật sinh viên",
      error: error.message
    });
  }
});

// ===============================
// CONNECT MONGODB
// ===============================

async function startServer() {
  try {
    console.log("🔄 Đang kết nối MongoDB...");

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`🌐 http://localhost:${PORT}`);
      console.log(`📚 API: http://localhost:${PORT}/api/students`);
    });

  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error(error.message);

    process.exit(1);
  }
}

// ===============================
// START
// ===============================

startServer();