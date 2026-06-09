import { Router } from "express";
import User from "../model/user.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  console.log(req.body);
  const { name, password, email } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res.sendStatus(400).json({ message: "Email already exists" });
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: name,
    email: email,
    password: hashedPassword,
  });
  console.log({ user });
  const token = jwt.sign(
    { id: user._id.toString(), email: user.email },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    },
  );
  console.log({ token });

  res.status(201).json({ token });
});

authRouter.post("/login", async (req, res) => {
  const { useparname, password, email } = req.body;
  const fuser = await User.findOne({ email: email });
  if (!fuser) return res.status(404).json({ message: "User not found" });

  const cmp = await bcrypt.compare(password, fuser?.password as string);
  if (!cmp)
    return res.sendStatus(404).json({ message: "Incorrect credentials" });

  const token = jwt.sign(
    { id: fuser._id.toString(), email: fuser.email },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    },
  );
  
  let data = jwt.decode(token);
  console.log({ data });
  console.log({ token });
  res.status(200).json({ token });
});

//logout

export default authRouter;
