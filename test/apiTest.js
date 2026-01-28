const axios = require('axios');

const baseURL = 'http://localhost:8080';

async function testRegister() {
  try {
    const response = await axios.post(\`\${baseURL}/register\`, {
      userName: "testuser",
      email: "testuser@example.com",
      password: "Test@1234",
      address: "123 Test St",
      phone: "1234567890"
    });
    console.log('Register Response:', response.data);
  } catch (error) {
    console.error('Register Error:', error.response ? error.response.data : error.message);
  }
}

async function testLogin() {
  try {
    const response = await axios.post(\`\${baseURL}/login\`, {
      email: "testuser@example.com",
      password: "Test@1234"
    });
    console.log('Login Response:', response.data);
  } catch (error) {
    console.error('Login Error:', error.response ? error.response.data : error.message);
  }
}

async function testSendOtp() {
  try {
    const response = await axios.post(\`\${baseURL}/send-otp\`, {
      phone: "1234567890"
    });
    console.log('Send OTP Response:', response.data);
  } catch (error) {
    console.error('Send OTP Error:', error.response ? error.response.data : error.message);
  }
}

async function testVerifyOtp(otp) {
  try {
    const response = await axios.post(\`\${baseURL}/verify-otp\`, {
      phone: "1234567890",
      otp: otp
    });
    console.log('Verify OTP Response:', response.data);
  } catch (error) {
    console.error('Verify OTP Error:', error.response ? error.response.data : error.message);
  }
}

async function runTests() {
  await testRegister();
  await testLogin();
  await testSendOtp();

  // Replace '123456' with the actual logged OTP from sendOtp console before running verification
  // await testVerifyOtp('123456');
}

runTests();
