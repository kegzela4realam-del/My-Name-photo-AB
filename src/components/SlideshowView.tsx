import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Photo } from '../types';
import { cn } from '../utils';

interface SlideshowViewProps {
  photos: Photo[];
}

export default function SlideshowView({ photos }: SlideshowViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && photos.length > 0) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-neutral-500">
        <p className="text-lg font-medium">Add photos to start a slideshow</p>
      </div>
    );
  }

  const currentPhoto = photos[currentIndex];

  return (
    <div className="relative h-full w-full rounded-3xl overflow-hidden bg-black flex items-center justify-center group">
      <AnimatePresence mode="wait">
        <motion.div
           key={currentPhoto.id}
           initial={{ opacity: 0, scale: 1.1 }}
           animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 0.95 }}
           transition={{ duration: 1.5, ease: "easeInOut" }}
           className="absolute inset-0"
        >
          {/* Background Blur */}
          <div 
            className="absolute inset-0 bg-cover bg-center blur-3xl opacity-30 scale-110"
            style={{ backgroundImage: `url(${currentPhoto.url})` }}
          />
          {/* Main Image */}
          <img 
            src={currentPhoto.url} 
            alt={currentPhoto.title}
            className="w-full h-full object-contain relative z-10"
          />
        </motion.div>
      </AnimatePresence>

      {/* Info Overlay */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        key={currentPhoto.id + '-info'}
        className="absolute bottom-12 left-12 z-20 max-w-lg"
      >
        <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-primary mb-4 border border-white/10">
          Memory #{currentIndex + 1}
        </span>
        <h2 className="text-5xl font-display font-bold mb-4 drop-shadow-2xl">{currentPhoto.title}</h2>
        <p className="text-xl text-neutral-300 font-light leading-relaxed drop-shadow-xl">{currentPhoto.description}</p>
      </motion.div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 py-8 px-12 z-30 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
          >
            {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)}
              className="p-3 glass rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setCurrentIndex((prev) => (prev + 1) % photos.length)}
              className="p-3 glass rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-sm tracking-widest opacity-50">
            {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 5, ease: "linear", repeat: Infinity }}
              key={currentIndex}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
