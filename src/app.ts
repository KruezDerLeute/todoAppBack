import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import authRoutes from "./authroutes.ts";
import taskRoutes from "./taskRoutes.ts";

const app = express();

app.use(express.json());

const allowedOrigins = process.env.CROSSITE_ORIGIN
  ? process.env.CROSSITE_ORIGIN.split(",").map((s) => s.trim())
  : ["http://localhost:3001"];

app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "OPTIONS", "DELETE"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);

app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

export default app;
