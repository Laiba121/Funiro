import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import sendEmail from "../routes/utils/sendEmail.js";
import resetCodes from "../routes/utils/reset.js";

/* USER SIGNUP*/
export const signup = async (req, res) => {
  const { fullname, email, password } = req.body;

  // Validate input
  if (!fullname || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationCode = Math.floor(100000 + Math.random() * 900000);

    user = await User.create({
      fullname,  
      email,
      password: hashedPassword,
      verificationCode,
    });

    await sendEmail(email, "Verify Your Email", `Your verification code is: ${verificationCode}`);

    res.status(201).json({
      success: true,
      message: "Verification code sent!",
      data: { email: user.email },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({
      success: false,
      message: "Error creating user",
      error: err.message,
    });
  }
};


/* USER SIGNIN */

export const signIn = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    if (!user.verified) {
      return res.status(400).json({ success: false, message: "Email not verified" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    const userData = user.toObject();
    delete userData.password;

    res.json({
      success: true,
      message: "Login successful",
      data: { token, user: userData },
    });
  } catch (err) {
    console.error("Signin error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

/* Forgot Password */
export const forgotPassword = async (req, res) => {
  const { email, password } = req.body; 

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (!user.verified) {
      return res.status(400).json({ success: false, message: "Email not verified" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Incorrect current password" });
    }

    const code = Math.floor(100000 + Math.random() * 900000);
    resetCodes[email] = code;

    setTimeout(() => delete resetCodes[email], 10 * 60 * 1000);

    await sendEmail(email, "Password Reset Code", `Your password reset code is: ${code}`);

    res.status(200).json({
      success: true,
      message: "Password reset code sent to your email.",
    });
  } catch (err) {
    console.error("Forgot Password Error:", err);
    res.status(500).json({
      success: false,
      message: "Error sending reset code",
      error: err.message,
    });
  }
};



/* RESET PASSWORD */

export const resetPassword = async (req, res) => {
  const { email, code, password } = req.body;

  try {
    if (!resetCodes[email] || resetCodes[email] !== Number(code)) {
      return res.status(400).json({ success: false, message: "Invalid or expired code." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    delete resetCodes[email];

    res.status(200).json({ success: true, message: "Password reset successfully." });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};
