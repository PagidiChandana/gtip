import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// REGISTER USER
export const registerUser = async (req, res) => {

  try {

    const { name, email, password, adminCode } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // Encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userCount = await User.countDocuments();
    const configuredAdminCode =
      process.env.ADMIN_CODE || "GTIP-ADMIN";
    const isAdmin =
      userCount === 0 ||
      email === process.env.ADMIN_EMAIL ||
      adminCode === configuredAdminCode;

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isAdmin
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(201).json({
      message: "User Registered Successfully",
      user: safeUser
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// LOGIN USER
export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    if (
      process.env.ADMIN_EMAIL &&
      user.email === process.env.ADMIN_EMAIL &&
      !user.isAdmin
    ) {
      user.isAdmin = true;
      await user.save();
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(200).json({
      message: "Login Successful",
      token,
      user: safeUser
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
