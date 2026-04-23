import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, User, Bot, Sparkles, Mic, MicOff, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { soundManager } from '../lib/sounds';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  inputValue: string;
  onInputChange: (value: string) => void;
}

const QUICK_ACTIONS = [
  "Make it more futuristic",
  "Add a pricing section",
  "Change theme to emerald",
  "Add smooth animations",
  "Make it mobile-first"
];

export const ChatPanel: React.FC<ChatPanelProps> = ({ 
  messages, 
  onSendMessage, 
  isLoading, 
  inputValue, 
  onInputChange 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onInputChange(transcript);
        setIsListening(false);
        soundManager.playPop();
        toast.success("Voice captured!");
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        toast.error("Voice recognition failed.");
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [onInputChange]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (!recognitionRef.current) {
        toast.error("Speech recognition not supported in this browser.");
        return;
      }
      recognitionRef.current.start();
      setIsListening(true);
      toast.info("Listening...");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputValue.trim() && !isLoading) {
        onSendMessage(inputValue);
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-3xl border-l border-white/5 relative group transition-all duration-500">
      <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between relative z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(var(--primary),1)]" />
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/70">Neural Refinement</h3>
          </div>
        </div>
        {isLoading && (
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[10px] font-black text-primary uppercase tracking-tighter">Synthesizing</span>
          </motion.div>
        )}
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar relative z-10"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                filter: ["drop-shadow(0 0 0px var(--primary))", "drop-shadow(0 0 20px var(--primary))", "drop-shadow(0 0 0px var(--primary))"]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative mb-6"
            >
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative z-10">
                <Bot className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
            <h4 className="text-base font-bold text-white mb-2 tracking-tight">Architect Online</h4>
            <p className="text-xs text-white/40 max-w-[200px] mx-auto leading-relaxed">Command the AI to refine your vision. Use precise instructions for elite results.</p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              key={i}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-lg border transition-all duration-300 ${
                msg.role === 'user' 
                  ? 'bg-primary border-primary/20 text-white' 
                  : 'bg-white/5 border-white/10 backdrop-blur-md'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-primary" />}
              </div>
              <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] leading-relaxed relative ${
                msg.role === 'user' 
                  ? 'bg-primary/20 text-white border border-primary/30 rounded-tr-none font-medium' 
                  : 'bg-white/5 backdrop-blur-md border border-white/10 rounded-tl-none text-white/80 font-medium'
              }`}>
                {msg.content}
                {msg.role === 'model' && (
                  <div className="absolute top-2 right-2 opacity-20">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="p-5 border-t border-white/5 bg-black/20 relative z-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action}
              onClick={() => { onSendMessage(action); soundManager.playClick(); }}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-white/50 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Zap className="w-3 h-3" />
              {action}
            </button>
          ))}
        </div>

        <div className="relative group/input">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover/input:opacity-100 transition duration-500" />
          <Textarea
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Command the Architect..."
            className="min-h-[90px] rounded-2xl bg-black/40 backdrop-blur-md border-white/10 focus-visible:ring-primary/40 text-xs pr-24 resize-none relative p-4"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <Button 
              size="icon" 
              variant="ghost" 
              className={`h-9 w-9 rounded-xl transition-all ${isListening ? 'bg-red-500/20 text-red-500' : 'hover:bg-white/10 text-white/40 hover:text-white'}`}
              onClick={toggleListening}
              disabled={isLoading}
            >
              {isListening ? <MicOff className="w-4 h-4 animate-pulse" /> : <Mic className="w-4 h-4" />}
            </Button>
            <Button 
              size="icon" 
              className="h-9 w-9 rounded-xl premium-gradient text-white shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
              onClick={() => { onSendMessage(inputValue); soundManager.playClick(); }}
              disabled={isLoading || !inputValue.trim()}
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

