import React, { useRef, memo } from 'react';
import { Globe, Lock } from 'lucide-react';

interface PreviewProps {
  html: string;
}

export const Preview: React.FC<PreviewProps> = memo(({ html }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  if (!html) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground bg-muted/5 rounded-[2.5rem] border-2 border-dashed border-primary/10 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-card border shadow-xl flex items-center justify-center text-primary/40 group-hover:text-primary/60 transition-colors">
            <Globe className="w-10 h-10" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xl font-bold font-heading text-foreground/80">Awaiting Your Vision</p>
            <p className="text-sm font-medium text-muted-foreground max-w-[240px]">Define your vision on the left to generate a world-class architectural masterpiece.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-card rounded-[2rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden border border-white/10 relative">
      {/* Browser Header */}
      <div className="h-12 bg-muted/30 border-b flex items-center px-6 gap-4 shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
        </div>
        <div className="flex-1 max-w-md mx-auto h-7 bg-background/50 rounded-lg border border-primary/5 flex items-center px-3 gap-2">
          <Lock className="w-3 h-3 text-muted-foreground" />
          <div className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest truncate">lumina-preview.internal</div>
        </div>
        <div className="w-12" /> {/* Spacer */}
      </div>
      
      {/* Content */}
      <div className="flex-1 bg-white relative">
        <iframe
          ref={iframeRef}
          title="Landing Page Preview"
          className="w-full h-full border-none"
          sandbox="allow-scripts allow-same-origin allow-forms"
          srcDoc={html}
        />
      </div>
    </div>
  );
});

Preview.displayName = 'Preview';
