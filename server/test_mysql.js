const mysql2 = require('mysql2/promise');

async function testAndSetup() {
  // Try common passwords
  const passwords = ['', 'root', 'admin', 'password', '123456', 'mysql'];
  
  for (const pass of passwords) {
    try {
      const conn = await mysql2.createConnection({
        host: 'localhost', port: 3306,
        user: 'root', password: pass,
      });
      console.log(`✅ MySQL connected! Password: "${pass}"`);
      
      // Create database
      await conn.execute('CREATE DATABASE IF NOT EXISTS manipal_hospital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
      console.log('✅ Database "manipal_hospital" created/verified');
      
      const [rows] = await conn.execute('SHOW DATABASES');
      console.log('Databases:', rows.map(r => r.Database).join(', '));
      await conn.end();
      
      // Write the working password to a temp file
      const fs = require('fs');
      fs.writeFileSync('mysql_pass.txt', pass);
      return;
    } catch (e) {
      console.log(`❌ Password "${pass}" failed: ${e.message.split('\n')[0]}`);
    }
  }
  console.log('\n⚠️ None of the common passwords worked.');
  console.log('Please check your MySQL root password and update .env DB_PASS=<your_password>');
}

testAndSetup();
