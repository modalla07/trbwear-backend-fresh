import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import apiRouter from "./routes/api.js";

dotenv.config();

// __dirname tanımı (ESM için)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));


// ---------- MIDDLEWARE ----------
app.use(express.json({ limit: "5mb" }));
app.use(morgan("dev"));

// ---------- STATİK DOSYALAR (frontend/admin) ----------
app.use(express.static(path.join(__dirname, "public")));

// ---------- API ROTALARI ----------
app.use("/api", apiRouter);

// ---------- TEST / HEALTH CHECK ----------
app.get("/health", (req, res) => res.json({ ok: true }));

// ---------- 404 & HATA YAKALAMA ----------
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.use((err, req, res, next) => {
  console.error("GlobalError:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// ---------- MONGODB BAĞLANTISI VE SUNUCU BAŞLATMA ----------
async function start() {
  try {
    if (!process.env.MONGO_URI) throw new Error("❌ MONGO_URI missing in .env");

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`🌍 Public URL: http://localhost:${PORT}/`);
    });
  } catch (e) {
    console.error("❌ Startup error:", e.message);
    process.exit(1);
  }
}

start();
