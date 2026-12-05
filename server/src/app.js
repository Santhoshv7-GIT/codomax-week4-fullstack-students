import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createStudentRouter } from "./routes/studentRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp({ repository, checkDb, clientOrigin }) {
  const app = express();

  app.use(
    cors({
      origin: clientOrigin || true,
    })
  );
  app.use(express.json());

  app.get("/api/health", async (_req, res, next) => {
    try {
      await checkDb();
      res.json({ status: "ok", database: "connected" });
    } catch (error) {
      next(error);
    }
  });

  app.use("/api/students", createStudentRouter(repository));

  const clientDistDir = path.resolve(__dirname, "../../client/dist");
  if (fs.existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api")) return next();
      res.sendFile(path.join(clientDistDir, "index.html"));
    });
  }

  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  app.use((err, _req, res, _next) => {
    if (err?.code === "ER_DUP_ENTRY" || err?.status === 409) {
      return res.status(409).json({
        error: "A student with that roll number or email already exists.",
      });
    }
    const status = err?.status || 500;
    res.status(status).json({
      error: err?.message || "Internal server error.",
    });
  });

  return app;
}
