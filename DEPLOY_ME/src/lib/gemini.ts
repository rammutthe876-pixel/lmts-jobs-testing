import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const extractHtml = (text: string) => {
  // Find the first occurrence of <!DOCTYPE or <html (case-insensitive)
  const doctypeMatch = text.match(/<!DOCTYPE/i);
  const htmlMatch = text.match(/<html/i);
  
  let startIdx = -1;
  if (doctypeMatch && doctypeMatch.index !== undefined) {
    startIdx = doctypeMatch.index;
  } else if (htmlMatch && htmlMatch.index !== undefined) {
    startIdx = htmlMatch.index;
  }

  // If we found a starting tag, return everything from there
  if (startIdx !== -1) {
    let cleaned = text.substring(startIdx);
    // Remove any trailing markdown closure
    return cleaned.replace(/```\s*$/g, '').trim();
  }

  // Fallback: If no tag found yet, try to strip markdown markers
  let cleaned = text.replace(/^[\s\S]*?```[a-z]*\s*/i, '');
  
  // If it's just backticks or markers, return empty to avoid flickering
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
  
  // Extract new parameters if they exist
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
1. **Interactive Logic**: The website must be ALIVE. Include vanilla JS or lightweight script tags for:
   - Functional Mobile Nav: Mobile menu must toggle (fade/slide) on click.
   - Component State: Tabs must actually switch content, Accordions must expand/collapse.
   - Form Emulation: Submit buttons should show a "Success" state or toast without reloading.
   - Smooth Navigation: All anchor links must use smooth scroll logic (window.scrollTo).

2. **Visual Dynamics (Motion Design)**:
   - Use 'Animate on Scroll' (AOS) or 'GSAP' from CDN (e.g., https://unpkg.com/aos@next/dist/aos.js) for entrance animations.
   - Hero Section: Use high-impact motion (gradient animations, floating elements).
   - Interaction feedback: Clear hover states, active tab indicators, and button press effects.

3. **High-Value Assets**:
   - Images: Use high-quality Unsplash URLs (https://source.unsplash.com/featured/?topic) or Lorem Picsum.
   - Icons: Use Lucide (https://unpkg.com/lucide@latest) or FontAwesome (via CDN).
   - Typography: Use Google Fonts for a premium feel.

4. **Architectural Excellence**:
   - Layout: Modern "Bento Grid" or "Clean Canvas" with perfect 8px grid alignment.
   - Structure: Semantic HTML5 (<header>, <main>, <section>, <footer>).
   - Responsiveness: Flawless layout from 320px to 4K resolutions.

🎨 DESIGN DNA (Style: ${styleChoice}):
- Tone: ${tone} | Goal: ${goal} | Accent: ${accentColor}
- Output: ONE COMPLETE, production-ready HTML file with internal <style> and <script>.

EVERYTHING MUST WORK. No dead links. No broken buttons.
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
    
    <!-- Desktop Nav -->
    <div class="hidden md:flex gap-8 text-sm font-medium text-white/60">
      <a href="#vision" class="hover:text-white transition-colors">Vision</a>
      <a href="#features" class="hover:text-white transition-colors">Architecture</a>
      <a href="#demo" class="hover:text-white transition-colors">Dynamic Demo</a>
    </div>

    <!-- Mobile Toggle -->
    <button @click="mobileMenu = !mobileMenu" class="md:hidden text-white">
       <svg x-show="!mobileMenu" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
       <svg x-show="mobileMenu" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>

    <!-- Mobile Menu Overlay -->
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

    <div id="demo" class="p-12 glass rounded-[3rem] mb-32">
      <div class="flex flex-col md:flex-row gap-12">
        <div class="md:w-1/3">
           <h2 class="text-3xl font-bold mb-4">State Control</h2>
           <p class="text-white/40 text-sm mb-6">Switch between tabs to see real-time component re-rendering.</p>
           <div class="flex flex-col gap-2">
              <button @click="tab = 'vision'" :class="tab === 'vision' ? 'bg-blue-600' : 'bg-white/5'" class="p-4 rounded-xl text-left font-bold transition-all">Neural Vision</button>
              <button @click="tab = 'logic'" :class="tab === 'logic' ? 'bg-indigo-600' : 'bg-white/5'" class="p-4 rounded-xl text-left font-bold transition-all">Digital Logic</button>
              <button @click="tab = 'motion'" :class="tab === 'motion' ? 'bg-purple-600' : 'bg-white/5'" class="p-4 rounded-xl text-left font-bold transition-all">Motion Design</button>
           </div>
        </div>
        <div class="flex-1 bg-white/5 rounded-2xl p-8 min-h-[300px] flex items-center justify-center border border-white/5 relative overflow-hidden">
           <div x-show="tab === 'vision'" class="text-center">
              <div class="text-6xl mb-4 text-blue-400">👁️</div>
              <h3 class="text-2xl font-bold">Neural Engine</h3>
              <p class="text-white/40">Visualizing data with 99% accuracy.</p>
           </div>
           <div x-show="tab === 'logic'" class="text-center">
              <div class="text-6xl mb-4 text-indigo-400">🧠</div>
              <h3 class="text-2xl font-bold">Core Intelligence</h3>
              <p class="text-white/40">Processing complex architectural nodes.</p>
           </div>
           <div x-show="tab === 'motion'" class="text-center">
              <div class="text-6xl mb-4 text-purple-400">✨</div>
              <h3 class="text-2xl font-bold">Fluid Motion</h3>
              <p class="text-white/40">Silky smooth interactions at 120fps.</p>
           </div>
        </div>
      </div>
    </div>

    <div class="text-center border-t border-white/10 pt-16">
       <p class="text-white/20 text-xs font-mono uppercase tracking-[0.3em]">LUMINA PROJECT &copy; 2026</p>
    </div>
  </main>
</body>
</html>`;

  try {
    if (!process.env.GEMINI_API_KEY) {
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

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContentStream(prompt);
    
    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      onChunk(extractHtml(fullText));
    }
    return extractHtml(fullText);
  } catch (error: any) {
    if (error.message?.includes('429') || error.message?.includes('404')) {
      console.warn("Quota exceeded or model not found. Falling back to Demo Mode.");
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
    if (!process.env.GEMINI_API_KEY) {
      const response = currentHtml.replace('Offline Experience', 'Refined Offline Experience');
      // Just simulate streaming the same thing back with a tiny change
      const chunks = response.match(/.{1,110}/g) || [];
      let currentMockHtml = "";
      for (const chunk of chunks) {
        currentMockHtml += chunk;
        onChunk(currentMockHtml);
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      return extractHtml(currentMockHtml);
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContentStream(prompt);
    
    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      onChunk(extractHtml(fullText));
    }
    return extractHtml(fullText);
  } catch (error: any) {
    if (error.message?.includes('429') || error.message?.includes('404')) {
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
