const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const envPath = path.join(__dirname, '../.env.local');

// 1. Read .env.local variables
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
  console.error('Could not read .env.local. Make sure you run this script from the client folder.');
  process.exit(1);
}

const getEnvVar = (name) => {
  const match = envContent.match(new RegExp(`^${name}=(.*)$`, 'm'));
  return match ? match[1].trim() : null;
};

const clientId = getEnvVar('GMAIL_CLIENT_ID');
const clientSecret = getEnvVar('GMAIL_CLIENT_SECRET');

if (!clientId || !clientSecret) {
  console.error('Error: GMAIL_CLIENT_ID or GMAIL_CLIENT_SECRET is missing in .env.local');
  process.exit(1);
}

const port = 3000;
const redirectUri = `http://localhost:${port}`;

// Scopes required for Gmail sending
const scope = 'https://mail.google.com/';

// Generate auth URL
const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` + 
  `client_id=${encodeURIComponent(clientId)}&` +
  `redirect_uri=${encodeURIComponent(redirectUri)}&` +
  `response_type=code&` +
  `scope=${encodeURIComponent(scope)}&` +
  `access_type=offline&` +
  `prompt=consent`;

console.log('\n======================================================');
console.log('💎 Google Gmail API Refresh Token Generator 💎');
console.log('======================================================\n');
console.log('Important: To run this script successfully, please ensure:');
console.log(`1. Your Next.js development server (port ${port}) is temporarily STOPPED.`);
console.log(`2. The redirect URI "${redirectUri}" is added to your Google Cloud Console Authorized redirect URIs.`);
console.log('   (Under APIs & Services -> Credentials -> OAuth 2.0 Client IDs)\n');

console.log('Starting local authentication server...');

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host}`);
  const code = reqUrl.searchParams.get('code');

  if (code) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Auth successful!</h1><p>You can return to the terminal to see your new tokens.</p>');
    
    // Exchange authorization code for tokens
    exchangeCodeForTokens(code);
  } else {
    res.writeHead(400, { 'Content-Type': 'text/html' });
    res.end('<h1>Error: No code found in callback</h1>');
  }
});

server.listen(port, () => {
  console.log(`\nServer is listening on ${redirectUri}`);
  console.log('Please open this URL in your web browser to authenticate:');
  console.log(`\x1b[36m${authUrl}\x1b[0m\n`);
  
  // Try to open browser automatically
  const startCmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${startCmd} "${authUrl.replace(/&/g, '^&')}"`);
});

function exchangeCodeForTokens(code) {
  console.log('Received auth code. Exchanging for tokens...');
  
  const postData = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code'
  }).toString();

  const options = {
    hostname: 'oauth2.googleapis.com',
    path: '/token',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      let data = {};
      try {
        data = JSON.parse(body);
      } catch (e) {
        console.error('Failed to parse response body:', body);
        server.close();
        process.exit(1);
      }
      
      if (data.error) {
        console.error('\nExchange failed:', data.error_description || data.error);
        server.close();
        process.exit(1);
      }

      const refreshToken = data.refresh_token;
      const accessToken = data.access_token;

      if (!refreshToken) {
        console.log('\n\x1b[33mWarning: Google did not return a refresh token.\x1b[0m');
        console.log('This happens if you already authorized this app. To fix this, please:');
        console.log('1. Go to your Google Account Security Settings -> Third-party apps with account access.');
        console.log('2. Remove access for your app.');
        console.log('3. Run this script again and authorize.\n');
      }

      console.log('\n======================================================');
      console.log('🎉 TOKENS RETRIEVED SUCCESSFULLY 🎉');
      console.log('======================================================');
      if (refreshToken) console.log(`GMAIL_REFRESH_TOKEN=${refreshToken}`);
      console.log(`GMAIL_ACCESS_TOKEN=${accessToken}`);
      console.log('======================================================\n');

      // Update .env.local
      updateEnvFile(refreshToken, accessToken);
    });
  });

  req.on('error', (e) => {
    console.error('Request error:', e.message);
    server.close();
    process.exit(1);
  });

  req.write(postData);
  req.end();
}

function updateEnvFile(refreshToken, accessToken) {
  let updatedContent = envContent;
  
  if (refreshToken) {
    if (envContent.match(/^GMAIL_REFRESH_TOKEN=/m)) {
      updatedContent = updatedContent.replace(/^GMAIL_REFRESH_TOKEN=.*$/m, `GMAIL_REFRESH_TOKEN=${refreshToken}`);
    } else {
      updatedContent += `\nGMAIL_REFRESH_TOKEN=${refreshToken}`;
    }
  }

  if (accessToken) {
    if (envContent.match(/^GMAIL_ACCESS_TOKEN=/m)) {
      updatedContent = updatedContent.replace(/^GMAIL_ACCESS_TOKEN=.*$/m, `GMAIL_ACCESS_TOKEN=${accessToken}`);
    } else {
      updatedContent += `\nGMAIL_ACCESS_TOKEN=${accessToken}`;
    }
  }

  try {
    fs.writeFileSync(envPath, updatedContent, 'utf8');
    console.log('✅ Successfully updated GMAIL_REFRESH_TOKEN and GMAIL_ACCESS_TOKEN in your .env.local file!');
  } catch (e) {
    console.error('❌ Could not write to .env.local. Please copy and paste the tokens manually.');
  }

  console.log('\nYou can now restart your dev server with: npm run dev');
  server.close();
  process.exit(0);
}
