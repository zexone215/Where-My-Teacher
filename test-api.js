const http = require('http');

// Test data untuk menambah guru
const testData = {
  name: "Test Guru",
  username: "testguru",
  password: "guru123",
  location: "Bengkel RPL",
  phone: "+6281234567890",
  profilePhoto: null,
  schedule: [
    {
      day: "Senin",
      time: "08.00 - 10.00",
      subject: "Test",
      room: "Q1",
      class: "XI RPL 1"
    }
  ]
};

const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/teachers',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log("Testing API endpoint /api/teachers...");

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();
