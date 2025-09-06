const mysql = require("mysql2");

// Test koneksi database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Coba kosong dulu
  database: "db_app",
});

console.log("Testing database connection...");

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    
    // Coba dengan password yang umum
    console.log("\nTrying with common passwords...");
    
    const passwords = ["", "root", "admin", "123456"];
    let attempts = 0;
    
    passwords.forEach((password, index) => {
      setTimeout(() => {
        const testDb = mysql.createConnection({
          host: "localhost",
          user: "root",
          password: password,
          database: "db_app",
        });
        
        testDb.connect((err) => {
          if (!err) {
            console.log(`✅ Database connected successfully with password: "${password}"`);
            testDb.end();
          } else if (index === passwords.length - 1) {
            console.log("❌ All password attempts failed");
            console.log("Please check your MySQL/Laragon configuration");
          }
        });
      }, index * 1000);
    });
    
  } else {
    console.log("✅ Database connected successfully!");
    
    // Test query
    db.query("SELECT COUNT(*) as count FROM teachers", (err, result) => {
      if (err) {
        console.error("❌ Query failed:", err.message);
      } else {
        console.log(`✅ Teachers table has ${result[0].count} records`);
      }
      
      db.end();
    });
  }
});
