import express from 'express';
import User from '../../models/User.js';

const router = express.Router();

router.use(express.json()); 

router.post('/', async (req, res) => {
  const { email, code } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: 'User not found' });
    }

    if (user.verified) {
      return res.status(400).json({ success: false, message: 'User already verified' });
    }

    if (parseInt(user.verificationCode) !== parseInt(code)) {
      return res.status(400).json({ success: false, message: 'Invalid or expired code' });
    }

    user.verified = true;
    user.verificationCode = null;
    await user.save();

    res.status(200).json({ success: true, message: 'Email verified successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message
    });
  }
});

export default router;
