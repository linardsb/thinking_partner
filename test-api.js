#!/usr/bin/env node

/**
 * Test script to verify Anthropic API key and check account status
 */

const Anthropic = require('@anthropic-ai/sdk');
const fs = require('fs');
const path = require('path');

// Read .env.local file manually
const envPath = path.join(__dirname, '.env.local');
let apiKey = null;

try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/ANTHROPIC_API_KEY=(.+)/);
  if (match) {
    apiKey = match[1].trim();
  }
} catch (error) {
  console.error('❌ ERROR: Could not read .env.local file');
  process.exit(1);
}

if (!apiKey) {
  console.error('❌ ERROR: ANTHROPIC_API_KEY not found in .env.local');
  process.exit(1);
}

console.log('🔍 Testing Anthropic API Key...\n');
console.log('API Key (first 20 chars):', apiKey.substring(0, 20) + '...');
console.log('API Key length:', apiKey.length);
console.log('');

const anthropic = new Anthropic({
  apiKey: apiKey,
});

async function testAPI() {
  try {
    console.log('📡 Sending test request to Claude API...\n');

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 50,
      messages: [
        {
          role: 'user',
          content: 'Say "Hello, API test successful!"'
        }
      ]
    });

    console.log('✅ SUCCESS! API is working correctly.\n');
    console.log('Response from Claude:');
    console.log(message.content[0].text);
    console.log('');
    console.log('📊 Usage stats:');
    console.log('- Input tokens:', message.usage.input_tokens);
    console.log('- Output tokens:', message.usage.output_tokens);
    console.log('');
    console.log('✨ Your Anthropic API is fully functional!');

  } catch (error) {
    console.error('❌ ERROR: API request failed\n');
    console.error('Error type:', error.constructor.name);
    console.error('Status:', error.status);
    console.error('Message:', error.message);

    if (error.message.includes('credit balance')) {
      console.error('\n💳 CREDIT ISSUE DETECTED:');
      console.error('Your API key is valid, but your account has insufficient credits.');
      console.error('\nTo resolve this:');
      console.error('1. Visit: https://console.anthropic.com/settings/plans');
      console.error('2. Check your current credit balance');
      console.error('3. Purchase additional credits or verify your PRO plan benefits');
      console.error('4. If you have a PRO plan, ensure your monthly credits haven\'t been exhausted');
    } else if (error.status === 401) {
      console.error('\n🔑 AUTHENTICATION ISSUE:');
      console.error('Your API key appears to be invalid or expired.');
      console.error('Please verify your key at: https://console.anthropic.com/settings/keys');
    } else {
      console.error('\nFull error details:', JSON.stringify(error, null, 2));
    }

    process.exit(1);
  }
}

testAPI();
