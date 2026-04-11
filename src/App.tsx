import React, { useState, useEffect, useRef, useMemo } from 'react';
import { streamLandingPage, streamRefinement } from './lib/gemini';
import { Preview } from './components/Preview';
import { ChatPanel } from './components/ChatPanel';
import { Button } from './components/ui/button';
import { Textarea } from './components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Label } from './components/ui/label';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { soundManager } from './lib/sounds';
import { 
  Sparkles, 
  Download, 
  Copy, 
  History, 
  Monitor, 
  Smartphone, 
  Tablet,
  Code2,
  Eye,
  Loader2,
  Trash2,
  Moon,
  Sun,
  ChevronRight,
  Layers,
  Zap,
  ShieldCheck,
  Palette,
  RefreshCw,
  Settings2,
  Terminal,
  Wand2,
  Cpu,
  Plus,
  Mic,
  MicOff,
  Bot,
  MessageSquare,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';

// --- Futuristic Components ---

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-primary/50 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-primary/10"
        />
      </motion.div>
      <motion.div
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-primary rounded-full pointer-events-none z-[9999] hidden md:block shadow-[0_0_15px_rgba(var(--primary),1)]`}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
};

const NeuralBackground = ({ isDarkMode }: { isDarkMode: boolean }) => (
  <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-700 ${isDarkMode ? 'bg-[#030303]' : 'bg-white'}`}>
    {/* Colorful Mesh Glowing Orbs */}
    {isDarkMode ? (
      <>
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/30 blur-[150px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[30%] right-[-15%] w-[50%] h-[70%] bg-blue-600/20 blur-[150px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] bg-emerald-600/10 blur-[150px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
        <div className="absolute top-[40%] left-[40%] w-[40%] h-[40%] bg-fuchsia-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '14s', animationDelay: '1s' }} />
      </>
    ) : (
      <>
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-200/40 blur-[150px] rounded-full mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[30%] right-[-15%] w-[50%] h-[70%] bg-blue-200/40 blur-[150px] rounded-full mix-blend-multiply animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] bg-emerald-200/20 blur-[150px] rounded-full mix-blend-multiply animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
      </>
    )}

    {/* Crisp Grid overlay */}
    <div className={`absolute inset-0 bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_60%,transparent_100%)] ${isDarkMode ? 'bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)]'}`} />
    
    <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${isDarkMode ? 'via-black/40 to-black/80' : 'via-white/40 to-white/80'}`} />
    
    {/* Floating Particles */}
    {[...Array(isDarkMode ? 30 : 15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ 
          x: Math.random() * 100 + '%', 
          y: Math.random() * 100 + '%',
          opacity: Math.random() * (isDarkMode ? 0.8 : 0.3)
        }}
        animate={{ 
          y: [null, '-100%'],
          opacity: [0, isDarkMode ? 0.8 : 0.3, 0]
        }}
        transition={{ 
          duration: Math.random() * 10 + 15, 
          repeat: Infinity, 
          ease: "linear",
          delay: Math.random() * 10
        }}
        className={`absolute w-1.5 h-1.5 rounded-full blur-[1px] ${isDarkMode ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'bg-primary/20'}`}
      />
    ))}
  </div>
);

const ProjectStats = ({ project }: { project: Project }) => (
  <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-primary/5 border border-primary/10">
    <div className="text-center">
      <p className="text-[8px] font-black text-muted-foreground uppercase tracking-tighter">Nodes</p>
      <p className="text-xs font-bold text-primary">{project.messages.length}</p>
    </div>
    <div className="text-center border-x border-primary/10">
      <p className="text-[8px] font-black text-muted-foreground uppercase tracking-tighter">Version</p>
      <p className="text-xs font-bold text-primary">v{Math.floor(project.messages.length / 2) + 1}.0</p>
    </div>
    <div className="text-center">
      <p className="text-[8px] font-black text-muted-foreground uppercase tracking-tighter">Health</p>
      <p className="text-xs font-bold text-green-500">99%</p>
    </div>
  </div>
);

const MagneticButton = ({ children, onClick, disabled, className }: { children: React.ReactNode, onClick?: () => void, disabled?: boolean, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="relative"
    >
      <Button onClick={onClick} disabled={disabled} className={className}>
        {children}
      </Button>
    </motion.div>
  );
};

// --- Types ---

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface Project {
  id: string;
  name: string;
  idea: string;
  style: string;
  html: string;
  messages: Message[];
  timestamp: number;
}

const DESIGN_SYSTEMS = [
  { id: 'Modern Dark', name: 'Midnight SaaS', icon: <Moon className="w-4 h-4" />, desc: 'Deep blacks, neon accents, high-end tech feel.' },
  { id: 'Clean Minimal', name: 'Pure Canvas', icon: <Sun className="w-4 h-4" />, desc: 'Maximum whitespace, crisp typography, airy feel.' },
  { id: 'Brutalist', name: 'Neo-Brutalist', icon: <Layers className="w-4 h-4" />, desc: 'Bold borders, high contrast, creative energy.' },
  { id: 'Luxury Gold', name: 'Prestige', icon: <Palette className="w-4 h-4" />, desc: 'Serif fonts, gold accents, premium elegance.' },
  { id: 'Soft Glassmorphism', name: 'Aura', icon: <Sparkles className="w-4 h-4" />, desc: 'Frosted glass, soft blurs, ethereal gradients.' },
  { id: 'Tech Dashboard', name: 'Mission Control', icon: <Monitor className="w-4 h-4" />, desc: 'Data-dense, monospace accents, professional.' },
];

const MASTERPIECE_TEMPLATES = [
  {
    name: "Neural Nexus",
    icon: <Cpu className="w-4 h-4" />,
    idea: "A cinematic landing page for a next-gen AI research lab. Use deep-space gradients, floating 3D-like neural network visualizations, and a 'Bento Box' feature grid. The hero should feature a massive, glowing AI core.",
    style: "Modern Dark",
    tone: "Cyberpunk",
    goal: "Awareness",
    color: "#a855f7"
  },
  {
    name: "Aether SaaS",
    icon: <Zap className="w-4 h-4" />,
    idea: "A high-end productivity tool for elite creators. Focus on extreme minimalism, crisp typography, and subtle glassmorphic cards. Include a live 'collaboration' demo section with moving cursors.",
    style: "Clean Minimal",
    tone: "Minimal",
    goal: "Conversion",
    color: "#3b82f6"
  },
  {
    name: "Nova Crypto",
    icon: <ShieldCheck className="w-4 h-4" />,
    idea: "A bold, high-contrast DeFi dashboard. Use neo-brutalist borders, vibrant emerald accents, and data-dense charts. The hero should feel like a high-stakes trading terminal.",
    style: "Brutalist",
    tone: "Bold",
    goal: "Sales",
    color: "#10b981"
  },
  {
    name: "Prestige Estate",
    icon: <Palette className="w-4 h-4" />,
    idea: "A luxury real estate showcase for ultra-prime properties. Use serif fonts, gold-to-black gradients, and full-screen cinematic video backgrounds. The layout should feel like a high-end fashion magazine.",
    style: "Luxury Gold",
    tone: "Professional",
    goal: "Conversion",
    color: "#f59e0b"
  },
  {
    name: "Zenith Fitness",
    icon: <Zap className="w-4 h-4" />,
    idea: "A high-energy fitness and performance app. Use aggressive typography, motion-heavy scroll effects, and vibrant amber accents. Include a 'Live Workout' bento grid with simulated heart-rate data.",
    style: "Brutalist",
    tone: "Bold",
    goal: "Community",
    color: "#f97316"
  }
];

const DEFAULT_SYSTEM_PROMPT = `You are a World-Class Design Engineer. Create a premium, competition-winning website. Focus on visual storytelling, bento grids, and flawless responsiveness.`;

export default function App() {
  // --- State ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  
  // Current Project State (Derived or Active)
  const activeProject = useMemo(() => 
    projects.find(p => p.id === activeProjectId) || null
  , [projects, activeProjectId]);

  const [idea, setIdea] = useState('');
  const [tone, setTone] = useState('Professional');
  const [goal, setGoal] = useState('Conversion');
  const [accentColor, setAccentColor] = useState('#3b82f6'); // Default blue
  const [style, setStyle] = useState('Modern Dark');
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [streamingHtml, setStreamingHtml] = useState('');
  const [activeSidebarTab, setActiveSidebarTab] = useState<'create' | 'settings' | 'history'>('create');
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<{type: 'input' | 'output', text: string}[]>([{type: 'output', text: 'Lumina PS [Version 1.0.0]\n(c) Lumina Corp. All rights reserved.\n\nType AI commands directly here to control the Architect! Try: "Make the header larger".\n'}]);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const initialIdeaRef = useRef<string>('');
  
  // --- Initialization ---
  useEffect(() => {
    const savedProjects = localStorage.getItem('lumina_projects');
    if (savedProjects) {
      const parsed = JSON.parse(savedProjects);
      setProjects(parsed);
      if (parsed.length > 0) setActiveProjectId(parsed[0].id);
    }
    
    const savedPrompt = localStorage.getItem('lumina_system_prompt');
    if (savedPrompt) setSystemPrompt(savedPrompt);
    
    const savedSound = localStorage.getItem('lumina_sound_enabled');
    if (savedSound !== null) {
      const enabled = savedSound === 'true';
      setIsSoundEnabled(enabled);
      soundManager.setEnabled(enabled);
    }
    
    if (isDarkMode) document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    localStorage.setItem('lumina_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('lumina_system_prompt', systemPrompt);
  }, [systemPrompt]);

  useEffect(() => {
    localStorage.setItem('lumina_sound_enabled', isSoundEnabled.toString());
    soundManager.setEnabled(isSoundEnabled);
  }, [isSoundEnabled]);

  // --- Actions ---
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    soundManager.playPop();
  };

  const handleNewProject = () => {
    setActiveProjectId(null);
    setIdea('');
  };

  const handleGenerate = async () => {
    if (!idea.trim()) {
      toast.error('Please enter an idea first');
      return;
    }

    setIsGenerating(true);
    setStreamingHtml('');
    setGenerationStep('Initializing Neural Architecture...');
    soundManager.playGlitch();
    const loadingToast = toast.loading('Architecting your premium experience...');

    try {
      const steps = [
        'Analyzing Project Vision...',
        'Synthesizing Design System...',
        'Engineering Responsive Layout...',
        'Injecting Micro-interactions...',
        'Finalizing Source Code...'
      ];
      
      let stepIdx = 0;
      const stepInterval = setInterval(() => {
        if (stepIdx < steps.length) {
          setGenerationStep(steps[stepIdx]);
          stepIdx++;
        } else {
          clearInterval(stepInterval);
        }
      }, 2000);

      let currentHtml = '';
      const fullHtml = await streamLandingPage(
        `${systemPrompt}\n\nUSER IDEA: ${idea}\nTONE: ${tone}\nGOAL: ${goal}\nACCENT COLOR: ${accentColor}`, 
        style,
        (chunk) => {
          currentHtml = chunk;
          setStreamingHtml(chunk);
        }
      );

      clearInterval(stepInterval);
      setGenerationStep('Architecture Complete!');

      const newProject: Project = {
        id: Date.now().toString(),
        name: idea.slice(0, 30) + (idea.length > 30 ? '...' : ''),
        idea,
        style,
        html: fullHtml,
        messages: [{ role: 'model', content: 'Architecture initialized. How would you like to refine it?' }],
        timestamp: Date.now(),
      };

      setProjects([newProject, ...projects]);
      setActiveProjectId(newProject.id);
      soundManager.playSuccess();
      toast.success('Landing page engineered successfully!', { id: loadingToast });
      setActiveTab('preview');
    } catch (error: any) {
      console.error(error);
      const errorMsg = error.message || 'Engineering failed.';
      toast.error(`Engineering failed: ${errorMsg}`, { id: loadingToast });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!activeProject || !content.trim()) return;

    const userMessage: Message = { role: 'user', content };
    const updatedMessages = [...activeProject.messages, userMessage];
    
    // Optimistic update
    setProjects(prev => prev.map(p => 
      p.id === activeProject.id ? { ...p, messages: updatedMessages } : p
    ));
    setChatInput('');
    setIsGenerating(true);

    try {
      const fullResponse = await streamRefinement(
        activeProject.html,
        updatedMessages,
        (chunk) => {
          setProjects(prev => prev.map(p => 
            p.id === activeProject.id ? { ...p, html: chunk } : p
          ));
        }
      );

      const modelMessage: Message = { role: 'model', content: 'Refinement applied to the architecture.' };
      
      setProjects(prev => prev.map(p => 
        p.id === activeProject.id ? { 
          ...p, 
          html: fullResponse, 
          messages: [...updatedMessages, modelMessage] 
        } : p
      ));
      soundManager.playSuccess();
    } catch (error) {
      console.error(error);
      toast.error('Refinement failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = () => {
    if (activeProject) {
      navigator.clipboard.writeText(activeProject.html);
      toast.success('Source code copied to clipboard');
    }
  };

  const handleDownload = () => {
    if (activeProject) {
      const blob = new Blob([activeProject.html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lumina-export-${activeProject.id}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Export successful');
    }
  };

  const clearHistory = () => {
    setProjects([]);
    setActiveProjectId(null);
    localStorage.removeItem('lumina_projects');
    toast.success('Archives cleared');
  };

  const resetPrompt = () => {
    setSystemPrompt(DEFAULT_SYSTEM_PROMPT);
    localStorage.removeItem('lumina_system_prompt');
    toast.info('System prompt reset to default');
  };

  const handleApplyTemplate = (template: typeof MASTERPIECE_TEMPLATES[0]) => {
    setIdea(template.idea);
    setStyle(template.style);
    setTone(template.tone);
    setGoal(template.goal);
    setAccentColor(template.color);
    toast.success(`Template "${template.name}" applied!`);
  };

  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      toast.error('Voice recognition is not supported in this browser. Please try Chrome or Edge.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    const recognition = new SpeechRecognition();
    
    recognitionRef.current = recognition;
    initialIdeaRef.current = idea;
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      toast.info('Listening... Speak your vision.');
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      recognitionRef.current = null;
      if (event.error === 'not-allowed') {
        toast.error('Microphone access denied. Please allow permissions.');
      } else {
        toast.error(`Speech error: ${event.error}`);
      }
    };

    recognition.onresult = (event: any) => {
      let sessionTranscript = '';
      for (let i = 0; i < event.results.length; ++i) {
        sessionTranscript += event.results[i][0].transcript;
      }
      if (sessionTranscript) {
        const base = initialIdeaRef.current.trim();
        const addition = sessionTranscript.trim();
        setIdea(base ? `${base} ${addition}` : addition);
      }
    };

    try {
      recognition.start();
    } catch (e) {
      console.error("Error starting recognition", e);
      toast.error('Could not start microphone. Ensure browser permits it.');
    }
  };

  const handleShare = () => {
    if (!activeProject) return;
    
    const data = {
      title: activeProject.name || 'Lumina Project',
      html: activeProject.html,
      layout: 'left'
    };
    
    const form = document.createElement('form');
    form.action = 'https://codepen.io/pen/define';
    form.method = 'POST';
    form.target = '_blank';
    
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'data';
    // Use proper encoding for the data attribute in HTML form submission
    input.value = JSON.stringify(data).replace(/"/g, "&quot;").replace(/'/g, "&apos;");
    
    form.appendChild(input);
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
    
    toast.success('Live sandbox opened for sharing!');
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    
    const cmd = terminalInput.trim();
    setTerminalHistory(prev => [...prev, { type: 'input', text: `PS C:\\Lumina\\Project> ${cmd}` }]);
    setTerminalInput('');

    if (cmd.toLowerCase() === 'clear' || cmd.toLowerCase() === 'cls') {
      setTerminalHistory([{type: 'output', text: 'Lumina PS [Version 1.0.0]\n(c) Lumina Corp. All rights reserved.'}]);
      soundManager.playPop();
      return;
    }

    if (!activeProject) {
        setTerminalHistory(prev => [...prev, { type: 'output', text: 'ERROR: No active project found. Use the visual LUMINA on the left to Generate Foundation first.' }]);
    } else {
        setTerminalHistory(prev => [...prev, { type: 'output', text: `>> Initiating AI override execution...` }]);
        handleSendMessage(`[PowerShell Override]: ${cmd}`);
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans relative">
      <CustomCursor />
      <NeuralBackground isDarkMode={isDarkMode} />
      <div className="flex w-full h-full p-3 gap-3 z-10 relative">
        {/* Leftmost Slim Navigation Bar */}
        <nav className="w-16 glass rounded-2xl flex flex-col items-center py-4 justify-between shrink-0 z-20 shadow-2xl overflow-hidden relative border border-border">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        <div className="flex flex-col items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 mb-2 cursor-pointer"
            onClick={handleNewProject}
            title="New Project"
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
          
          <div className="flex flex-col gap-2 w-full px-2">
            <button 
              onClick={() => { setActiveSidebarTab('create'); soundManager.playTransition(); }}
              className={`p-3 rounded-xl flex justify-center items-center transition-all ${activeSidebarTab === 'create' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}
              title="Create"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button 
              onClick={() => { setActiveSidebarTab('history'); soundManager.playTransition(); }}
              className={`p-3 rounded-xl flex justify-center items-center transition-all ${activeSidebarTab === 'history' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}
              title="History"
            >
              <History className="w-5 h-5" />
            </button>
            <button 
              onClick={() => { setActiveSidebarTab('settings'); soundManager.playTransition(); }}
              className={`p-3 rounded-xl flex justify-center items-center transition-all ${activeSidebarTab === 'settings' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}
              title="Settings"
            >
              <Settings2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full px-2">
          <button onClick={toggleTheme} className="p-3 rounded-xl flex justify-center items-center text-muted-foreground hover:bg-muted transition-all" title="Toggle Theme">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Secondary Sidebar (Context Menu) */}
      <aside className="w-80 glass rounded-2xl flex flex-col shrink-0 z-10 shadow-2xl transition-all duration-300 relative overflow-hidden border border-border">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
        {/* CREATE TAB */}
        {activeSidebarTab === 'create' && (
          <div className="flex flex-col h-full absolute inset-0">
            <div className="p-4 border-b">
              <h2 className="font-semibold flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-primary" /> LUMINA
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6">
              <div className="space-y-3">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Project Vision</Label>
                <div className="relative">
                  <Textarea 
                    placeholder="E.g., A minimalist portfolio for a graphic designer..."
                    className="min-h-[120px] resize-none bg-background rounded-xl border-border focus-visible:ring-1 focus-visible:ring-primary pr-9 text-sm pb-10"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                    <span className="text-[10px] text-muted-foreground opacity-70">Shift + Enter to skip lines</span>
                    <button 
                      onClick={toggleVoiceInput}
                      className={`p-1.5 rounded-md transition-all ${isListening ? 'bg-red-500/20 text-red-500' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                      title={isListening ? "Stop listening" : "Use voice input"}
                    >
                      {isListening ? <MicOff className="w-4 h-4 animate-pulse" /> : <Mic className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleGenerate}
                disabled={isGenerating || !idea.trim()}
                className="w-full text-sm font-semibold h-11 premium-gradient rounded-xl shadow-md shadow-primary/10 gap-2"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Generate Foundation
              </Button>

              <div className="space-y-3 pt-4 border-t">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Templates</Label>
                  <div className="grid grid-cols-1 gap-2">
                  {MASTERPIECE_TEMPLATES.map((tmpl) => (
                      <button
                      key={tmpl.name}
                      onClick={() => handleApplyTemplate(tmpl)}
                      className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-muted transition-all text-left group"
                      >
                      <div className="text-primary group-hover:scale-110 transition-transform">
                          {tmpl.icon}
                      </div>
                      <div>
                          <p className="text-xs font-semibold">{tmpl.name}</p>
                          <p className="text-[10px] text-muted-foreground truncate w-48">{tmpl.tone} • {tmpl.style}</p>
                      </div>
                      </button>
                  ))}
                  </div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeSidebarTab === 'settings' && (
          <div className="flex flex-col h-full absolute inset-0">
            <div className="p-4 border-b">
              <h2 className="font-semibold flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-primary" /> Configuration
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6">
              <div className="space-y-3">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tone & Goal</Label>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={tone} 
                    onChange={(e) => setTone(e.target.value)}
                    className="bg-background border rounded-lg px-3 py-2 text-xs focus:ring-1 ring-primary outline-none"
                  >
                    {['Professional', 'Playful', 'Bold', 'Minimal', 'Cyberpunk'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <select 
                    value={goal} 
                    onChange={(e) => setGoal(e.target.value)}
                    className="bg-background border rounded-lg px-3 py-2 text-xs focus:ring-1 ring-primary outline-none"
                  >
                    {['Conversion', 'Awareness', 'Education', 'Community', 'Sales'].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Design Palette</Label>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { name: 'Blue', value: '#3b82f6' },
                    { name: 'Purple', value: '#a855f7' },
                    { name: 'Pink', value: '#ec4899' },
                    { name: 'Emerald', value: '#10b981' },
                    { name: 'Amber', value: '#f59e0b' },
                  ].map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setAccentColor(c.value)}
                      className={`w-6 h-6 rounded-full border-2 transition-all ${accentColor === c.value ? 'border-primary shadow-md scale-110' : 'border-transparent hover:scale-110'}`}
                      style={{ backgroundColor: c.value }}
                      title={c.name}
                    />
                  ))}
                  <input 
                    type="color" 
                    value={accentColor} 
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-6 h-6 rounded-full overflow-hidden border-none bg-transparent cursor-pointer ml-2"
                    title="Custom Color"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Style System</Label>
                <div className="grid gap-2">
                  {DESIGN_SYSTEMS.map((sys) => (
                    <button
                      key={sys.id}
                      onClick={() => setStyle(sys.id)}
                      className={`px-3 py-2 text-left rounded-lg border text-sm transition-all focus:outline-none flex items-center gap-3 ${style === sys.id ? 'bg-primary/10 border-primary/50 text-primary' : 'bg-background hover:bg-muted border-border'}`}
                    >
                      {sys.icon} 
                      <div>
                        <span className="font-semibold text-xs block">{sys.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Audio Interface</Label>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-background border">
                    <div className="flex items-center gap-3">
                      <Zap className={`w-4 h-4 ${isSoundEnabled ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="text-xs font-medium">Sound Effects</span>
                    </div>
                    <button 
                      onClick={() => { setIsSoundEnabled(!isSoundEnabled); soundManager.playPop(); }}
                      className={`w-10 h-5 rounded-full transition-all relative ${isSoundEnabled ? 'bg-primary' : 'bg-muted'}`}
                    >
                      <motion.div 
                        animate={{ x: isSoundEnabled ? 20 : 2 }}
                        className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-sm" 
                      />
                    </button>
                  </div>
              </div>

              <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">System Directives</Label>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={resetPrompt} title="Reset Prompt">
                        <RefreshCw className="w-3 h-3" />
                    </Button>
                  </div>
                  <Textarea 
                      className="min-h-[140px] rounded-xl bg-background border-border text-[11px] font-mono leading-relaxed"
                      value={systemPrompt}
                      onChange={(e) => setSystemPrompt(e.target.value)}
                  />
              </div>
            </div>
          </div>
        )}

        {/* HISTORY TAB */}
        {activeSidebarTab === 'history' && (
          <div className="flex flex-col h-full absolute inset-0">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="font-semibold flex items-center gap-2">
                <History className="w-4 h-4 text-primary" /> Past Projects
              </h2>
              {projects.length > 0 && (
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={clearHistory} title="Clear history">
                  <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-red-500" />
                </Button>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-1">
              {projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground/50">
                  <Layers className="w-8 h-8 mb-2 opacity-50" />
                  <span className="text-sm font-medium">No projects yet</span>
                </div>
              ) : (
                projects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveProjectId(p.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all flex flex-col gap-1.5 focus:outline-none ${activeProjectId === p.id ? 'bg-primary/10 text-primary border border-primary/20' : 'hover:bg-muted text-foreground border border-transparent'}`}
                  >
                    <span className="text-sm font-semibold line-clamp-1">{p.name || 'Untitled Project'}</span>
                    <div className="flex items-center justify-between text-xs opacity-70">
                      <span>{p.style}</span>
                      <span>{new Date(p.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col min-w-0 glass rounded-2xl relative z-0 shadow-2xl overflow-hidden border border-white/10 bg-black/40">
        
        {/* Workspace Toolbar */}
        <header className="h-14 border-b border-white/10 bg-background/40 backdrop-blur-xl flex items-center justify-between px-4 sticky top-0 z-10 transition-all">
          <div className="flex border bg-muted/30 rounded-lg p-0.5">
            <Button 
              variant={activeTab === 'preview' ? 'secondary' : 'ghost'} 
              size="sm" 
              onClick={() => { setActiveTab('preview'); soundManager.playTransition(); }}
              className="h-8 rounded-md px-4 text-xs font-semibold gap-2 transition-all"
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </Button>
            <Button 
              variant={activeTab === 'code' ? 'secondary' : 'ghost'} 
              size="sm" 
              onClick={() => { setActiveTab('code'); soundManager.playTransition(); }}
              className="h-8 rounded-md px-4 text-xs font-semibold gap-2 transition-all"
            >
              <Code2 className="w-3.5 h-3.5" /> Code
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant={showTerminal ? 'secondary' : 'default'} 
              size="sm" 
              onClick={() => { setShowTerminal(!showTerminal); soundManager.playTransition(); }} 
              className={`h-8 gap-2 text-xs font-semibold rounded-lg shadow-sm transition-all ${showTerminal ? 'bg-muted' : 'bg-[#012456] text-white hover:bg-[#012456]/80'}`}
              title="Toggle Web PowerShell"
            >
              <Terminal className="w-3.5 h-3.5 text-white" />
              <span className="hidden lg:inline text-white">PowerShell Mode</span>
            </Button>

            {activeProject && activeTab === 'preview' && (
              <div className="flex items-center bg-muted/50 rounded-lg p-0.5 border">
                {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
                  <Button 
                    key={mode}
                    variant={viewMode === mode ? 'secondary' : 'ghost'} 
                    size="sm" 
                    onClick={() => { setViewMode(mode); soundManager.playPop(); }}
                    className="h-7 w-8 px-0 rounded-md"
                    title={mode}
                  >
                    {mode === 'desktop' && <Monitor className="w-3.5 h-3.5" />}
                    {mode === 'tablet' && <Tablet className="w-3.5 h-3.5" />}
                    {mode === 'mobile' && <Smartphone className="w-3.5 h-3.5" />}
                  </Button>
                ))}
              </div>
            )}
            
            {activeProject && (
              <div className="flex items-center gap-2 border-l border-white/10 pl-3 ml-1">
                <Button variant="ghost" size="sm" onClick={() => { handleGenerate(); soundManager.playClick(); }} className="h-8 gap-2 text-xs font-medium" title="Regenerate from prompt">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">Regenerate</span>
                </Button>
                <div className="flex items-center bg-muted/30 rounded-lg p-0.5 border border-white/5">
                  <Button variant="ghost" size="sm" onClick={() => { handleCopyCode(); soundManager.playPop(); }} className="h-7 w-8 px-0 rounded-md" title="Copy Source">
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => { handleDownload(); soundManager.playPop(); }} className="h-7 w-8 px-0 rounded-md" title="Download">
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                </div>
                <Button variant="default" size="sm" onClick={() => { handleShare(); soundManager.playSuccess(); }} className="h-8 px-4 gap-2 text-xs font-semibold rounded-lg premium-gradient shadow-sm border border-white/10 hover:shadow-primary/20 transition-all">
                  <Share2 className="w-3.5 h-3.5" /> Share
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Canvas (Preview/Code) */}
          <div className="flex-1 flex flex-col pt-4 pl-4 pb-4 pr-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
            <div className={`flex-1 bg-background border rounded-lg shadow-xl overflow-hidden relative flex flex-col mr-4 ${showTerminal ? 'mb-4' : ''}`}>
              <AnimatePresence mode="wait">
                {activeTab === 'preview' ? (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 overflow-auto flex justify-center bg-muted/10 items-start w-full relative"
                  >
                    <div className={`transition-all duration-300 origin-top h-full w-full max-w-full flex justify-center ${
                      viewMode === 'desktop' ? 'px-0' : 'py-8'
                    }`}>
                      <div className={`bg-background shadow-2xl overflow-hidden transition-all duration-300 ${
                        viewMode === 'desktop' ? 'w-full h-full' : 
                        viewMode === 'tablet' ? 'w-[768px] h-[1024px] rounded-2xl border ring-8 ring-muted/50' : 
                        'w-[375px] h-[812px] rounded-[2rem] border ring-[12px] ring-muted/50'
                      }`}>
                        {activeProject || isGenerating ? (
                          <Preview html={isGenerating && streamingHtml ? streamingHtml : (activeProject?.html || '')} />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground gap-6 bg-muted/5">
                            <div className="w-24 h-24 rounded-3xl bg-muted flex items-center justify-center rotate-3 border shadow-sm">
                                <Sparkles className="w-10 h-10 text-muted-foreground/50" />
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-xl font-bold font-heading text-foreground">Awaiting Instructions</h3>
                                <p className="text-sm font-medium opacity-60">Describe your vision in the Builder tab to generate a UI.</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {isGenerating && (
                      <div className="absolute inset-0 bg-background/60 backdrop-blur-md flex flex-col items-center justify-center z-10 transition-opacity">
                        <div className="flex flex-col items-center gap-4 bg-card p-8 rounded-2xl border shadow-2xl max-w-sm w-full text-center">
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent mb-2" />
                            <h3 className="text-lg font-bold font-heading">Synthesizing UI...</h3>
                            <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                                <motion.div 
                                    animate={{ width: ['0%', '100%'] }} 
                                    transition={{ duration: 5, ease: "linear", repeat: Infinity }} 
                                    className="h-full bg-primary"
                                />
                            </div>
                            <p className="text-xs font-mono text-muted-foreground mt-2 uppercase tracking-wide">{generationStep}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="code"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 overflow-hidden flex flex-col"
                  >
                    <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/30">
                      <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                        <Code2 className="w-4 h-4" /> index.html
                      </div>
                    </div>
                    <pre className="flex-1 overflow-auto p-6 bg-[#0E1117] text-[#C9D1D9] font-mono text-[13px] leading-relaxed selection:bg-primary/30">
                      {activeProject?.html || '<!-- No project generated yet. -->'}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* PowerShell Interface */}
            <AnimatePresence>
              {showTerminal && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 240, opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mr-4 rounded-lg bg-[#012456] border-2 border-slate-700 shadow-2xl overflow-hidden shrink-0 flex flex-col relative"
                >
                   <div className="h-9 bg-black/30 flex items-center px-4 justify-between select-none border-b border-white/10">
                     <div className="flex items-center gap-2 text-white/90 text-[13px] font-mono tracking-wide">
                       <Terminal className="w-4 h-4 text-blue-400" />
                       Administrator: AI PowerShell Engine
                     </div>
                     <div className="flex items-center gap-1">
                       <Button variant="ghost" size="icon" className="h-6 w-6 text-white/50 hover:text-white hover:bg-white/10" onClick={() => setTerminalHistory([{type: 'output', text: 'Lumina PS [Version 1.0.0]\n(c) Lumina Corp. All rights reserved.\n'}])} title="Clear Screen">
                         <Trash2 className="w-3.5 h-3.5" />
                       </Button>
                     </div>
                   </div>
                   <div className="flex-1 p-4 overflow-y-auto text-white font-mono text-[13.5px] leading-relaxed custom-scrollbar">
                     {terminalHistory.map((line, i) => (
                       <div key={i} className={`whitespace-pre-wrap ${line.type === 'output' ? 'text-blue-200 opacity-90' : 'text-white'}`}>
                         {line.text}
                       </div>
                     ))}
                     <div ref={terminalEndRef} />
                   </div>
                   <form onSubmit={handleTerminalSubmit} className="flex px-4 pb-4 bg-transparent items-center">
                     <span className="text-white font-mono text-[13.5px] mr-2">PS C:\Lumina\Project&gt;</span>
                     <input 
                       type="text" 
                       value={terminalInput}
                       onChange={(e) => setTerminalInput(e.target.value)}
                       className="flex-1 bg-transparent text-white font-mono text-[13.5px] outline-none border-none focus:ring-0 p-0"
                       spellCheck={false}
                       autoFocus
                     />
                   </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Chat Panel - Slides in when active project exists */}
          {activeProject && (
            <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 340, opacity: 1 }}
                className="border-l border-white/10 bg-card/80 backdrop-blur-xl flex flex-col shrink-0 relative shadow-[-20px_0_40px_-15px_rgba(0,0,0,0.5)] z-10 rounded-r-2xl overflow-hidden"
            >
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" /> Chat & Refine
                </h3>
              </div>
              <ChatPanel 
                messages={activeProject.messages}
                onSendMessage={handleSendMessage}
                isLoading={isGenerating}
                inputValue={chatInput}
                onInputChange={setChatInput}
              />
            </motion.div>
          )}
        </div>
      </main>
      </div>

      <Toaster position="bottom-right" theme={isDarkMode ? "dark" : "light"} />
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: hsl(var(--primary)); }
      `}</style>
    </div>
  );
}
