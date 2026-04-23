import { streamPoster } from '../src/lib/gemini.js';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  console.log("Testing streamPoster...");
  try {
    const result = await streamPoster("Cyberpunk City", "Modern Dark", (chunk) => {
      console.log("Chunk received, length:", chunk.length);
    });
    console.log("Result received, total length:", result.length);
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
