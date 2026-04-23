import { GoogleGenerativeAI } from "@google/generative-ai";

// @ts-ignore
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

const extractHtml = (text: string) => {
  const doctypeMatch = text.match(/<!DOCTYPE/i);
  const htmlMatch = text.match(/<html/i);
  
  let startIdx = -1;
  if (doctypeMatch && doctypeMatch.index !== undefined) {
    startIdx = doctypeMatch.index;
  } else if (htmlMatch && htmlMatch.index !== undefined) {
    startIdx = htmlMatch.index;
  }

  if (startIdx !== -1) {
    let cleaned = text.substring(startIdx);
    return cleaned.replace(/```\s*$/g, '').trim();
  }

  let cleaned = text.replace(/^[\s\S]*?```[a-z]*\s*/i, '');
  
  if (/^`*$/.test(cleaned.trim()) || /^[a-z]*$/i.test(cleaned.trim())) {
    return '';
  }

  return cleaned.replace(/```\s*$/g, '').trim();
};

export const streamLandingPage = async (input: string, styleChoice: string, onChunk: (chunk: string) => void) => {
  const hasCustomPrompt = input.includes('\n\nUSER IDEA:');
  const systemPrompt = hasCustomPrompt ? input.split('\n\nUSER IDEA:')[0] : `
You are a World-Class Design Engineer and Lead Creative Director at a top-tier digital agency.
Your mission is to engineer a COMPETITION-WINNING, production-ready landing page that sets new standards in web design.
`;
  
  const ideaMatch = input.match(/USER IDEA: (.*)/);
  const toneMatch = input.match(/TONE: (.*)/);
  const goalMatch = input.match(/GOAL: (.*)/);
  const colorMatch = input.match(/ACCENT COLOR: (.*)/);

  const userIdea = ideaMatch ? ideaMatch[1] : input;
  const tone = toneMatch ? toneMatch[1] : 'Professional';
  const goal = goalMatch ? goalMatch[1] : 'Conversion';
  const accentColor = colorMatch ? colorMatch[1] : '#3b82f6';

  const prompt = `
${systemPrompt}

🚀 WORLD-CLASS DYNAMIC MANDATE (GENERATE FULLY FUNCTIONAL EXPERIENCES):
1. **Modern Aesthetics**: The UI MUST be gorgeous.
   - Design: Use Tailwind CSS for beautiful styling. Use soft gradients, deep shadows, rounded corners, and glassmorphism.
   - Layout: Construct a modern "Bento Grid" or sleek flexbox layouts. Avoid generic, boring structures.
   - Speed Constraint: Achieve this beauty efficiently. Do NOT generate massive datasets or over-complicated structural wrappers.
2. **Visual Dynamics (Motion Design)**:
   - Use 'Animate on Scroll' (AOS) or 'GSAP' from CDN (e.g., https://unpkg.com/aos@next/dist/aos.js) for entrance animations.
   - Hero Section: Use high-impact motion (gradient animations, floating elements).
   - Interaction feedback: Clear hover states, active tab indicators, and button press effects.

3. **High-Value Assets**:
   - Images: Use reliable placeholders like https://picsum.photos/seed/{random}/800/600 (unique numeric seeds).
   - Icons: Use Lucide (https://unpkg.com/lucide@latest).
   - Speed Mandate: Minimize HTML length. Generate tight, efficient Tailwind code. Guarantee 15-20s completion.

🎨 DESIGN DNA (Style: ${styleChoice}):
- Tone: ${tone} | Goal: ${goal} | Accent: ${accentColor}
- FATAL: Output RAW HTML ONLY. No markdown.
USER VISION: "${userIdea}"
`;

const MOCK_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lumina Dynamic Experience</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
    body { font-family: 'Space Grotesk', sans-serif; scroll-behavior: smooth; }
    .glass { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
  </style>
</head>
<body x-data="{ mobileMenu: false, tab: 'vision' }" class="bg-[#030303] text-white antialiased overflow-x-hidden">
  <nav class="p-6 glass sticky top-0 z-50 flex justify-between items-center px-10">
    <div class="font-bold text-2xl tracking-tighter flex items-center gap-2">
      <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20"></div> LUMINA
    </div>
    
    <div class="hidden md:flex gap-8 text-sm font-medium text-white/60">
      <a href="#vision" class="hover:text-white transition-colors">Vision</a>
      <a href="#features" class="hover:text-white transition-colors">Architecture</a>
      <a href="#demo" class="hover:text-white transition-colors">Dynamic Demo</a>
    </div>

    <button @click="mobileMenu = !mobileMenu" class="md:hidden text-white">
       <svg x-show="!mobileMenu" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
       <svg x-show="mobileMenu" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>

    <div x-show="mobileMenu" x-transition class="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 text-2xl font-bold">
        <a @click="mobileMenu = false" href="#vision">Vision</a>
        <a @click="mobileMenu = false" href="#features">Architecture</a>
        <a @click="mobileMenu = false" href="#demo">Dynamic Demo</a>
    </div>
  </nav>

  <main class="max-w-6xl mx-auto px-6 py-32">
    <div id="vision" class="text-center mb-32">
      <h1 class="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[0.9]">
        DYNAMIC <br/> <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">ARCHITECTURES.</span>
      </h1>
      <p class="text-xl text-white/40 max-w-2xl mx-auto mb-10">
        LUMINA creates production-grade, functional websites. This demo showcases real-time interactivity and component state logic.
      </p>
      <div class="flex gap-4 justify-center">
        <button class="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">Get Started</button>
        <button class="px-8 py-4 glass rounded-full font-bold hover:bg-white/5 transition-colors">View Demo</button>
      </div>
    </div>
  </main>
</body>
</html>`;

  try {
    if (!apiKey) {
      console.warn("No API key found. Streaming mock HTML fallback.");
      const chunks = MOCK_HTML.match(/.{1,110}/g) || [];
      let currentMockHtml = "";
      for (const chunk of chunks) {
        currentMockHtml += chunk;
        onChunk(currentMockHtml);
        await new Promise(resolve => setTimeout(resolve, 80)); // Simulate AI typing latency
      }
      return extractHtml(currentMockHtml);
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContentStream(prompt);
    
    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      onChunk(extractHtml(fullText));
    }
    return extractHtml(fullText);
  } catch (error: any) {
    if (error.message?.includes('429')) {
      console.warn("Quota exceeded. Falling back to Demo Mode.");
      const chunks = MOCK_HTML.match(/.{1,110}/g) || [];
      let currentMockHtml = "";
      for (const chunk of chunks) {
        currentMockHtml += chunk;
        onChunk(currentMockHtml);
        await new Promise(resolve => setTimeout(resolve, 80));
      }
      return extractHtml(currentMockHtml);
    }
    console.error("Error streaming landing page:", error);
    throw error;
  }
};

export const streamRefinement = async (currentHtml: string, history: { role: 'user' | 'model', content: string }[], onChunk: (chunk: string) => void) => {
  const prompt = `
You are a World-Class Design Engineer. Refine the existing landing page based on the conversation history.

CURRENT HTML:
\`\`\`html
${currentHtml}
\`\`\`

CONVERSATION HISTORY:
${history.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n')}

🎯 TASK:
Modify the HTML to incorporate the latest instruction while maintaining quality.
- Navigation Fix: Ensure href="#" links do not reload the page.
- Return ONLY the complete, updated HTML file starting with <!DOCTYPE html>.
`;

  try {
    if (!apiKey) {
      const response = currentHtml.replace('Offline Experience', 'Refined Offline Experience');
      const chunks = response.match(/.{1,110}/g) || [];
      let currentMockHtml = "";
      for (const chunk of chunks) {
        currentMockHtml += chunk;
        onChunk(currentMockHtml);
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      return extractHtml(currentMockHtml);
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContentStream(prompt);
    
    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      onChunk(extractHtml(fullText));
    }
    return extractHtml(fullText);
  } catch (error: any) {
    if (error.message?.includes('429')) {
      const resp = currentHtml.replace('Dynamic', 'Refined Demo');
      const chunks = resp.match(/.{1,110}/g) || [];
      let currentMockHtml = "";
      for (const chunk of chunks) {
        currentMockHtml += chunk;
        onChunk(currentMockHtml);
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      return extractHtml(currentMockHtml);
    }
    console.error("Error streaming refinement:", error);
    throw error;
  }
};
