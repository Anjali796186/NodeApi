const express = require("express");
const {
  registerController,
  sendOtpController,
  verifyOtpController,
  loginController,
  generateZoomTokenController,
} = require("../controller/authController");

const router = express.Router();

// Register user
router.post("/register", registerController);

// Login with OTP
router.post("/send-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);

// Login with email & password
router.post("/login", loginController);
router.post("/zoom-token", generateZoomTokenController);

module.exports = router;
