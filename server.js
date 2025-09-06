const express = require("express");
const mysql = require("mysql2");
const bodyparser = require("body-parser");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

const port = 3000;
const app = express();
app.use(bodyparser.urlencoded({ extended: true, limit: "50mb" }));
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_app",
});

app.use(express.static(path.join(__dirname, "intisari")));

db.connect((err) => {
  if (err) throw err;
  console.log("Wis konek cuy");
});

app.use(bodyparser.json({ limit: "50mb" }));
app.use(express.static(path.join(__dirname, "intisari")));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(
      __dirname,
      "intisari",
      "assets",
      "images",
      "profiles"
    );
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "teacher-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  },
});

app.post("/login", (req, res) => {
  console.log("Received login request:", req.body); // Log request body
  const { username, password, role } = req.body;
  console.log("Login attempt:", username, password, role); // Debug log

  if (role === "admin") {
    // Admin login
    const query =
      "SELECT id, username, password FROM admin WHERE username = ? AND password = ?";
    db.query(query, [username, password], (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error database" });
      }

      console.log("Query result:", result); // Debug log

      if (result.length > 0) {
        // Set session user ID
        const user = result[0];
        res.json({
          success: true,
          message: "Login berhasil!",
          userId: user.id,
          username: user.username,
          role: "admin",
        });
      } else {
        res.json({ success: false, message: "Username atau password salah" });
      }
    });
  } else if (role === "teacher") {
    // Teacher login from database
    const query =
      "SELECT id, name, username, password FROM teachers WHERE username = ? AND password = ?";
    db.query(query, [username, password], (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error database" });
      }

      if (result.length > 0) {
        const teacher = result[0];
        res.json({
          success: true,
          message: "Login berhasil!",
          userId: teacher.id,
          username: teacher.name,
          role: "teacher",
        });
      } else {
        res.json({ success: false, message: "Username atau password salah" });
      }
    });
  } else {
    res.json({ success: false, message: "Role tidak valid" });
  }
});

// Get all teachers
app.get("/api/teachers", (req, res) => {
  const teacherQuery = "SELECT * FROM teachers ORDER BY name";

  db.query(teacherQuery, (err, teachers) => {
    if (err) {
      console.error("Database error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Error database" });
    }

    const scheduleQuery = "SELECT * FROM teacher_schedules";
    db.query(scheduleQuery, (err, allSchedules) => {
      if (err) {
        console.error("Schedule query error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error database" });
      }

      const schedulesByTeacher = {};
      allSchedules.forEach((schedule) => {
        if (!schedulesByTeacher[schedule.teacher_id]) {
          schedulesByTeacher[schedule.teacher_id] = [];
        }
        schedulesByTeacher[schedule.teacher_id].push(schedule);
      });

      const teachersWithSchedules = teachers.map((teacher) => ({
        ...teacher,
        profilePhoto: teacher.profile_photo || null, // 🔑 alias biar cocok dengan frontend
        schedule: schedulesByTeacher[teacher.id] || [],
      }));
      console.log("Teachers API response:", teachersWithSchedules);

      res.json({ success: true, data: teachersWithSchedules });
    });
  });
});

// Add new teacher (FIX upload foto)
app.post("/api/teachers", upload.single("profileImage"), (req, res) => {
  try {
    const { name, username, password, location, phone } = req.body;
    const schedule = req.body.schedule ? JSON.parse(req.body.schedule) : [];

    if (!name || !username || !password || !location || !phone) {
      return res
        .status(400)
        .json({ success: false, message: "Data tidak lengkap" });
    }

    let profilePhotoPath = null;
    if (req.file) {
      profilePhotoPath = "/assets/images/profiles/" + req.file.filename;
    }

    const teacherQuery =
      "INSERT INTO teachers (name, username, password, location, phone, profile_photo) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(
      teacherQuery,
      [name, username, password, location, phone, profilePhotoPath],
      (err, result) => {
        if (err) {
          console.error("Database error:", err);
          if (err.code === "ER_DUP_ENTRY") {
            return res
              .status(400)
              .json({ success: false, message: "Username sudah digunakan" });
          }
          return res.status(500).json({
            success: false,
            message: "Error database: " + err.message,
          });
        }

        const teacherId = result.insertId;

        if (schedule && schedule.length > 0) {
          const scheduleQuery =
            "INSERT INTO teacher_schedules (teacher_id, day, time, subject, room, class) VALUES ?";
          const scheduleValues = schedule.map((s) => [
            teacherId,
            s.day,
            s.time,
            s.subject,
            s.room,
            s.class,
          ]);

          db.query(scheduleQuery, [scheduleValues], (err) => {
            if (err) console.error("Schedule insert error:", err);
          });
        }

        res.json({
          success: true,
          message: "Guru berhasil ditambahkan",
          teacherId,
        });
      }
    );
  } catch (error) {
    console.error("Server error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error: " + error.message });
  }
});

// Update teacher (FIX upload foto)
app.put("/api/teachers/:id", upload.single("profileImage"), (req, res) => {
  const teacherId = req.params.id;
  const { name, username, password, location, phone, deletePhoto } = req.body;
  const schedule = req.body.schedule ? JSON.parse(req.body.schedule) : [];

  let profilePhotoPath = req.body.profilePhoto || null;

  if (deletePhoto === "true") {
    // Hapus file foto lama jika ada
    const selectQuery = "SELECT profile_photo FROM teachers WHERE id = ?";
    db.query(selectQuery, [teacherId], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error database" });
      }
      if (results.length > 0 && results[0].profile_photo) {
        const oldPhotoPath = path.join(
          __dirname,
          "intisari",
          results[0].profile_photo
        );
        fs.unlink(oldPhotoPath, (err) => {
          if (err) console.error("Error deleting old photo:", err);
        });
      }
    });
    profilePhotoPath = null; // Set ke null untuk hapus foto di database
  } else if (req.file) {
    profilePhotoPath = "/assets/images/profiles/" + req.file.filename;
  }

  const teacherQuery =
    "UPDATE teachers SET name = ?, username = ?, password = ?, location = ?, phone = ?, profile_photo = ? WHERE id = ?";
  db.query(
    teacherQuery,
    [name, username, password, location, phone, profilePhotoPath, teacherId],
    (err) => {
      if (err) {
        console.error("Database error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error database" });
      }

      db.query(
        "DELETE FROM teacher_schedules WHERE teacher_id = ?",
        [teacherId],
        (err) => {
          if (err) console.error("Schedule delete error:", err);

          if (schedule && schedule.length > 0) {
            const scheduleQuery =
              "INSERT INTO teacher_schedules (teacher_id, day, time, subject, room, class) VALUES ?";
            const scheduleValues = schedule.map((s) => [
              teacherId,
              s.day,
              s.time,
              s.subject,
              s.room,
              s.class,
            ]);

            db.query(scheduleQuery, [scheduleValues], (err) => {
              if (err) console.error("Schedule insert error:", err);
            });
          }
        }
      );

      res.json({ success: true, message: "Data guru berhasil diperbarui" });
    }
  );
});

// Delete teacher
app.delete("/api/teachers/:id", (req, res) => {
  const teacherId = req.params.id;
  const query = "DELETE FROM teachers WHERE id = ?";
  db.query(query, [teacherId], (err) => {
    if (err) {
      console.error("Database error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Error database" });
    }
    res.json({ success: true, message: "Guru berhasil dihapus" });
  });
});

app.listen(3000, () => {
  console.log("port go to 3000");
});
