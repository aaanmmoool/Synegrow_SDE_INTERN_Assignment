const fs = require('fs');
const path = require('path');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from env.example');
    console.log('📝 Please update the .env file with your database credentials');
  } else {
    // Create a basic .env file
    const envContent = `# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=dropshipping_db

# Server Configuration
PORT=3000
NODE_ENV=development
`;
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file with default values');
    console.log('📝 Please update the .env file with your database credentials');
  }
} else {
  console.log('✅ .env file already exists');
}

console.log('\n🚀 Setup complete! Next steps:');
console.log('1. Update .env file with your database credentials');
console.log('2. Create MySQL database: dropshipping_db');
console.log('3. Run: npm run migration:run');
console.log('4. Run: npm run dev');
