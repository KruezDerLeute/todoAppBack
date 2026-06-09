import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env") });

import mongoose from "mongoose";
import app from "./app.ts";
import "../model/user.ts";
import "../model/task.ts";

const port = process.env.PORT ?? 3000;

mongoose
  .connect(process.env.ATLAS_URI as string)
  .then(() => {
    console.log("MongoDB connected", mongoose.connection.host);
    app.listen(port, () => {
      console.log(`Running at http://localhost:${port}`);
    });
  })
  .catch((err: Error) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
