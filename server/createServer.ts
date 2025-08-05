import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import mongoose from "mongoose";
import { Disciple } from "./models/Disciple";
import multer from "multer";
import path from "path";
import { fileURLToPath } from 'url';
import 'dotenv/config';
import { MulterRequest } from "./types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use("/uploads", express.static(path.join(__dirname, "../public/uploads")));

  // MongoDB connection
  mongoose.connect(
    "mongodb+srv://opscoder:PRv5ASUw6d5Qunz7@cluster0.s5obnul.mongodb.net/JavohirHakimov?retryWrites=true&w=majority&appName=Cluster0",
    { }
  ).then(() => {
    console.log("MongoDB connected");
  }).catch((err) => {
    console.error("MongoDB connection error:", err);
  });

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);

  // Barcha shogirdlarni olish (GET /api/disciples)
  app.get("/api/disciples", async (req, res) => {
    try {
      const disciples = await Disciple.find({});
      res.json({ disciples });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch disciples", details: err });
    }
  });

  // CRUD endpoints for disciples
  app.post("/api/disciples", async (req, res) => {
    try {
      const disciple = new Disciple(req.body);
      await disciple.save();
      res.status(201).json(disciple);
    } catch (err) {
      res.status(400).json({ error: "Failed to create disciple", details: err });
    }
  });

  // GET single disciple by id
  app.get("/api/disciples/:id", async (req, res) => {
    try {
      const disciple = await Disciple.findById(req.params.id);
      if (!disciple) return res.status(404).json({ error: "Disciple not found" });
      res.json({ disciple });
    } catch (err) {
      res.status(400).json({ error: "Failed to fetch disciple", details: err });
    }
  });

  app.put("/api/disciples/:id", async (req, res) => {
    try {
      const updated = await Disciple.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ error: "Disciple not found" });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: "Failed to update disciple", details: err });
    }
  });

  app.delete("/api/disciples/:id", async (req, res) => {
    try {
      const deleted = await Disciple.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Disciple not found" });
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to delete disciple", details: err });
    }
  });

  // Multer config for local uploads
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(__dirname, "../public/uploads"));
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  });
  const upload = multer({ storage });

  // Image upload endpoint (local)
  app.post("/api/upload", upload.single("image"), (req: MulterRequest, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
  });

  return app;
}