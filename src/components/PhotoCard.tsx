import React from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2, Maximize2, MoreHorizontal } from 'lucide-react';
import { Photo } from '../types';
import { cn } from '../utils';

interface PhotoCardProps {
  key?: string | number | null;
  photo: Photo;
  index: number;
  onClick: () => void;
  onToggleFavorite: () => void;
  onDelete: () => void;
  isSelected?: boolean;
  onSelect?: (selected: boolean) => void;
}

export default function PhotoCard({
  photo,
  index,
  onClick,
  onToggleFavorite,
  onDelete,
  isSelected,
  onSelect
}: PhotoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      layout
      className={cn(
        "group relative rounded-3xl overflow-hidden cursor-zoom-in break-inside-avoid shadow-xl hover:shadow-primary/10 transition-all",
        isSelected && "ring-4 ring-primary"
      )}
      onClick={(e) => {
        if (e.shiftKey && onSelect) {
          onSelect(!isSelected);
        } else {
          onClick();
        }
      }}
    >
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
        <div className="flex justify-between items-start">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            className={cn(
              "p-2 rounded-full backdrop-blur-md border border-white/10 transition-colors",
              photo.isFavorite ? "bg-red-500/80 text-white border-red-500/20" : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <Heart size={18} fill={photo.isFavorite ? "currentColor" : "none"} />
          </motion.button>

          <div className="flex gap-2">
            <button
               onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-red-500/80 hover:border-red-500/20 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-display font-bold leading-tight line-clamp-1">{photo.title}</h3>
          <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed opacity-80">{photo.description}</p>
          
          <div className="flex items-center gap-2 pt-2">
            {photo.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-full bg-primary/20 border border-primary/20 text-[10px] font-bold uppercase tracking-wider text-primary">
                {tag}
              </span>
            ))}
            {photo.tags.length > 2 && (
              <span className="text-[10px] text-neutral-400 font-bold">+{photo.tags.length - 2}</span>
            )}
          </div>
        </div>
      </div>

      {/* Selection Multi-select Indicator */}
      {isSelected && (
        <div className="absolute top-4 left-4 z-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center border-2 border-white">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      )}
    </motion.div>
  );
}
