import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("FATAL: No API key found in .env file.");
  process.exit(1);
}

console.log(`Using API Key: ${apiKey.substring(0, 8)}...`);

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-8b" });

async function run() {
  try {
    console.log("Testing connection to Gemini API...");
    const result = await model.generateContent("Hello, are you working?");
    const response = await result.response;
    const text = response.text();
    console.log("SUCCESS! API Response:");
    console.log(text);
  } catch (error) {
    console.error("FAILED to connect to API:");
    console.error(error.message);
    if (error.message.includes("429") || error.message.includes("quota")) {
      console.error("REASON: Quota Exceeded. You need a new key or wait for reset.");
    } else if (error.message.includes("API_KEY_INVALID")) {
      console.error("REASON: The API key is invalid.");
    }
  }
}

run();
