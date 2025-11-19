import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Star, Activity, Clock } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      layoutId={`movie-container-${movie.id}`}
      onClick={() => onClick(movie)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-[500px] w-full cursor-pointer perspective-1000"
    >
      <div 
        className="absolute inset-0 bg-cyber-dark rounded-xl overflow-hidden border border-white/10 group-hover:border-cyber-neon/50 transition-colors duration-500 shadow-2xl"
        style={{ transform: "translateZ(0px)" }}
      >
        {/* Image Background */}
        <motion.div 
          layoutId={`movie-image-${movie.id}`}
          className="absolute inset-0 h-full w-full"
        >
          <img 
            src={movie.imageUrl} 
            alt={movie.title} 
            className="h-full w-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/40 to-transparent" />
          
          {/* Scanline on hover */}
          {hovered && (
            <motion.div 
              initial={{ top: '-10%' }}
              animate={{ top: '110%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-1 bg-cyber-neon/50 blur-sm z-20 shadow-[0_0_20px_rgba(0,243,255,0.5)]"
            />
          )}
        </motion.div>

        {/* Tech Overlay Elements */}
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-cyber-black/60 backdrop-blur-md border border-cyber-neon/30 px-3 py-1 rounded text-[10px] font-mono text-cyber-neon flex items-center space-x-2">
                <Activity className="w-3 h-3 animate-pulse" />
                <span>DATA_STREAM_ACTIVE</span>
            </div>
        </div>

        {/* Content Overlay */}
        <div 
            className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end h-full z-10"
            style={{ transform: "translateZ(20px)" }}
        >
          <motion.div 
            layoutId={`movie-meta-${movie.id}`} 
            className="mb-3 flex items-center space-x-3"
          >
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-cyber-neon text-cyber-black rounded-sm">
              {movie.year}
            </span>
             <div className="flex items-center text-slate-300 text-xs font-mono border border-white/20 px-2 py-1 rounded-sm bg-black/40 backdrop-blur-sm">
               <Clock className="w-3 h-3 mr-1" /> {movie.duration}
            </div>
            <div className="flex items-center text-yellow-400 text-xs font-bold">
               <Star className="w-3 h-3 mr-1 fill-yellow-400" /> {movie.rating}
            </div>
          </motion.div>

          <motion.h3 
            layoutId={`movie-title-${movie.id}`}
            className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wider text-glow group-hover:text-cyber-neon transition-colors"
          >
            {movie.title}
          </motion.h3>
          
          <p className="text-slate-400 text-sm line-clamp-2 mb-6 font-sans leading-relaxed group-hover:text-slate-200 transition-colors">
            {movie.overview}
          </p>

          {/* Futuristic Button */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4 group-hover:border-cyber-neon/30 transition-colors">
             <div className="flex flex-wrap gap-2">
                {movie.genres.slice(0,2).map(g => (
                    <span key={g} className="text-[10px] font-mono text-cyber-purple uppercase">#{g}</span>
                ))}
             </div>
             <div className="text-cyber-neon opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                 <span className="text-xs font-bold uppercase tracking-widest">Initialize &rarr;</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};