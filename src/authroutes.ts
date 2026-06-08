import { Router } from "express";
import User from "../model/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { username, password, email } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res.sendStatus(400).json({ message: "Email already exists" });
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: username,
    email: email,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });

  res.status(201).json({ token });
});

authRouter.post("/login", async (req, res) => {
  const { username, password, email } = req.body;
  const fuser = await User.findOne({ name: username });
  if (!fuser) return res.status(404).json({ message: "User not found" });

  const cmp = await bcrypt.compare(password, fuser?.password as string);
  if (!cmp)
    return res.sendStatus(404).json({ message: "Incorrect credentials" });

  const token = jwt.sign({ id: fuser.id }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });

  res.status(200).json({ token });
});

export default authRouter;
