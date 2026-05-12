import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play } from 'lucide-react';
import { Photo } from '../types';
import PhotoCard from './PhotoCard';

interface GalleryViewProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  toggleFavorite: (id: string) => void;
  deletePhoto: (id: string) => void;
  multiSelect: string[];
  setMultiSelect: (ids: string[]) => void;
  onStartSlideshow: () => void;
  onSeedData: () => void;
}

export default function GalleryView({
  photos,
  onPhotoClick,
  toggleFavorite,
  deletePhoto,
  multiSelect,
  setMultiSelect,
  onStartSlideshow,
  onSeedData
}: GalleryViewProps) {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-neutral-500 gap-6">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-12 h-12 bg-white/10 rounded-2xl animate-pulse"
          />
        </div>
        <div className="text-center">
          <p className="text-xl font-display font-medium text-white mb-2">Your gallery is empty</p>
          <p className="text-sm max-w-sm">Upload your first memory to get started, or explore the features with some demo content.</p>
        </div>
        <button 
          onClick={onSeedData}
          className="px-6 py-3 glass hover:bg-white/10 rounded-2xl font-bold text-primary transition-all"
        >
          Explore Demo Memories
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      {/* Featured Memory Reel Teaser */}
      {photos.length >= 3 && (
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-64 rounded-[2.5rem] overflow-hidden group cursor-pointer border border-white/10"
          onClick={onStartSlideshow}
        >
          <div className="absolute inset-0 flex gap-1">
             {photos.slice(0, 4).map((p, i) => (
               <div key={p.id} className="flex-1 h-full overflow-hidden">
                 <img src={p.url} alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
               </div>
             ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
             <div className="flex items-center gap-2 mb-4">
               <Sparkles className="text-primary" size={20} />
               <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Cinematic Memory Reel</span>
             </div>
             <h2 className="text-4xl font-display font-bold mb-4 tracking-tight">Relive your favorites.</h2>
             <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold w-fit hover:scale-105 transition-transform group-hover:bg-primary group-hover:text-white">
                <Play size={18} fill="currentColor" />
                Watch Slideshow
             </button>
          </div>
        </motion.section>
      )}

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {photos.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            index={index}
            onClick={() => onPhotoClick(photo)}
            onToggleFavorite={() => toggleFavorite(photo.id)}
            onDelete={() => deletePhoto(photo.id)}
            isSelected={multiSelect.includes(photo.id)}
            onSelect={(selected) => {
              if (selected) {
                setMultiSelect([...multiSelect, photo.id]);
              } else {
                setMultiSelect(multiSelect.filter(id => id !== photo.id));
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}

