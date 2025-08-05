import path from "path";
import { fileURLToPath } from "url";
import * as express from "express";
import express__default from "express";
import cors from "cors";
import mongoose, { Schema } from "mongoose";
import multer from "multer";
import "dotenv/config";
const DiscipleSchema = new Schema({
  fullName: String,
  about: String,
  img: String,
  yutuq: [
    {
      sana: String,
      yutuq: String
    }
  ],
  skills: [Number]
});
const Disciple = mongoose.models.Disciple || mongoose.model("Disciple", DiscipleSchema);
const handleDemo = async (req, res) => {
  try {
    const disciples = await Disciple.find();
    res.status(200).json({ disciples });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch disciples", details: err });
  }
};
const __filename$1 = fileURLToPath(import.meta.url);
const __dirname$1 = path.dirname(__filename$1);
function createServer() {
  const app2 = express__default();
  app2.use(cors({ origin: true, credentials: true }));
  app2.use(express__default.json({ limit: "10mb" }));
  app2.use(express__default.urlencoded({ extended: true, limit: "10mb" }));
  app2.use("/uploads", express__default.static(path.join(__dirname$1, "../public/uploads")));
  mongoose.connect(
    "mongodb+srv://opscoder:PRv5ASUw6d5Qunz7@cluster0.s5obnul.mongodb.net/JavohirHakimov?retryWrites=true&w=majority&appName=Cluster0",
    {}
  ).then(() => {
    console.log("MongoDB connected");
  }).catch((err) => {
    console.error("MongoDB connection error:", err);
  });
  app2.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });
  app2.get("/api/demo", handleDemo);
  app2.get("/api/disciples", async (req, res) => {
    try {
      const disciples = await Disciple.find({});
      res.json({ disciples });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch disciples", details: err });
    }
  });
  app2.post("/api/disciples", async (req, res) => {
    try {
      const disciple = new Disciple(req.body);
      await disciple.save();
      res.status(201).json(disciple);
    } catch (err) {
      res.status(400).json({ error: "Failed to create disciple", details: err });
    }
  });
  app2.get("/api/disciples/:id", async (req, res) => {
    try {
      const disciple = await Disciple.findById(req.params.id);
      if (!disciple) return res.status(404).json({ error: "Disciple not found" });
      res.json({ disciple });
    } catch (err) {
      res.status(400).json({ error: "Failed to fetch disciple", details: err });
    }
  });
  app2.put("/api/disciples/:id", async (req, res) => {
    try {
      const updated = await Disciple.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ error: "Disciple not found" });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: "Failed to update disciple", details: err });
    }
  });
  app2.delete("/api/disciples/:id", async (req, res) => {
    try {
      const deleted = await Disciple.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Disciple not found" });
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to delete disciple", details: err });
    }
  });
  const storage = multer.diskStorage({
    destination: function(req, file, cb) {
      cb(null, path.join(__dirname$1, "../public/uploads"));
    },
    filename: function(req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + "-" + uniqueSuffix + ext);
    }
  });
  const upload = multer({ storage });
  app2.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
  });
  return app2;
}
const app = createServer();
const port = process.env.PORT || 4e3;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, "../spa");
app.use(express.static(distPath));
app.get("*", (req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
    return res.status(404).json({ error: "API endpoint not found" });
  }
  res.sendFile(path.join(distPath, "index.html"));
});
app.listen(port, () => {
  console.log(`🚀 Fusion Starter server running on port ${port}`);
  console.log(`📱 Frontend: http://localhost:${port}`);
  console.log(`🔧 API: http://localhost:${port}/api`);
});
process.on("SIGTERM", () => {
  console.log("🛑 Received SIGTERM, shutting down gracefully");
  process.exit(0);
});
process.on("SIGINT", () => {
  console.log("🛑 Received SIGINT, shutting down gracefully");
  process.exit(0);
});
//# sourceMappingURL=node-build.mjs.map
