import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Cpu, Globe, Film, PlayCircle, Database, Zap, ShieldCheck, Mic2, Users, DollarSign, Clock } from 'lucide-react';
import { Movie, AIAnalysisData } from '../types';
import { analyzeMovie } from '../services/geminiService';

interface MovieDetailProps {
  movie: Movie;
  onBack: () => void;
}

// Typing effect component for that retro terminal feel
const TypewriterEffect = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 10); // Fast typing speed
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
};

export const MovieDetail: React.FC<MovieDetailProps> = ({ movie, onBack }) => {
  const [aiData, setAiData] = useState<AIAnalysisData>({
    analysis: '',
    loading: false,
    error: null,
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'tech' | 'cast'>('overview');

  const handleAnalyze = async () => {
    if (aiData.analysis) return; 
    
    setAiData(prev => ({ ...prev, loading: true }));
    const result = await analyzeMovie(movie.title, movie.overview);
    setAiData({
      analysis: result,
      loading: false,
      error: null,
    });
  };

  // Staggered entrance animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden pb-20">
      
      {/* Background Parallax Image */}
      <div className="fixed top-0 left-0 w-full h-[80vh] overflow-hidden z-0">
         <motion.div 
           layoutId={`movie-image-${movie.id}`}
           className="relative w-full h-full"
         >
            <img src={movie.backdropUrl} className="w-full h-full object-cover opacity-40" alt="Backdrop" />
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/30 via-cyber-black/80 to-cyber-black" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-black/90 via-transparent to-cyber-black/90" />
            
            {/* Grid overlay on image */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
         </motion.div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 pt-12"
      >
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
            <motion.button
            onClick={onBack}
            variants={itemVariants}
            className="group flex items-center space-x-3 text-slate-400 hover:text-cyber-neon transition-colors uppercase tracking-widest text-xs font-bold"
            >
            <div className="p-2 rounded-full border border-white/10 group-hover:border-cyber-neon group-hover:bg-cyber-neon/10 transition-all">
                <ArrowLeft className="w-4 h-4" />
            </div>
            <span>Abort Mission / Return to Grid</span>
            </motion.button>

            <motion.div variants={itemVariants} className="flex items-center space-x-4">
                <div className="text-right hidden md:block">
                    <div className="text-[10px] text-cyber-purple font-mono">ID: {movie.id.padStart(4, '0')}</div>
                    <div className="text-[10px] text-slate-500 font-mono">SECURE CONNECTION</div>
                </div>
                <div className="w-10 h-10 border border-cyber-purple/30 rounded flex items-center justify-center bg-cyber-purple/10">
                    <Database className="w-5 h-5 text-cyber-purple animate-pulse" />
                </div>
            </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: Primary Info */}
          <div className="lg:col-span-8">
            <motion.div variants={itemVariants} className="mb-2">
               <div className="flex flex-wrap gap-3 mb-4">
                  {movie.genres.map((g, i) => (
                     <span key={i} className="px-3 py-1 bg-cyber-neon/5 border border-cyber-neon/20 text-cyber-neon text-[10px] font-mono uppercase tracking-widest rounded-sm shadow-[0_0_10px_rgba(0,243,255,0.1)]">
                       {g}
                     </span>
                  ))}
                  <span className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono uppercase tracking-widest rounded-sm">
                      IMDB: {movie.rating}
                  </span>
               </div>
            </motion.div>
            
            <motion.h1 
              layoutId={`movie-title-${movie.id}`}
              className="text-5xl md:text-8xl font-display font-black text-white mb-6 leading-none uppercase tracking-tight text-glow mix-blend-screen"
            >
              {movie.title}
            </motion.h1>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col md:flex-row md:items-center gap-6 text-slate-400 font-mono text-sm mb-10"
            >
                <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-cyber-pink" />
                    <span>DURATION: {movie.duration}</span>
                </div>
                <div className="hidden md:block w-px h-4 bg-white/10" />
                <div className="flex items-center space-x-2">
                    <Film className="w-4 h-4 text-cyber-purple" />
                    <span>DIRECTOR: {movie.director.toUpperCase()}</span>
                </div>
                 <div className="hidden md:block w-px h-4 bg-white/10" />
                <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    <span>RELEASE: {movie.year}</span>
                </div>
            </motion.div>

            {/* Interactive Tabs */}
            <motion.div variants={itemVariants} className="flex space-x-1 mb-8 bg-white/5 p-1 rounded-lg w-fit backdrop-blur-sm border border-white/10">
              {['overview', 'tech', 'cast'].map((tab) => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeTab === tab ? 'bg-cyber-neon text-cyber-black shadow-[0_0_15px_rgba(0,243,255,0.4)]' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                >
                    {tab}
                </button>
              ))}
            </motion.div>

            <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="min-h-[300px]"
            >
                {activeTab === 'overview' && (
                    <div className="prose prose-invert max-w-none">
                         <p className="text-2xl text-slate-200 font-light italic border-l-2 border-cyber-neon pl-6 mb-8">
                            "{movie.tagline}"
                        </p>
                        <p className="text-lg text-slate-400 leading-relaxed mb-8 font-sans">
                            {movie.overview}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-4 max-w-md">
                             <div className="bg-cyber-dark p-4 border border-white/10 rounded cyber-border-corner group">
                                 <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Box Office</div>
                                 <div className="text-xl font-display text-green-400 flex items-center">
                                     <DollarSign className="w-4 h-4 mr-1" /> {movie.boxOffice}
                                 </div>
                             </div>
                             <div className="bg-cyber-dark p-4 border border-white/10 rounded cyber-border-corner group">
                                 <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Status</div>
                                 <div className="text-xl font-display text-cyber-neon">Archived</div>
                             </div>
                        </div>
                    </div>
                )}

                {activeTab === 'tech' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { title: 'Visual Effects Logic', icon: <Zap />, desc: movie.techSpecs.visualEffects, color: 'text-yellow-400', border: 'border-yellow-400/30' },
                                { title: 'Auditory Synthesis', icon: <Mic2 />, desc: movie.techSpecs.sound, color: 'text-cyber-pink', border: 'border-cyber-pink/30' },
                                { title: 'AI & Philosophy Core', icon: <Cpu />, desc: movie.techSpecs.aiConcept, color: 'text-cyber-neon', border: 'border-cyber-neon/30' }
                            ].map((item, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`p-6 bg-cyber-dark/50 border ${item.border} rounded-lg relative overflow-hidden group`}
                                >
                                    <div className={`absolute top-0 left-0 w-1 h-full ${item.color.replace('text', 'bg')}`} />
                                    <div className="flex items-start space-x-4 relative z-10">
                                        <div className={`p-3 rounded-full bg-white/5 ${item.color}`}>
                                            {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                                        </div>
                                        <div>
                                            <h3 className={`text-lg font-display font-bold mb-2 ${item.color}`}>{item.title}</h3>
                                            <p className="text-slate-400 font-mono text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                    {/* Tech Grid Background */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)', backgroundSize: '30px 30px' }}></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'cast' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {movie.cast.map((member, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center space-x-4 bg-cyber-dark/80 p-4 rounded border border-white/5 hover:border-cyber-purple/50 hover:bg-cyber-purple/5 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border border-white/10 group-hover:border-cyber-purple">
                                    <Users className="w-5 h-5 text-slate-400 group-hover:text-cyber-purple" />
                                </div>
                                <div>
                                    <div className="text-white font-display font-bold">{member.name}</div>
                                    <div className="text-cyber-neon text-xs font-mono uppercase">{member.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: AI Console */}
          <div className="lg:col-span-4">
            <motion.div 
              variants={itemVariants}
              className="sticky top-24"
            >
                <div className="bg-cyber-black/90 border border-cyber-neon/30 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)] backdrop-blur-xl">
                    {/* Header */}
                    <div className="bg-cyber-dark/90 p-4 border-b border-cyber-neon/20 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="text-xs font-bold font-display text-white tracking-widest">GEMINI CORE V2.5</span>
                        </div>
                         <Cpu className="w-4 h-4 text-cyber-neon" />
                    </div>

                    {/* Content Area */}
                    <div className="p-6 min-h-[400px] flex flex-col relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                        <div className="absolute inset-0 bg-cyber-black/90"></div>
                        
                        <div className="relative z-10 flex-grow font-mono text-sm">
                            {!aiData.analysis && !aiData.loading && (
                                <div className="flex flex-col items-center justify-center h-full text-center space-y-6 py-10">
                                    <div className="w-20 h-20 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
                                        <ShieldCheck className="w-8 h-8 text-slate-600" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-slate-300 font-bold">RESTRICTED ARCHIVE</p>
                                        <p className="text-slate-500 text-xs max-w-[200px] mx-auto">
                                            Request decryption of historical analysis for {movie.title}.
                                        </p>
                                    </div>
                                    <button 
                                        onClick={handleAnalyze}
                                        className="group relative px-6 py-3 overflow-hidden rounded bg-cyber-neon/10 text-cyber-neon border border-cyber-neon/50 font-bold uppercase text-xs tracking-widest hover:bg-cyber-neon hover:text-black transition-all duration-300"
                                    >
                                        <span className="relative z-10 flex items-center">
                                            <Zap className="w-3 h-3 mr-2" />
                                            Initialize Decryption
                                        </span>
                                        <div className="absolute inset-0 bg-cyber-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                                    </button>
                                </div>
                            )}

                            {aiData.loading && (
                                <div className="flex flex-col items-center justify-center h-full py-20">
                                    <div className="relative w-24 h-24 mb-6">
                                        <div className="absolute inset-0 border-4 border-cyber-neon/20 rounded-full"></div>
                                        <div className="absolute inset-0 border-4 border-t-cyber-neon border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                                        <div className="absolute inset-4 border-4 border-cyber-purple/20 rounded-full"></div>
                                        <div className="absolute inset-4 border-4 border-b-cyber-purple border-t-transparent border-r-transparent border-l-transparent rounded-full animate-spin-slow"></div>
                                    </div>
                                    <div className="text-cyber-neon font-mono text-xs animate-pulse text-center">
                                        ESTABLISHING NEURAL LINK...<br/>
                                        <span className="text-slate-500">Decrypting packets...</span>
                                    </div>
                                </div>
                            )}

                            {aiData.analysis && (
                                <div className="h-full overflow-y-auto scrollbar-thin pr-2">
                                    <div className="text-[10px] text-slate-500 mb-4 border-b border-dashed border-slate-700 pb-2">
                                        // REPORT_ID: {Math.floor(Math.random() * 100000)}<br/>
                                        // CLASSIFICATION: UNCLASSIFIED
                                    </div>
                                    <div className="text-cyber-neon/90 leading-relaxed whitespace-pre-wrap shadow-none">
                                        <TypewriterEffect text={aiData.analysis} />
                                    </div>
                                    <div className="mt-4 h-1 w-4 bg-cyber-neon animate-pulse"></div>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {/* Footer Stats */}
                    <div className="bg-cyber-dark p-2 border-t border-white/10 flex justify-between text-[10px] font-mono text-slate-500">
                        <span>MEM: 64TB</span>
                        <span>LATENCY: 12ms</span>
                    </div>
                </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};