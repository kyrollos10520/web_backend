
import { User } from "../models/user.model.js";
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.json({ msg: "User already exists" });
  }
  const user = await User.create({ name, email, password });

  res.json({
    msg: "Registered successfully",
    
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ msg: "Invalid email or password" });
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.json({ msg: "Invalid email or password" });
  }
  res.json({
    msg: "Login successful",
  });
};