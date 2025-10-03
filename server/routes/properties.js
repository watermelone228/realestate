import express from "express";
import pool from "../db.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

const uploadPath = path.join(process.cwd(), "server", "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ====== Получить все объявления ======
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM properties ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("GET /api/properties error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ====== Получить одно объявление по id ======
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM properties WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ====== Добавить объявление ======
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, description, price, type, bedrooms, area } = req.body;
    const image = req.file ? req.file.filename : null;

    await pool.query(
      "INSERT INTO properties (title, description, price, type, bedrooms, area, image, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'active')",
      [title, description, price, type, bedrooms, area, image]
    );

    res.json({ success: true, message: "Property created" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ====== Обновить объявление ======
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, description, price, type, bedrooms, area, status } = req.body;
    const id = req.params.id;

    const [rows] = await pool.query("SELECT * FROM properties WHERE id = ?", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });

    let image = rows[0].image;
    if (req.file) {
      if (image) {
        const oldPath = path.join(uploadPath, image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image = req.file.filename;
    }

    await pool.query(
      "UPDATE properties SET title=?, description=?, price=?, type=?, bedrooms=?, area=?, image=?, status=? WHERE id=?",
      [title, description, price, type, bedrooms, area, image, status || "active", id]
    );

    res.json({ success: true, message: "Property updated" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ====== Удалить объявление ======
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await pool.query("SELECT * FROM properties WHERE id=?", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Not found" });

    if (rows[0].image) {
      const oldPath = path.join(uploadPath, rows[0].image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await pool.query("DELETE FROM properties WHERE id=?", [id]);
    res.json({ success: true, message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
