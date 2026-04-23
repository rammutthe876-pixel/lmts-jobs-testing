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
    <div className="flex flex-col h-full bg-card/20 backdrop-blur-md border rounded-3xl overflow-hidden shadow-2xl relative group">
      {/* Holographic Border Glow */}
      <div className="absolute inset-0 rounded-3xl border border-primary/20 group-hover:border-primary/50 transition-colors pointer-events-none" />
      
      <div className="p-4 border-b bg-muted/30 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.8)]" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Neural Link Chat</h3>
        </div>
        {isLoading && (
          <div className="flex items-center gap-2">
            <Loader2 className="w-3 h-3 animate-spin text-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Syncing...</span>
          </div>
        )}
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar relative z-10"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Bot className="w-12 h-12 mb-4 text-primary" />
            </motion.div>
            <p className="text-sm font-medium">Initiate neural link to refine your architecture.</p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <motion.div
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed relative overflow-hidden ${
                msg.role === 'user' 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'bg-card border shadow-sm'
              }`}>
                {msg.role === 'model' && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/20" />
                )}
                {msg.content}
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="p-4 border-t bg-muted/20 relative z-10">
        <div className="flex flex-wrap gap-2 mb-3">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action}
              onClick={() => { onSendMessage(action); soundManager.playClick(); }}
              disabled={isLoading}
              className="px-2 py-1 rounded-lg bg-primary/5 border border-primary/10 text-[9px] font-bold text-primary/60 hover:bg-primary/10 hover:text-primary transition-all flex items-center gap-1"
            >
              <Zap className="w-2 h-2" />
              {action}
            </button>
          ))}
        </div>

        <div className="relative">
          <Textarea
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Command the AI..."
            className="min-h-[80px] rounded-2xl bg-background/80 border-primary/20 focus-visible:ring-primary/30 text-xs pr-20 resize-none"
          />
          <div className="absolute bottom-2 right-2 flex items-center gap-1">
            <Button 
              size="icon" 
              variant="ghost" 
              className={`h-8 w-8 rounded-lg transition-colors ${isListening ? 'bg-red-500/20 text-red-500' : 'hover:bg-primary/10'}`}
              onClick={toggleListening}
              disabled={isLoading}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
            <Button 
              size="icon" 
              variant="ghost" 
              className="h-8 w-8 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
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
