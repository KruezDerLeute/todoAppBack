import dotenv from "dotenv";
import app from "./app.js";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env") });

const port = process.env.PORT;

mongoose.connect(process.env.ATLAS_URI).then(async () => {
  console.log("MongoDB connected", mongoose.connection.host);
  console.log("connecttion ready");
});

app.listen(port, () => {
  console.log(`Running at http://localhost:${port}`);
  console.log(`${__dirname}`);
});
