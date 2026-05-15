// auth.controller.js
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const user = new User({ name, email, password , userRole : "user"});
  await user.save();

  res.status(201).json({
    message: "Account created successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      userRole : user.userRole , 
      createdAt: user.createdAt
    }
  });
};

export const login = async (req, res) => {
  try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
          return res.status(401).json({ message: "Invalid email or password" });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
          return res.status(401).json({ message: "Invalid email or password" });
      }     

      const token = jwt.sign( 
        {
          id: user._id  ,
          role : user.userRole
        },
        process.env.JWT_SECRET
        ,
        {expiresIn: "2d"}
      )

      res.status(200).json({
        message: "Login successful",
        token
      });

  } 
  catch (error) {
        return res.status(500).json({ message: error.message });
  }
  
};