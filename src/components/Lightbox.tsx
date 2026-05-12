import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Trash2, 
  Download, 
  Share2, 
  Maximize2,
  Minimize2,
  Info,
  Calendar,
  Tag as TagIcon
} from 'lucide-react';
import { Photo } from '../types';
import { cn, formatDate } from '../utils';

interface LightboxProps {
  photo: Photo;
  allPhotos: Photo[];
  onClose: () => void;
  onNext: (photo: Photo) => void;
  onPrev: (photo: Photo) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Lightbox({
  photo,
  allPhotos,
  onClose,
  onNext,
  onPrev,
  onToggleFavorite,
  onDelete
}: LightboxProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const currentIndex = allPhotos.findIndex(p => p.id === photo.id);

  const handleNext = useCallback(() => {
    const nextPhoto = allPhotos[(currentIndex + 1) % allPhotos.length];
    onNext(nextPhoto);
  }, [allPhotos, currentIndex, onNext]);

  const handlePrev = useCallback(() => {
    const prevPhoto = allPhotos[(currentIndex - 1 + allPhotos.length) % allPhotos.length];
    onPrev(prevPhoto);
  }, [allPhotos, currentIndex, onPrev]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handleNext, handlePrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl"
    >
      {/* Top Bar */}
      <div className="absolute top-0 inset-x-0 h-20 px-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-3 hover:bg-white/10 rounded-full transition-colors text-white"
          >
            <X size={24} />
          </button>
          <div>
            <h3 className="text-lg font-display font-bold leading-tight">{photo.title}</h3>
            <p className="text-xs text-neutral-500">{formatDate(photo.date)}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => onToggleFavorite(photo.id)}
            className={cn(
              "p-3 rounded-full transition-all",
              photo.isFavorite ? "text-red-500 bg-red-500/10" : "text-white hover:bg-white/10"
            )}
          >
            <Heart size={20} fill={photo.isFavorite ? "currentColor" : "none"} />
          </button>
          <button className="p-3 text-white hover:bg-white/10 rounded-full transition-colors">
            <Download size={20} />
          </button>
          <button className="p-3 text-white hover:bg-white/10 rounded-full transition-colors">
            <Share2 size={20} />
          </button>
          <div className="w-px h-8 bg-white/10 mx-2" />
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className={cn(
              "p-3 rounded-full transition-all",
              showInfo ? "bg-primary text-white" : "text-white hover:bg-white/10"
            )}
          >
            <Info size={20} />
          </button>
          <button 
            onClick={() => onDelete(photo.id)}
            className="p-3 text-white hover:bg-red-500/20 hover:text-red-500 rounded-full transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {/* Main Image Area */}
      <div className="relative flex-1 h-full flex items-center justify-center p-20 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.05, x: -20 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full flex items-center justify-center"
          >
            <motion.div
              layout
              className={cn(
                "relative max-h-full max-w-full rounded-2xl overflow-hidden shadow-2xl transition-all duration-300",
                isZoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
              )}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button 
          onClick={handlePrev}
          className="absolute left-8 p-4 glass rounded-full text-white hover:bg-white/20 transition-all active:scale-90"
        >
          <ChevronLeft size={32} />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-8 p-4 glass rounded-full text-white hover:bg-white/20 transition-all active:scale-90"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Info Sidebar */}
      <AnimatePresence>
        {showInfo && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="w-96 glass-dark border-l border-white/10 h-full p-8 overflow-y-auto custom-scrollbar"
          >
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-display font-bold">Details</h2>
              <button 
                onClick={() => setShowInfo(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8">
              <section className="space-y-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">About</p>
                <h3 className="text-xl font-semibold">{photo.title}</h3>
                <p className="text-neutral-400 leading-relaxed font-light">{photo.description}</p>
              </section>

              <section className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Metadata</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-neutral-300">
                    <Calendar size={16} className="text-primary" />
                    <span>Created: {formatDate(photo.date)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-300">
                    <Maximize2 size={16} className="text-secondary" />
                    <span>Resolution: 4032 × 3024</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-300">
                    <Download size={16} className="text-accent" />
                    <span>Size: {(photo.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors cursor-pointer">
                      <TagIcon size={12} className="text-neutral-500" />
                      {tag}
                    </span>
                  ))}
                  <button className="px-3 py-1.5 rounded-xl bg-primary/20 border border-primary/20 text-xs font-bold text-primary hover:bg-primary/30 transition-colors">
                    + Add Tag
                  </button>
                </div>
              </section>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
