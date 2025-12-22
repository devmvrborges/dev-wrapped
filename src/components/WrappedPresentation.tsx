import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type WrappedData, PERSONAS } from '../types';
import { Github, Linkedin, Instagram, Code, Terminal, Flame, Zap, Bug, RefreshCw, Heart, Trophy, Skull, Video, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import html2canvas from 'html2canvas';
import { GIFEncoder, quantize, applyPalette } from 'gifenc';

interface WrappedPresentationProps {
  data: WrappedData;
  onReset: () => void;
}

export function WrappedPresentation({ data, onReset }: WrappedPresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGeneratingGif, setIsGeneratingGif] = useState(false);
  
  const handleGenerateGif = async () => {
    if (isGeneratingGif) return;
    setIsGeneratingGif(true);
    const originalSlide = currentSlide;

    try {
      const gif = GIFEncoder();
      const FRAMES_PER_SLIDE = 10; // More frames for smoothness
      const FRAME_DELAY = 200; // 200ms = 5 FPS
      
      // Capture each slide
      for (let i = 0; i < slides.length; i++) {
        setCurrentSlide(i);
        
        // Capture multiple frames per slide to catch animations
        for (let f = 0; f < FRAMES_PER_SLIDE; f++) {
            // Allow animation to progress. 
            // We subtract a rough estimate of capture time (100ms) to try to keep near real-time,
            // but ensuring we at least wait a bit.
            await new Promise(resolve => setTimeout(resolve, FRAME_DELAY));

            const element = document.getElementById('wrapped-container');
            if (!element) continue;

            const canvas = await html2canvas(element, {
                useCORS: true,
                scale: 1, 
                backgroundColor: '#000000',
                ignoreElements: (element) => element.classList.contains('no-capture')
            });
            
            // Downscale for performance and file size
            const maxDimension = 600;
            const scaleFactor = Math.min(maxDimension / canvas.width, maxDimension / canvas.height, 1);
            const width = Math.floor(canvas.width * scaleFactor);
            const height = Math.floor(canvas.height * scaleFactor);
            
            const smallCanvas = document.createElement('canvas');
            smallCanvas.width = width;
            smallCanvas.height = height;
            const ctx = smallCanvas.getContext('2d');
            
            if (ctx) {
                ctx.drawImage(canvas, 0, 0, width, height);
                const data = ctx.getImageData(0, 0, width, height).data;
                const palette = quantize(data, 256);
                const index = applyPalette(data, palette);
                gif.writeFrame(index, width, height, { palette, delay: FRAME_DELAY });
            }
        }
      }

      gif.finish();
      const buffer = gif.bytes();
      const blob = new Blob([buffer], { type: 'image/gif' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'developer-wrapped-2025.gif';
      a.click();
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Error generating GIF:", error);
      alert("Erro ao gerar GIF.");
    } finally {
      setCurrentSlide(originalSlide);
      setIsGeneratingGif(false);
    }
  };

  const slides = [
    <IntroSlide data={data} />,
    <TechStackSlide data={data} />,
    <ProjectSlide data={data} />,
    <ToolsSlide data={data} />,
    <PersonaSlide data={data} />,
    <HotfixSlide data={data} />,
    <SummarySlide 
      data={data} 
      onReset={onReset} 
      onGenerateGif={handleGenerateGif} 
      isGenerating={isGeneratingGif} 
    />
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1 && !isGeneratingGif) {
      setCurrentSlide(curr => curr + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0 && !isGeneratingGif) {
      setCurrentSlide(curr => curr - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGeneratingGif) return;
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, isGeneratingGif]);

  return (
    <>
      {/* Loading Overlay - Outside of capture area */}
      {isGeneratingGif && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center text-white">
           <Loader2 className="w-12 h-12 animate-spin mb-4 text-green-500" />
           <p className="text-xl font-bold">Gerando GIF...</p>
           <p className="text-sm opacity-70">Capturando slides um por um. Aguarde...</p>
        </div>
      )}

      <div id="wrapped-container" className="h-screen w-full bg-black text-white overflow-hidden relative font-sans flex flex-col">
        <BackgroundEffects slideIndex={currentSlide} />
        
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-white/10 z-50 flex no-capture">
          {slides.map((_, idx) => (
            <div key={idx} className="h-full flex-1 mx-1 first:ml-0 last:mr-0 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: idx < currentSlide ? "100%" : idx === currentSlide ? "100%" : "0%" }}
                transition={{ duration: idx === currentSlide ? 5 : 0 }}
              />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            id="wrapped-slide-content"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex items-center justify-center p-6 md:p-12 relative z-10"
            onClick={nextSlide}
          >
            {slides[currentSlide]}
          </motion.div>
        </AnimatePresence>
        
        {!isGeneratingGif && (
          <div className="absolute bottom-6 left-0 w-full text-center text-white/30 text-sm no-capture">
            Toque ou use as setas para navegar
          </div>
        )}
      </div>
    </>
  );
}

function BackgroundEffects({ slideIndex }: { slideIndex: number }) {
  const themes = [
    // 0: Intro - Vaporwave (Purple/Pink)
    {
      bg: "bg-[#120428]",
      sky: "from-[#240046] via-[#120428] to-[#2b002b]",
    },
    // 1: Tech Stack - Matrix (Green/Black)
    {
      bg: "bg-[#000500]",
      sky: "from-[#001100] via-[#000500] to-[#002200]",
    },
    // 2: Projects - Volcanic (Red/Orange)
    {
      bg: "bg-[#1a0500]",
      sky: "from-[#330a00] via-[#1a0500] to-[#4d1000]",
    },
    // 3: Tools - Industrial (Yellow/Blue)
    {
      bg: "bg-[#0f172a]",
      sky: "from-[#1e293b] via-[#0f172a] to-[#334155]",
    },
    // 4: Persona - Neon City (Cyan/Purple)
    {
      bg: "bg-[#090014]",
      sky: "from-[#1a0033] via-[#090014] to-[#220044]",
    },
    // 5: Hotfix - Error (Red/Dark)
    {
      bg: "bg-[#110000]",
      sky: "from-[#330000] via-[#110000] to-[#220000]",
    },
    // 6: Summary - Holographic (White/Blue)
    {
      bg: "bg-[#000810]",
      sky: "from-[#001122] via-[#000810] to-[#002244]",
    }
  ];

  const theme = themes[slideIndex] || themes[0];

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none transition-colors duration-1000", theme.bg)}>
      {/* Sky Gradient */}
      <div className={cn("absolute inset-0 bg-gradient-to-b transition-all duration-1000", theme.sky)} />
      
      {/* Stars */}
      <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          opacity: 0.3
      }} />

      {/* Scanlines / Vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-20 opacity-40" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#120428]/20 to-[#000] opacity-80 z-20" />
    </div>
  );
}

// --- Slide Components ---

function IntroSlide({ data }: { data: WrappedData }) {
  return (
    <div className="text-center space-y-12 max-w-2xl">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-green-400">The Big Numbers in 2025</h2>
        <p className="text-xl md:text-2xl text-white/80">"{data.introMessage}"</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-8">
        {data.bigNumbers.map((item, idx) => (
          <StatBox 
            key={item.id} 
            label={item.label} 
            value={item.value} 
            delay={0.4 + (idx * 0.2)} 
          />
        ))}
      </div>
    </div>
  );
}

function StatBox({ label, value, delay }: { label: string, value: string | number, delay: number }) {
  return (
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", delay }}
      className="flex flex-col items-center"
    >
      <span className="text-4xl md:text-6xl font-black text-white mb-2">
        {value}
      </span>
      <span className="text-sm md:text-base uppercase tracking-widest text-white/60">{label}</span>
    </motion.div>
  );
}

function TechStackSlide({ data }: { data: WrappedData }) {
  const isCompact = data.topLanguages.length > 5;

  return (
    <div className="w-full max-w-2xl h-full flex flex-col justify-center">
      <h2 className={cn("font-bold text-center text-purple-400 shrink-0", isCompact ? "text-2xl mb-6" : "text-4xl mb-12")}>
        Top Tech Stack
      </h2>
      <div className={cn("overflow-y-auto pr-2 custom-scrollbar", isCompact ? "space-y-3" : "space-y-6")}>
        {data.topLanguages.map((lang, idx) => (
          <motion.div 
            key={lang.name}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: idx * 0.1 + 0.3 }}
            className="relative"
          >
            <div className="flex justify-between items-end mb-1">
              <span className={cn("font-bold flex items-center gap-3", isCompact ? "text-lg" : "text-2xl")}>
                <span className="text-white/40 text-sm">#{idx + 1}</span> {lang.name}
              </span>
              <span className={cn("font-mono text-white/60", isCompact ? "text-base" : "text-xl")}>{lang.percent}%</span>
            </div>
            <div className={cn("w-full bg-white/10 rounded-full overflow-hidden", isCompact ? "h-2" : "h-4")}>
              <motion.div 
                className="h-full rounded-full"
                style={{ backgroundColor: lang.color }}
                initial={{ width: 0 }}
                animate={{ width: `${lang.percent}%` }}
                transition={{ duration: 1, delay: idx * 0.1 + 0.5 }}
              />
            </div>
            {/* Exibe frase personalizada se existir. Se não, usa fallback para os 3 primeiros apenas se não for compacto */}
            {(lang.label || (!isCompact && idx < 3)) && (
              <p className={cn("mt-1 text-white/40 italic", isCompact ? "text-xs" : "text-sm")}>
                {lang.label ? lang.label : (idx === 0 ? "(O seu clássico)" : idx === 1 ? "(Seu lado pop)" : "(As baladas antigas)")}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ProjectSlide({ data }: { data: WrappedData }) {
  return (
    <div className="text-center space-y-8 max-w-3xl">
      <h2 className="text-2xl uppercase tracking-widest text-blue-400">repo of the year !</h2>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="aspect-square w-64 md:w-96 mx-auto bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex flex-col items-center justify-center p-8 shadow-[0_0_50px_rgba(59,130,246,0.5)]"
      >
        <Flame className="w-20 h-20 mb-6 text-white" />
        <h1 className="text-3xl md:text-5xl font-black mb-2 break-words w-full">{data.topProjectName}</h1>
        <p className="text-white/80 font-mono">{data.topProjectCommits} commits</p>
      </motion.div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 p-6 rounded-xl"
      >
        <p className="text-lg">O dia em que você não parou:</p>
        <p className="text-3xl font-bold text-blue-300">
          {(() => {
            const date = new Date(data.busiestDay);
            return isNaN(date.getTime()) 
              ? data.busiestDay 
              : date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
          })()}
        </p>
      </motion.div>
    </div>
  );
}

function ToolsSlide({ data }: { data: WrappedData }) {
  return (
    <div className="text-center max-w-3xl">
      <h2 className="text-3xl font-bold mb-12 text-pink-400">Top tools & libs</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {data.topTools.map((tool, idx) => (
          <motion.span
            key={tool}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: Math.random() * 10 - 5 }}
            transition={{ type: "spring", delay: idx * 0.1 }}
            className={cn(
              "px-6 py-3 rounded-full text-xl md:text-3xl font-bold shadow-lg",
              idx % 2 === 0 ? "bg-white text-black" : "bg-pink-600 text-white"
            )}
          >
            {tool}
          </motion.span>
        ))}
      </div>
      <p className="mt-12 text-white/50 text-lg">
        Top IDE: <strong className="text-white">{data.topIDE}</strong> <br/>
        (Você passou mais tempo aqui do que na cama)
      </p>
    </div>
  );
}

function PersonaSlide({ data }: { data: WrappedData }) {
  const personaInfo = PERSONAS.find(p => p.id === data.persona) || PERSONAS[0];
  const Icon = {
    'The Night Owl': Terminal,
    'The Feature Factory': Zap,
    'The Architect': Code,
    'The Automator': Github, // Using Github icon as generic bot fallback if needed, but imported specific ones
    'The Bug Hunter': Bug
  }[data.persona] || Code;

  return (
    <div className="w-full max-w-md bg-[#E91429] text-white p-8 rounded-xl shadow-2xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
        
        <h2 className="text-xl uppercase font-bold tracking-widest mb-8">Sua Vibe de 2025</h2>
        
        <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center mb-8"
        >
            <div className="w-40 h-40 bg-black rounded-full flex items-center justify-center">
                <Icon className="w-20 h-20 text-[#E91429]" />
            </div>
        </motion.div>

        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
        >
            <h1 className="text-4xl font-black mb-4 uppercase leading-tight">{data.persona}</h1>
            <p className="text-lg font-medium opacity-90">{personaInfo.description}</p>
        </motion.div>
    </div>
  );
}

function HotfixSlide({ data }: { data: WrappedData }) {
  const Icon = {
    'Bug': Bug,
    'Zap': Zap,
    'Flame': Flame,
    'Heart': Heart,
    'Trophy': Trophy,
    'Skull': Skull
  }[data.hotfixes.icon] || Bug;

  return (
    <div className="text-center space-y-8 bg-white text-black p-12 rounded-xl max-w-2xl w-full">
      <h2 className="text-2xl font-bold uppercase tracking-widest">{data.hotfixes.sectionTitle}</h2>
      
      <motion.div 
        initial={{ rotate: 180, scale: 0 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <Icon className="w-32 h-32 mx-auto text-red-600" />
      </motion.div>

      <div className="space-y-2">
        <p className="text-6xl font-black">{data.hotfixes.value}</p>
        <p className="text-xl font-medium text-zinc-600">{data.hotfixes.label}</p>
      </div>

      <p className="text-lg italic text-zinc-500 mt-8">
        "Errar é humano, corrigir em produção na sexta-feira é ousadia."
      </p>
    </div>
  );
}

function SummarySlide({ data, onReset, onGenerateGif, isGenerating }: { data: WrappedData, onReset: () => void, onGenerateGif: () => void, isGenerating: boolean }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-8 p-4">
      <div className="w-full max-w-sm bg-gradient-to-b from-indigo-500 to-purple-600 p-6 rounded-2xl shadow-2xl text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
           <Terminal className="w-6 h-6" />
           <span className="font-bold text-xl">Developer Wrapped 2025</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-left bg-black/20 p-4 rounded-xl">
            <div>
                <div className="text-xs opacity-60">Commits</div>
                <div className="font-bold">{data.bigNumbers.find(b => b.label === "Total Commits")?.value || "0"}</div>
            </div>
            <div>
                <div className="text-xs opacity-60">Top Stack</div>
                <div className="font-bold">{data.topLanguages[0]?.name}</div>
            </div>
            <div>
                <div className="text-xs opacity-60">Coding Time</div>
                <div className="font-bold">{data.bigNumbers.find(b => b.label === "Coding Time")?.value || "0h"}</div>
            </div>
            <div>
                <div className="text-xs opacity-60">Persona</div>
                <div className="font-bold text-xs">{data.persona}</div>
            </div>
        </div>

        <div className="text-xs opacity-50 mt-4 flex flex-col items-center gap-1">
            <span>generated by you</span>
            <a href="https://github.com/devmvrborges" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                created by @devmvrborges
            </a>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md px-4 no-capture">
        <button 
          onClick={onGenerateGif}
          disabled={isGenerating}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:scale-105"
        >
          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin"/> : <Video className="w-5 h-5" />} 
          {isGenerating ? "Gerando GIF..." : "Baixar GIF Animado"}
        </button>

        <div className="flex gap-3 justify-center w-full">
          <a 
            href="https://github.com/devmvrborges" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 bg-[#24292e] text-white py-3 rounded-full flex items-center justify-center hover:opacity-90 transition shadow-sm"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href="https://www.linkedin.com/in/mvrborges/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 bg-[#0077b5] text-white py-3 rounded-full flex items-center justify-center hover:opacity-90 transition shadow-sm"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a 
            href="https://www.instagram.com/maauborges/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white py-3 rounded-full flex items-center justify-center hover:opacity-90 transition shadow-sm"
            title="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>

        <button 
          onClick={onReset}
          className="w-full bg-zinc-800 text-white px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition"
        >
          <RefreshCw className="w-4 h-4" /> Criar Novo
        </button>
      </div>
    </div>
  );
}
