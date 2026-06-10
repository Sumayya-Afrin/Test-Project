import dotenv from 'dotenv';

async function globalSetup() {
  // Load environment variables before all tests
  dotenv.config();
  console.log('✅ Global setup complete');
  console.log(`🌍 Base URL: ${process.env.BASE_URL}`);
  console.log(`🗄️  DB Host:  ${process.env.DB_HOST}`);
}

export default globalSetup;