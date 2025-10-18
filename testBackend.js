const axios = require("axios");

const testBackend = async () => {
  try {
    const res = await axios.get("http://192.168.0.110:8000/ping");
    console.log("Backend response:", res.data);
  } catch (err) {
    console.log("Network error:", err.message);
  }
};

testBackend();
