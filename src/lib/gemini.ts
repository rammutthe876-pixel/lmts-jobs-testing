import { GoogleGenerativeAI } from "@google/generative-ai";

// @ts-ignore
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || "";
if (!apiKey) console.error("LUMINA DEBUG: No API Key found in environment variables!");
else console.log(`LUMINA DEBUG: API Key found (Prefix: ${apiKey.substring(0, 8)}...)`);

const genAI = new GoogleGenerativeAI(apiKey);

const extractHtml = (text: string) => {
  const doctypeMatch = text.match(/<!DOCTYPE/i);
  const htmlMatch = text.match(/<html/i);
  
  if (doctypeMatch) {
    return text.substring(doctypeMatch.index || 0).replace(/```\w*\s*$/g, '').trim();
  }
  if (htmlMatch) {
    return text.substring(htmlMatch.index || 0).replace(/```\w*\s*$/g, '').trim();
  }

  const backtickMatch = text.match(/```(?:html)?\s*([\s\S]*)/i);
  if (backtickMatch && backtickMatch[1]) {
    return backtickMatch[1].replace(/```\s*$/g, '').trim();
  }

  if (text.length < 50 && !text.includes('<')) {
    return '';
  }

  return text.replace(/```\w*\s*$/g, '').trim();
};

export const streamLandingPage = async (input: string, styleChoice: string, providedApiKey: string | null, onChunk: (chunk: string) => void) => {
  const activeKey = providedApiKey || apiKey;
  const activeGenAI = (providedApiKey && providedApiKey.length > 30) ? new GoogleGenerativeAI(providedApiKey) : genAI;
  const ideaMatch = input.match(/USER IDEA: (.*)/);
  const toneMatch = input.match(/TONE: (.*)/);
  const goalMatch = input.match(/GOAL: (.*)/);
  const colorMatch = input.match(/ACCENT COLOR: (.*)/);

  const userIdea = ideaMatch ? ideaMatch[1] : input;
  const tone = toneMatch ? toneMatch[1] : 'Professional';
  const goal = goalMatch ? goalMatch[1] : 'Conversion';
  const accentColor = colorMatch ? colorMatch[1] : '#3b82f6';

  const prompt = `
Role: Elite Design Engineer.
Task: Create a breathtaking, production-ready, long-form landing page (7-10 sections) for: "${userIdea}".

💎 DESIGN SPECS:
- Style: Modern Premium. Use mesh gradients, deep glassmorphism (backdrop-blur-2xl), and subtle noise.
- Legibility (CRITICAL): Ensure HIGHEST contrast. Primary text MUST be Pure White (#FFFFFF) on dark backgrounds. Use background overlays (bg-black/40) on mesh gradients or images to prevent text merging.
- Typography: 'Outfit' (Headings) + 'Inter' (Body). Tight tracking (-0.05em).
- Sections: Hero (high-impact), Trust Ribbon, Bento Feature Grid, Narrative Deep-dive, Premium Pricing, Global Footer.
- Content: ZERO GENERICS. Use punchy, industry-specific copy tailored strictly to "${userIdea}". No "Lorem Ipsum".
- Motion: Lucide icons + AOS animations on every block.

🚀 TECH:
- Tailwind CSS, Lucide, AOS (all via CDN).
- Initialize: lucide.createIcons(), AOS.init({duration: 1000}).
- Accent: ${accentColor}.

Output: RAW HTML ONLY starting with <!DOCTYPE html>. No markdown.
`;

  const getKeywords = (text: string) => {
    const common = ['tech', 'cyber', 'health', 'fitness', 'finance', 'luxury', 'travel', 'food', 'gaming'];
    return common.filter(k => text.toLowerCase().includes(k));
  };

  const keywords = getKeywords(userIdea);
  const mainImage = keywords.includes('luxury') ? 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200' :
                   keywords.includes('health') ? 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200' :
                   'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200';

  const MOCK_HTML = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lumina | ${userIdea.slice(0, 30)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
    :root { 
      --accent: ${accentColor}; 
      --accent-rgb: ${accentColor.startsWith('#') ? '59, 130, 246' : '59, 130, 246'}; /* Default to blue rgb if not parsed */
    }
    body { font-family: 'Inter', sans-serif; background: #050505; color: white; overflow-x: hidden; }
    h1, h2, h3, h4 { font-family: 'Outfit', sans-serif; }
    .glass { background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(24px); border: 1px solid rgba(255, 255, 255, 0.08); }
    .glass-dark { background: rgba(0, 0, 0, 0.3); backdrop-filter: blur(24px); border: 1px solid rgba(255, 255, 255, 0.05); }
    .glow-mesh { background: radial-gradient(circle at 50% -20%, var(--accent), transparent 70%); opacity: 0.15; position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
    .text-gradient { background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.5) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .accent-glow { filter: drop-shadow(0 0 20px var(--accent)); }
    .bento-item { transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1); }
    .bento-item:hover { transform: translateY(-10px) scale(1.02); border-color: var(--accent); background: rgba(255, 255, 255, 0.04); }
    .btn-premium { position: relative; overflow: hidden; transition: all 0.3s; }
    .btn-premium::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%); transform: scale(0); transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
    .btn-premium:hover::after { transform: scale(1); }
  </style>
</head>
<body class="antialiased selection:bg-white selection:text-black">
  <div class="glow-mesh"></div>
  
  <nav class="fixed top-0 w-full z-[100] p-6">
    <div class="max-w-6xl mx-auto glass rounded-full h-16 flex items-center justify-between px-8">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-[var(--accent)] shadow-[0_0_20px_rgba(var(--accent-rgb),0.5)]"></div>
        <span class="font-bold text-xl tracking-tighter">LUMINA</span>
      </div>
      <div class="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
        <a href="#vision" class="hover:text-white transition-colors">Our Vision</a>
        <a href="#ecosystem" class="hover:text-white transition-colors">Ecosystem</a>
        <a href="#access" class="hover:text-white transition-colors">Elite Access</a>
      </div>
      <button class="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:scale-105 active:scale-95 transition-all">Launch Console</button>
    </div>
  </nav>

  <header id="hero" class="relative pt-44 pb-32 overflow-hidden z-10">
    <div class="max-w-7xl mx-auto px-6 text-center">
      <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-[10px] font-black tracking-widest uppercase text-white/40 mb-8" data-aos="fade-down">
        <span class="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span> Precision Engineered
      </div>
      <h1 class="text-6xl md:text-[120px] font-extrabold tracking-tightest leading-[0.85] text-white brightness-150 mb-12 uppercase italic" data-aos="zoom-out" data-aos-delay="100">
        ${userIdea.split(' ').slice(0, 2).join('<br/>') || 'THE FUTURE'}
      </h1>
      <p class="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-16 leading-relaxed font-light" data-aos="fade-up" data-aos-delay="200">
        Transcending boundaries with <span class="text-white font-medium underline decoration-[var(--accent)] underline-offset-8">${userIdea}</span>. A new standard for digital perfection.
      </p>
      <div class="flex flex-col sm:flex-row gap-6 justify-center items-center" data-aos="fade-up" data-aos-delay="300">
        <button class="px-10 py-5 bg-white text-black font-black rounded-2xl btn-premium shadow-2xl hover:bg-[var(--accent)] hover:text-white transition-colors">Begin Initialization</button>
        <button class="px-10 py-5 glass font-bold rounded-2xl hover:bg-white/10 transition-colors">Request Blueprint</button>
      </div>
    </div>

    <!-- Visual Element -->
    <div class="mt-32 relative max-w-6xl mx-auto px-6" data-aos="perspective-up">
       <div class="glass p-4 rounded-[3rem] border-white/5 relative group">
          <div class="absolute -inset-1 bg-gradient-to-r from-[var(--accent)] to-purple-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <img src="${mainImage}" class="w-full rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100" alt="Platform">
       </div>
    </div>
  </header>

  <section id="vision" class="py-32 relative z-10">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid md:grid-cols-2 gap-20 items-center">
        <div data-aos="fade-right">
          <h2 class="text-4xl md:text-5xl font-bold mb-8 leading-tight">Architecting the <br/> <span class="italic font-light opacity-50">next epoch.</span></h2>
          <p class="text-lg text-white/40 leading-relaxed mb-10">We don't just build, we synthesize. Every pixel of the ${userIdea} platform is curated for maximum impact and surgical precision.</p>
          <div class="space-y-6">
            <div class="flex gap-4 items-start">
               <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0"><i data-lucide="layers" class="w-5 h-5 text-[var(--accent)]"></i></div>
               <div>
                  <h4 class="font-bold text-white">Multi-Layer Architecture</h4>
                  <p class="text-sm text-white/30">Redundant systems ensuring 99.99% operational velocity.</p>
               </div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-6" data-aos="fade-left">
           <div class="glass p-8 rounded-3xl bento-item">
              <span class="text-3xl font-black block mb-4">20K+</span>
              <span class="text-xs text-white/40 uppercase tracking-widest">Active Nodes</span>
           </div>
           <div class="glass p-8 rounded-3xl bento-item translate-y-12">
              <span class="text-3xl font-black block mb-4">42ms</span>
              <span class="text-xs text-white/40 uppercase tracking-widest">Global Latency</span>
           </div>
        </div>
      </div>
    </div>
  </section>

  <footer class="py-20 border-t border-white/5 mt-32 relative z-10">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
      <div class="flex items-center gap-3">
        <div class="w-6 h-6 rounded-md bg-[var(--accent)]"></div>
        <span class="font-bold text-lg tracking-tighter uppercase opacity-50">Lumina Studio</span>
      </div>
      <div class="flex gap-10 text-xs font-bold text-white/30 uppercase tracking-widest">
        <a href="#" class="hover:text-white transition-colors">Privacy Core</a>
        <a href="#" class="hover:text-white transition-colors">Protocol</a>
        <a href="#" class="hover:text-white transition-colors">Neural Network</a>
      </div>
      <p class="text-[10px] text-white/20 uppercase tracking-[0.3em]">© 2026 Lumina Entities Group</p>
    </div>
  </footer>

  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script>
    window.addEventListener('load', () => {
      AOS.init({ duration: 1000, once: true, easing: 'ease-out-cubic' });
      lucide.createIcons();
    });
  </script>
</body>
</html>`;

  try {
    if (!apiKey || apiKey.length < 30) {
      throw new Error("API_KEY_INVALID");
    }

    // Use gemini-flash-latest confirmed working in 2026.
    const modelName = "gemini-flash-latest";
    console.log(`LUMINA: Using model ${modelName}`);
    
    const model = activeGenAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContentStream(prompt);

    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      const extracted = extractHtml(fullText);
      if (extracted) onChunk(extracted);
    }
    return extractHtml(fullText);
  } catch (error: any) {
    const errorMsg = error.message || '';
    console.error("LUMINA CORE ERROR:", errorMsg);
    
    // Fallback to gemini-3-flash-preview if latest alias fails
    if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('403')) {
       try {
         console.log("LUMINA: Attempting fallback to gemini-3-flash-preview...");
         const fallbackModel = activeGenAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
         const result = await fallbackModel.generateContentStream(prompt);
         let fullText = "";
         for await (const chunk of result.stream) {
           const chunkText = chunk.text();
           fullText += chunkText;
           const extracted = extractHtml(fullText);
           if (extracted) onChunk(extracted);
         }
         return extractHtml(fullText);
       } catch (fallbackError) {
         console.error("LUMINA: Fallback also failed.", fallbackError);
       }
    }

    if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('API_KEY_INVALID') || errorMsg.includes('403')) {
      console.error("QUOTA_ERROR: Visit https://aistudio.google.com/app/apikey to check your limits or create a new key.");
      const demoError = new Error("QUOTA_EXCEEDED_DEMO_RETRY");
      (demoError as any).mockHtml = MOCK_HTML;
      throw demoError;
    }
    
    throw error;
  }
};

export const streamRefinement = async (currentHtml: string, history: { role: 'user' | 'model', content: string }[], providedApiKey: string | null, onChunk: (chunk: string) => void) => {
  const activeKey = providedApiKey || apiKey;
  const activeGenAI = (providedApiKey && providedApiKey.length > 30) ? new GoogleGenerativeAI(providedApiKey) : genAI;
  const prompt = `
You are a World-Class Design Engineer. Refine the existing landing page based on the instructions.

CURRENT HTML:
\`\`\`html
${currentHtml}
\`\`\`

INSTRUCTIONS:
${history.filter(m => m.role === 'user').map(m => m.content).join('\n')}

🎯 TASK:
Update the HTML to incorporate the changes.
- IMPORTANT: Return the ENTIRE updated HTML document. DO NOT shorten or remove existing sections unless explicitly asked. The site must remain COMPREHENSIVE and LONG-FORM.
- Return ONLY the complete, updated HTML file starting with <!DOCTYPE html>.
- Ensure all styles and scripts remain functional.
- DO NOT add conversational filler.
`;

  try {
    if (!apiKey || apiKey.length < 30) {
      throw new Error("API_KEY_INVALID");
    }

    const modelName = "gemini-flash-latest";
    const model = activeGenAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContentStream(prompt);
    
    let fullText = "";
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      const extracted = extractHtml(fullText);
      if (extracted) onChunk(extracted);
    }
    return extractHtml(fullText);
  } catch (error: any) {
    const errorMsg = error.message || '';
    console.error("LUMINA REFINEMENT ERROR:", errorMsg);

    if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('403')) {
      try {
        console.log("LUMINA: Refinement fallback to gemini-3-flash-preview...");
        const fallbackModel = activeGenAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const result = await fallbackModel.generateContentStream(prompt);
        let fullText = "";
        for await (const chunk of result.stream) {
          const chunkText = chunk.text();
          fullText += chunkText;
          const extracted = extractHtml(fullText);
          if (extracted) onChunk(extracted);
        }
        return extractHtml(fullText);
      } catch (fallbackError) {
        console.error("LUMINA: Refinement fallback failed.");
      }
    }

    if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('API_KEY_INVALID')) {
      const updated = currentHtml.replace(/<title>.*<\/title>/, `<title>Lumina - Refined Experience</title>`);
      onChunk(updated);
      return updated;
    }
    throw error;
  }
};

const getMockPosterHtml = (topic: string, layout: string, sourceText: string, synthesisType: string) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Notebook Guide | ${topic}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Inter:wght@300;400;500&display=swap');
    body { margin: 0; background: #f8fafc; color: #0f172a; font-family: 'Inter', sans-serif; min-height: 100vh; padding: 2rem; display: flex; justify-content: center; align-items: flex-start; }
    .notebook-page { width: 100%; max-width: 800px; background: white; border-radius: 1.5rem; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1); overflow: hidden; border: 1px solid #e2e8f0; position: relative; }
    .outfit { font-family: 'Outfit', sans-serif; }
    .accent-bg { background: #3b82f6; }
    .glass-card { background: rgba(255,255,255,0.8); backdrop-filter: blur(10px); border: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="notebook-page">
    <div class="h-2 accent-bg w-full"></div>
    <div class="p-12 space-y-12">
      <!-- Header -->
      <div class="space-y-4">
        <div class="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px]">
          <i data-lucide="notebook-tabs" class="w-4 h-4"></i>
          NotebookLM Synthesis / ${layout} / ${synthesisType}
        </div>
        <h1 class="text-5xl font-bold outfit leading-tight text-slate-900 uppercase">
          ${topic}
        </h1>
        <h2 class="text-xl font-medium text-slate-500 max-w-2xl leading-relaxed">
          Automated intelligent overview synthesized from ${sourceText ? 'provided source materials' : 'global knowledge base'}.
        </h2>
      </div>

      <!-- Main Sections -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="space-y-6">
          <div class="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
            <h3 class="font-bold outfit flex items-center gap-2 text-slate-800">
              <i data-lucide="sparkles" class="w-4 h-4 text-blue-500"></i> Key Insights
            </h3>
            <ul class="space-y-2 text-sm text-slate-600">
              <li class="flex gap-2"><span>•</span> <span>Foundational concepts of ${topic} analyzed.</span></li>
              <li class="flex gap-2"><span>•</span> <span>Critical patterns identified in modern frameworks.</span></li>
              <li class="flex gap-2"><span>•</span> <span>Strategic implications for information design.</span></li>
            </ul>
          </div>
          
          <div class="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3">
            <h3 class="font-bold outfit flex items-center gap-2 text-blue-800">
              <i data-lucide="layers" class="w-4 h-4 text-blue-500"></i> Main Concepts
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 rounded-full bg-white border border-blue-200 text-[10px] font-bold text-blue-600 uppercase">Architecture</span>
              <span class="px-3 py-1 rounded-full bg-white border border-blue-200 text-[10px] font-bold text-blue-600 uppercase">Synthesis</span>
              <span class="px-3 py-1 rounded-full bg-white border border-blue-200 text-[10px] font-bold text-blue-600 uppercase">Future Scale</span>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="p-8 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-4">
             <i data-lucide="info" class="w-8 h-8 text-slate-300"></i>
             <p class="text-xs text-slate-400 max-w-[200px]">
               Deep dive data visualization for ${topic} would appear in this specialized node.
             </p>
          </div>
          
          <div class="relative rounded-2xl overflow-hidden h-48">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
              <div class="text-white text-[10px] font-bold uppercase tracking-widest opacity-80">Visual Reference 01</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="pt-12 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <div>Generated by Lumina Architect</div>
        <div class="flex gap-4">
          <span>Rev 1.0</span>
          <span>© 2026</span>
        </div>
      </div>
    </div>
  </div>
  <script>lucide.createIcons();</script>
</body>
</html>`;

export const streamPoster = async (topic: string, styleChoice: string, layout: string, sourceText: string, synthesisType: string, providedApiKey: string | null, onChunk: (chunk: string) => void) => {
  const activeKey = providedApiKey || apiKey;
  const activeGenAI = (providedApiKey && providedApiKey.length > 30) ? new GoogleGenerativeAI(providedApiKey) : genAI;
  const prompt = `
Role: World-Class Information Architect & NotebookLM Specialist.
Task: Create a breathtaking, structured "NOTEBOOK GUIDE" for the topic: "${topic}".

SYNTHESIS GOAL: ${synthesisType}
LAYOUT: ${layout}
SOURCE DATA: "${sourceText || 'General Knowledge Base'}"

💎 DESIGN SYSTEM:
1. Aesthetic: Clean, premium, scholarly document-like feel. Use White/Light backgrounds by default unless ${styleChoice} is 'Cyberpunk' or 'Modern Dark'.
2. Typography: 
   - Headers: 'Outfit' (Bold, Tracking-tighter).
   - Body: 'Inter' (Medium, Leading-relaxed).
3. Components: Use rounded-3xl cards, glassmorphic borders, and high-quality Lucide icons.
4. Content Sections:
   - Synthesis of "${topic}" based on ${synthesisType}.
   - Include "Key Insights", "Main Concepts", and "Deep Dive Notes".
   - If Source Data is provided, cite it accurately.

🚀 FRONTEND TECH:
- Tailwind CSS v3 via CDN.
- Lucide Icons (lucide.createIcons() call required at the end).
- Standard A4 Aspect Ratio container (max-width: 800px) centered on screen.

Output: RAW HTML ONLY starting with <!DOCTYPE html>. No markdown filler.
`;

  try {
    if (!apiKey || apiKey.length < 30) {
      throw new Error("API_KEY_INVALID");
    }

    const modelName = "gemini-1.5-flash";
    console.log(`LUMINA: Poster using model ${modelName}`);
    
    try {
      const model = activeGenAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContentStream(prompt);

      let fullText = "";
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        const extracted = extractHtml(fullText);
        if (extracted) onChunk(extracted);
      }
      return extractHtml(fullText);
    } catch (innerError: any) {
      const innerMsg = innerError.message || '';
      console.warn("LUMINA: Poster primary model failed, trying fallback...", innerMsg);
      
      const fallbackModel = activeGenAI.getGenerativeModel({ model: "gemini-1.5-pro" });
      const result = await fallbackModel.generateContentStream(prompt);
      let fullText = "";
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        const extracted = extractHtml(fullText);
        if (extracted) onChunk(extracted);
      }
      return extractHtml(fullText);
    }
  } catch (error: any) {
    const errorMsg = error.message || '';
    const fallbackHtml = getMockPosterHtml(topic, layout, sourceText, synthesisType);
    
    if (errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('API_KEY_INVALID') || errorMsg.includes('403')) {
      const demoError = new Error("QUOTA_EXCEEDED_DEMO_RETRY");
      (demoError as any).mockHtml = fallbackHtml;
      throw demoError;
    }
    
    const designError = new Error(errorMsg);
    (designError as any).mockHtml = fallbackHtml;
    throw designError;
  }
};
