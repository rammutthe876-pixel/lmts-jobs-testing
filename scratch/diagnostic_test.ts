import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function testKey(apiKey: string, label: string) {
    console.log(`\n--- Testing ${label} (Starts with: ${apiKey.substring(0, 10)}) ---`);
    if (!apiKey || apiKey.length < 10) {
        console.error("Invalid API key");
        return;
    }
    
    const genAI = new GoogleGenerativeAI(apiKey);
    
    try {
        console.log("Listing available models...");
        // Use the lower-level fetch if possible, or just the SDK's listModels if it works
        // The SDK usually has listModels on the genAI object or similar
        // Actually, let's just try to hit the endpoint directly to see what we get
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data: any = await response.json();
        if (data.models) {
            console.log("Available models:", data.models.map((m: any) => m.name.replace('models/', '')).join(', '));
        } else {
            console.log("Could not list models:", JSON.stringify(data));
        }

        const models = ["gemini-flash-latest", "gemini-3-flash-preview", "gemini-2.5-flash"];
        
        for (const modelName of models) {
            try {
                console.log(`Trying ${modelName}...`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Say 'Success'");
                console.log(`✅ Success with ${modelName}:`, result.response.text());
                return true;
            } catch (e: any) {
                console.error(`❌ ${modelName} failed: ${e.message}`);
            }
        }
    } catch (e: any) {
        console.error("General error:", e.message);
    }
    return false;
}

async function run() {
    // Try Workspace .env first
    const wsPath = join(__dirname, '..', 'Lumina_Workspace', '.env');
    if (fs.existsSync(wsPath)) {
        const wsEnv = dotenv.parse(fs.readFileSync(wsPath));
        const wsKey = wsEnv.VITE_GEMINI_API_KEY || wsEnv.GEMINI_API_KEY;
        await testKey(wsKey, "Workspace .env");
    }

    // Try Root .env
    const rootEnv = dotenv.parse(fs.readFileSync(join(__dirname, '..', '.env')));
    const rootKey = rootEnv.VITE_GEMINI_API_KEY || rootEnv.GEMINI_API_KEY;
    await testKey(rootKey, "Root .env");
}

run();
