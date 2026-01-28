const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const jwt = require("jsonwebtoken"); // for Zoom token
require("dotenv").config();

// temporary in-memory OTP store (use Redis/DB in real apps)
let otpStore = {};

// --------------------------
// REGISTER
// --------------------------
const registerController = async (req, res) => {
  try {
    const { userName, email, password, address, phone } = req.body;
    if (!userName || !email || !password || !address || !phone) {
      return res.status(400).send({
        success: false,
        message: "Please provide all fields",
      });
    }

    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.status(400).send({
        success: false,
        message: "Email already registered, please login",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      userName,
      email,
      password: hashedPassword,
      address,
      phone,
    });

    res.status(201).send({
      success: true,
      message: "Successfully Registered",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Register API",
      error,
    });
  }
};

// --------------------------
// SEND OTP
// --------------------------
const sendOtpController = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res
        .status(400)
        .send({ success: false, message: "Phone is required" });
    }

    const user = await userModel.findOne({ phone });
    if (!user) {
      return res
        .status(404)
        .send({ success: false, message: "User not found, please register" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[phone] = { otp, expiresAt: Date.now() + 5 * 60 * 1000 };
    console.log(`OTP for ${phone} is ${otp}`);

    res.status(200).send({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error sending OTP", error });
  }
};

// --------------------------
// VERIFY OTP
// --------------------------
const verifyOtpController = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) {
      return res
        .status(400)
        .send({ success: false, message: "Phone and OTP required" });
    }

    const record = otpStore[phone];
    if (!record) {
      return res
        .status(400)
        .send({ success: false, message: "OTP not generated" });
    }

    if (Date.now() > record.expiresAt) {
      return res.status(400).send({ success: false, message: "OTP expired" });
    }

    if (record.otp !== otp) {
      return res.status(400).send({ success: false, message: "Invalid OTP" });
    }

    const user = await userModel.findOne({ phone });
    if (!user) {
      return res
        .status(404)
        .send({ success: false, message: "User not found" });
    }

    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    delete otpStore[phone];

    res.status(200).send({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        userName: user.userName,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error verifying OTP", error });
  }
};

// --------------------------
// LOGIN
// --------------------------
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found, please register",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).send({
        success: false,
        message: "Invalid password",
      });
    }

    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).send({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        userName: user.userName,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).send({
      success: false,
      message: "Error in Login API",
      error: error.message,
    });
  }
};

// --------------------------
// GENERATE ZOOM VIDEO SDK TOKEN
// --------------------------
const generateZoomTokenController = (req, res) => {
  try {
    const { sessionName, role } = req.body;

    if (!sessionName) {
      return res
        .status(400)
        .send({ success: false, message: "Session name required" });
    }

    const iat = Math.floor(Date.now() / 1000);
    const exp = iat + 60 * 60 * 2; // 2 hours

    const payload = {
      app_key: process.env.ZOOM_SDK_KEY,
      tpc: sessionName, // topic = session name
      role: role || 0, // 0 attendee, 1 host
      iat,
      exp,
    };

    const token = jwt.sign(payload, process.env.ZOOM_SDK_SECRET, {
      algorithm: "HS256",
    });

    res.status(200).json({ token });
  } catch (err) {
    console.log("Zoom Token Error:", err);
    res.status(500).send({
      success: false,
      message: "Zoom token generation failed",
      error: err,
    });
  }
};

module.exports = {
  registerController,
  sendOtpController,
  verifyOtpController,
  loginController,
  generateZoomTokenController,
};
