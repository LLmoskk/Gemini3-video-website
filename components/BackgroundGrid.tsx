import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-cyber-black">
      
      {/* Scanning Line */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-20">
        <div className="w-full h-[20%] bg-gradient-to-b from-transparent via-cyber-neon/30 to-transparent animate-scan blur-sm" />
      </div>

      {/* Animated Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          rotate: [0, 45, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyber-purple rounded-full blur-[150px] opacity-10 mix-blend-screen"
      />
      
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.15, 0.1],
          x: [0, -50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[1000px] h-[1000px] bg-cyber-dark rounded-full blur-[120px] opacity-20 mix-blend-color-dodge"
      />

      {/* Perspective Grid */}
      <div 
        className="absolute inset-0 opacity-20" 
        style={{ 
          backgroundImage: `
            linear-gradient(to right, rgba(0, 243, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 243, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
          transformOrigin: 'top center'
        }} 
      />

      {/* Flat Grid Overlay */}
       <div 
        className="absolute inset-0 opacity-5" 
        style={{ 
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }} 
      />

      {/* Floating Dust Particles (Simulated) */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.5,
            scale: Math.random() * 2
          }}
          animate={{ 
            y: [null, Math.random() * -100],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 5 + Math.random() * 10, 
            repeat: Infinity,
            ease: "linear" 
          }}
          style={{
            width: Math.random() * 3 + 'px',
            height: Math.random() * 3 + 'px',
          }}
        />
      ))}
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-cyber-black opacity-90" style={{ background: 'radial-gradient(circle, transparent 40%, #020617 100%)'}} />
    </div>
  );
};