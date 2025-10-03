// server/index.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import propertiesRouter from "./routes/properties.js";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use("/uploads", express.static(path.join(process.cwd(), "server", "uploads")));


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Папка для загруженных файлов (публичная)
const uploadsDir = path.join(__dirname, "uploads");
app.use("/uploads", express.static(uploadsDir));

// Отдаём клиентские файлы (index.html, admin.html, catalog.html и т.д.)
app.use(express.static(path.join(__dirname, "../client")));

// Подключаем роуты API (properties)
app.use("/api/properties", propertiesRouter);

// Удобные маршруты без .html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/admin.html"));
});
app.get("/catalog", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/catalog.html"));
});
app.get("/property/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/property.html"));
});

// fallback для неизвестного маршрута (необязательно)
app.use((req, res) => {
  res.status(404).send("Not Found");
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
