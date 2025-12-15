import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/userModel";
import { sendEmails } from "../utils/sendEmails";
import Otp from "../models/Otp";

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
    
  });
};

const genrateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000);
};
// Register new user
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });
    const otp = genrateOtp();
    const createotp = await Otp.create(
      {
        otp:otp.toString(),
        email:email,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 5 minutes

      }
    )
    if(!createotp){
      return res.status(400).json({ message: "error while creating otp" });
    }

    sendEmails(email,otp.toString())
    const user = await User.create({ name, email, password });
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, email: user.email },
    
    });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};

// Login user
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
   console.log("1")
    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });
   console.log("2")
    const token = generateToken(user._id.toString());
    console.log("3")
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
    console.log("4")
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error });
  }
};
