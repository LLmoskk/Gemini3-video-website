import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BackgroundGrid } from './components/BackgroundGrid';
import { MovieCard } from './components/MovieCard';
import { MovieDetail } from './components/MovieDetail';
import { Movie, ViewState } from './types';
import { MonitorPlay, Search, Terminal, Radio } from 'lucide-react';

// Static Data for the Sci-Fi Database
const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Blade Runner 2049',
    year: '2017',
    director: 'Denis Villeneuve',
    tagline: 'More human than human.',
    overview: 'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who\'s been missing for thirty years. A visually stunning masterpiece questioning the nature of the soul.',
    imageUrl: 'https://picsum.photos/seed/br2049/600/900',
    backdropUrl: 'https://picsum.photos/seed/br2049bg/1920/1080',
    rating: 9.2,
    duration: '2h 44m',
    boxOffice: '$259.3M',
    cast: [
      { name: 'Ryan Gosling', role: 'K' },
      { name: 'Harrison Ford', role: 'Rick Deckard' },
      { name: 'Ana de Armas', role: 'Joi' },
      { name: 'Sylvia Hoeks', role: 'Luv' }
    ],
    genres: ['Cyberpunk', 'Neo-Noir', 'Sci-Fi'],
    techSpecs: {
      visualEffects: 'Holographic overlays, brutalist architecture, flying spinners.',
      sound: 'Synthesized Hans Zimmer score with deep bass resonance.',
      aiConcept: 'Artificial consciousness and digital companions (Joi).'
    }
  },
  {
    id: '2',
    title: 'Inception',
    year: '2010',
    director: 'Christopher Nolan',
    tagline: 'Your mind is the scene of the crime.',
    overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. Time dilation and physics distortion ensue.',
    imageUrl: 'https://picsum.photos/seed/inception/600/900',
    backdropUrl: 'https://picsum.photos/seed/inceptionbg/1920/1080',
    rating: 8.8,
    duration: '2h 28m',
    boxOffice: '$836.8M',
    cast: [
      { name: 'Leonardo DiCaprio', role: 'Cobb' },
      { name: 'Joseph Gordon-Levitt', role: 'Arthur' },
      { name: 'Elliot Page', role: 'Ariadne' },
      { name: 'Tom Hardy', role: 'Eames' }
    ],
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    techSpecs: {
      visualEffects: 'Folding cities, zero-gravity combat, recursive environments.',
      sound: 'Iconic "BRAAAM" sound design indicating dream layers.',
      aiConcept: 'Dream architecture and subconscious security projections.'
    }
  },
  {
    id: '3',
    title: 'The Matrix',
    year: '1999',
    director: 'The Wachowskis',
    tagline: 'Welcome to the Real World.',
    overview: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers. The definition of cyberpunk cool.',
    imageUrl: 'https://picsum.photos/seed/matrix/600/900',
    backdropUrl: 'https://picsum.photos/seed/matrixbg/1920/1080',
    rating: 9.5,
    duration: '2h 16m',
    boxOffice: '$467.2M',
    cast: [
      { name: 'Keanu Reeves', role: 'Neo' },
      { name: 'Laurence Fishburne', role: 'Morpheus' },
      { name: 'Carrie-Anne Moss', role: 'Trinity' },
      { name: 'Hugo Weaving', role: 'Agent Smith' }
    ],
    genres: ['Cyberpunk', 'Action', 'Philosophy'],
    techSpecs: {
      visualEffects: 'Bullet time photography, green code rain, wire-fu.',
      sound: 'Industrial metal soundtrack and digital artifacts.',
      aiConcept: 'Simulated reality theory and machine dominance.'
    }
  },
  {
    id: '4',
    title: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. A scientifically grounded journey into black holes and relativity.',
    imageUrl: 'https://picsum.photos/seed/interstellar/600/900',
    backdropUrl: 'https://picsum.photos/seed/interstellarbg/1920/1080',
    rating: 9.0,
    duration: '2h 49m',
    boxOffice: '$773.8M',
    cast: [
      { name: 'Matthew McConaughey', role: 'Cooper' },
      { name: 'Anne Hathaway', role: 'Brand' },
      { name: 'Jessica Chastain', role: 'Murph' },
      { name: 'Michael Caine', role: 'Professor Brand' }
    ],
    genres: ['Space Opera', 'Drama', 'Sci-Fi'],
    techSpecs: {
      visualEffects: 'Accurate black hole rendering (Gargantua), tesseract visualization.',
      sound: 'Pipe organ score reflecting vastness of space.',
      aiConcept: 'TARS/CASE robots: Functional utility AI with humor settings.'
    }
  },
  {
    id: '5',
    title: 'Ex Machina',
    year: '2014',
    director: 'Alex Garland',
    tagline: 'There is nothing more human than the will to survive.',
    overview: 'A young programmer is selected to participate in a ground-breaking experiment in synthetic intelligence by evaluating the human qualities of a highly advanced humanoid A.I.',
    imageUrl: 'https://picsum.photos/seed/exmachina/600/900',
    backdropUrl: 'https://picsum.photos/seed/exmachinabg/1920/1080',
    rating: 8.5,
    duration: '1h 48m',
    boxOffice: '$36.9M',
    cast: [
      { name: 'Domhnall Gleeson', role: 'Caleb' },
      { name: 'Alicia Vikander', role: 'Ava' },
      { name: 'Oscar Isaac', role: 'Nathan' },
      { name: 'Sonoya Mizuno', role: 'Kyoko' }
    ],
    genres: ['Thriller', 'Psychological', 'Sci-Fi'],
    techSpecs: {
      visualEffects: 'Transparent robotic anatomy, confined minimalist spaces.',
      sound: 'Subtle, unsettling ambient noise.',
      aiConcept: 'The Turing Test, manipulation, and AI sentience.'
    }
  },
  {
    id: '6',
    title: 'Dune: Part Two',
    year: '2024',
    director: 'Denis Villeneuve',
    tagline: 'Long live the fighters.',
    overview: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Epic scale planetary romance.',
    imageUrl: 'https://picsum.photos/seed/dune2/600/900',
    backdropUrl: 'https://picsum.photos/seed/dune2bg/1920/1080',
    rating: 9.4,
    duration: '2h 46m',
    boxOffice: '$711.8M',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides' },
      { name: 'Zendaya', role: 'Chani' },
      { name: 'Austin Butler', role: 'Feyd-Rautha' },
      { name: 'Rebecca Ferguson', role: 'Lady Jessica' }
    ],
    genres: ['Space Opera', 'Adventure', 'Sci-Fi'],
    techSpecs: {
      visualEffects: 'Sandworm physics, ornithopter flight dynamics.',
      sound: 'Alien vocalizations and deep desert rumbling.',
      aiConcept: 'A future without AI (Butlerian Jihad) focusing on human mental conditioning.'
    }
  }
];

function App() {
  const [viewState, setViewState] = useState<ViewState>(ViewState.GRID);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setViewState(ViewState.DETAIL);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setViewState(ViewState.GRID);
    setTimeout(() => setSelectedMovie(null), 500);
  };

  return (
    <div className="min-h-screen bg-cyber-black text-slate-200 font-sans selection:bg-cyber-neon selection:text-cyber-black overflow-hidden">
      <BackgroundGrid />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-cyber-black/90 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 group cursor-pointer" 
            onClick={handleBack}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <MonitorPlay className="w-8 h-8 text-cyber-neon" />
              <div className="absolute inset-0 bg-cyber-neon blur-lg opacity-40 animate-pulse" />
            </div>
            <span className="text-2xl font-display font-bold tracking-[0.2em] text-white">
              CYBER<span className="text-cyber-purple">CINE</span>
            </span>
          </motion.div>
          
          <div className="flex items-center space-x-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex items-center space-x-2 text-xs font-mono text-cyber-neon border border-cyber-neon/20 bg-cyber-neon/5 px-3 py-1 rounded"
            >
              <Radio className="w-3 h-3 animate-pulse" />
              <span>NET_LINK: SECURE</span>
            </motion.div>
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-400 hover:text-cyber-neon">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative pt-24 pb-20">
        <AnimatePresence mode="wait">
          {viewState === ViewState.GRID ? (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, filter: 'blur(20px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              transition={{ duration: 0.6 }}
              className="container mx-auto px-6"
            >
              {/* Hero Section */}
              <div className="py-20 text-center relative z-10">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-cyber-neon/10 blur-[100px] rounded-full pointer-events-none" />
                
                <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8, ease: "easeOut" }}
                   className="inline-block relative"
                >
                  <h1 className="text-6xl md:text-9xl font-display font-black mb-2 uppercase tracking-tighter text-white relative z-10 mix-blend-overlay">
                    Archive 2150
                  </h1>
                  <h1 className="text-6xl md:text-9xl font-display font-black mb-6 uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-transparent absolute top-0 left-0 w-full h-full z-20 opacity-50">
                    Archive 2150
                  </h1>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="flex flex-col items-center"
                >
                  <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
                    Decrypted historical data from the golden age of speculative cinema.
                  </p>
                  <div className="mt-6 flex items-center space-x-2 text-xs font-mono text-cyber-purple uppercase tracking-widest border border-cyber-purple/30 px-4 py-2 rounded-full bg-cyber-purple/5">
                    <Terminal className="w-3 h-3" />
                    <span>Powered by Gemini Neural Core 2.5</span>
                  </div>
                </motion.div>
              </div>

              {/* Movie Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 perspective-[2000px]">
                {MOVIES.map((movie, index) => (
                  <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-20"
            >
              {selectedMovie && (
                <MovieDetail movie={selectedMovie} onBack={handleBack} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-8 bg-cyber-black relative z-10">
         <div className="container mx-auto px-6 text-center">
           <p className="text-slate-600 font-mono text-xs tracking-[0.2em] uppercase">
             © 2077 CyberCine Database // End of Line
           </p>
         </div>
      </footer>
    </div>
  );
}

export default App;