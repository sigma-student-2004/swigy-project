import User from "../models/schema.js";
import Employee from "../models/otpModel.js";

export const createAccount = async (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;

    if (!name || !email || !password || !mobile) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Check OTP verified from DB
    const otpUser = await Employee.findOne({ mobile });

    if (!otpUser || otpUser.isVerified !== true) {
      return res.status(400).json({
        success: false,
        message: "OTP not verified",
      });
    }

    // ✅ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // ✅ Create user
    const user = await User.create({
      name,
      email,
      password,
      mobile,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};