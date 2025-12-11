import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sendEmail from '../utils/sendEmail.js';

let verificationCodes = {}; 

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const sendVerificationCode = async (req, res) => {
  const { email } = req.body;

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  const code = Math.floor(100000 + Math.random() * 900000); // 6-digit code
  verificationCodes[email] = code;

  await sendEmail(email, 'Your Funiro App Verification Code', `Your code is: ${code}`);

  res.json({
    success: true,
    message: 'Verification code sent to your email.'
  });
};

const signup = async (req, res) => {
  const { email, password, code } = req.body;

  if (verificationCodes[email] !== Number(code)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid verification code.'
    });
  }

  delete verificationCodes[email]; // remove after use

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashedPassword });
  await user.save();

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

  res.json({
    success: true,
    message: 'Signup successful!',
    data: { token }
  });
};

export { sendVerificationCode, signup };
