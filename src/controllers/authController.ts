import bcrypt from "bcryptjs";
import User from "../models/User";
import generateToken from "../utils/token";
import { blacklistToken } from "../utils/tokenBlacklist";
import jwt from "jsonwebtoken";
export async function register(req: any, res: any) {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({ name, email, password: hashed });

  res.json({
    _id: user._id,
    email: user.email,
    token: generateToken(user._id.toString()),
  });
}

export async function login(req: any, res: any) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  res.json({
    _id: user._id,
    email: user.email,
    token: generateToken(user._id.toString()),
  });
}

export async function me(req: any, res: any) {
  res.json(req.user);
}

export async function logout(req:any,res:any) {
    const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  const { exp }: any = jwt.decode(token);
  await blacklistToken(token, exp);

  res.json({ message: "Logged out successfully" });
}