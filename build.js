const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file if it exists
if (fs.existsSync('.env')) {
  require('dotenv').config();
}

// Check if API key is available
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('⚠️  Warning: GEMINI_API_KEY not found in environment variables');
  console.log('   The extension will use a placeholder and show an error when used');
  console.log('   To set your API key:');
  console.log('   1. Copy env.example to .env');
  console.log('   2. Replace "your_actual_api_key_here" with your actual Gemini API key');
  console.log('   3. Run npm run build again');
}

// Create dist directory if it doesn't exist
if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist');
}

// Create a temporary background file with the API key embedded
const tempBackgroundFile = 'background.temp.js';
const backgroundContent = fs.readFileSync('background.js', 'utf8');
const apiKeyValue = apiKey || 'YOUR_API_KEY_HERE';

// Replace the placeholder with the actual API key
const modifiedContent = backgroundContent.replace(
  /const API_KEY = process\.env\.GEMINI_API_KEY \|\| "YOUR_API_KEY_HERE";/,
  `const API_KEY = "${apiKeyValue}";`
);

// Write the temporary file
fs.writeFileSync(tempBackgroundFile, modifiedContent);

// Build command using the temporary file with proper format for Chrome extensions
const buildCmd = `esbuild ${tempBackgroundFile} --bundle --outfile=dist/background.js --platform=browser --format=iife`;

// Clean up function
const cleanup = () => {
  if (fs.existsSync(tempBackgroundFile)) {
    fs.unlinkSync(tempBackgroundFile);
  }
};

try {
  console.log('🔨 Building extension...');
  execSync(buildCmd, { stdio: 'inherit' });
  console.log('✅ Build completed successfully!');
  
  if (apiKey) {
    console.log('🔑 API key configured and ready to use');
  } else {
    console.log('⚠️  Remember to configure your API key before using the extension');
  }
} catch (error) {
  console.error('❌ Build failed:', error.message);
  cleanup();
  process.exit(1);
} finally {
  cleanup();
} 