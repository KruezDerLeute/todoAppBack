import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import authRoutes from "./authroutes.ts";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CROSSITE_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "OPTIONS", "DELETE"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);

app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.use("/auth", authRoutes);

export default app;
