import dotenv from "dotenv";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import app from "./app.ts";
import User from "../model/user.ts";
import Task from "../model/task.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env") });

const port = process.env.PORT ?? 3000;

mongoose
  .connect(process.env.ATLAS_URI as string)
  .then(async () => {
    console.log("MongoDB connected", mongoose.connection.host);
    await Promise.all([User.createCollection(), Task.createCollection()]);

    app.listen(port, () => {
      console.log(`Running at http://localhost:${port}`);
    });
  })
  .catch((err: Error) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
