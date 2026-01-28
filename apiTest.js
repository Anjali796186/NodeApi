const axios = require("axios");

const baseURL = "http://localhost:8080/api/v1/auth";

async function testRegister() {
  try {
    const response = await axios.post(`${baseURL}/register`, {
      userName: "testuser",
      email: "testuser@example.com",
      password: "Test@1234",
      address: "123 Test St",
      phone: "1234567890",
    });
    console.log("Register Response:", response.data);
  } catch (error) {
    console.error(
      "Register Error:",
      error.response ? error.response.data : error.message
    );
  }
}

async function testLogin() {
  try {
    const response = await axios.post(`${baseURL}/login`, {
      email: "testuser@example.com",
      password: "Test@1234",
    });
    console.log("Login Response:", response.data);
  } catch (error) {
    console.error(
      "Login Error:",
      error.response ? error.response.data : error.message
    );
  }
}

async function testSendOtp() {
  try {
    const response = await axios.post(`${baseURL}/send-otp`, {
      phone: "1234567890",
    });
    console.log("Send OTP Response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Send OTP Error:",
      error.response ? error.response.data : error.message
    );
  }
}

async function testVerifyOtp(otp) {
  try {
    const response = await axios.post(`${baseURL}/verify-otp`, {
      phone: "1234567890",
      otp: otp,
    });
    console.log("Verify OTP Response:", response.data);
  } catch (error) {
    console.error(
      "Verify OTP Error:",
      error.response ? error.response.data : error.message
    );
  }
}

// Additional thorough tests for edge cases
async function testInvalidRegister() {
  try {
    const response = await axios.post(`${baseURL}/register`, {
      userName: "",
      email: "invalidemail",
      password: "123",
      address: "",
      phone: "abc123",
    });
    console.log("Invalid Register Response:", response.data);
  } catch (error) {
    console.error(
      "Invalid Register Error:",
      error.response ? error.response.data : error.message
    );
  }
}

async function testInvalidLogin() {
  try {
    const response = await axios.post(`${baseURL}/login`, {
      email: "notexistinguser@example.com",
      password: "wrongpassword",
    });
    console.log("Invalid Login Response:", response.data);
  } catch (error) {
    console.error(
      "Invalid Login Error:",
      error.response ? error.response.data : error.message
    );
  }
}

async function testExpiredOtp() {
  // We cannot directly test expired OTP without modifying server or wait time
  console.log(
    "Skipped expired OTP test: requires server-side simulation or wait"
  );
}

async function runAllTests() {
  await testRegister();
  await testLogin();
  const sendOtpResult = await testSendOtp();

  // Use OTP from sendOtpResult if possible for verification
  // Since OTP is logged on server console for now, prompt user to input OTP to verify
  // Alternatively, simulate OTP verification if OTP can be accessed programmatically

  // For demonstration, let's just comment below:
  // await testVerifyOtp('123456'); // Replace with actual OTP

  await testInvalidRegister();
  await testInvalidLogin();
  await testExpiredOtp();
}

runAllTests();
