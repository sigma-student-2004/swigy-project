import Employee from "../models/otpModel.js";
import { sendEmail } from "../utils/sendEmail.js";
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "email required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    // expiry 5 min
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    let user = await Employee.findOne({ email });

    if (!user) {
      user = new Employee({ email });
    }

    user.otp = otp;
    user.otpExpiry = otpExpiry;

    await user.save();

    await sendEmail(email, otp);

    res.json({
      success: true,
      message: "OTP sent successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};


export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await Employee.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (
    user.otp == otp &&
    user.otpExpiry > new Date()
  ) {
    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    return res.json({
      success: true,
      message: "OTP verified",
    });
  } else {
    return res.status(400).json({
      success: false,
      message: "Invalid or expired OTP",
    });
  }
};