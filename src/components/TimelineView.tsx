import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Photo } from '../types';
import { formatDate } from '../utils';

interface TimelineViewProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
}

export default function TimelineView({ photos, onPhotoClick }: TimelineViewProps) {
  const groupedPhotos = useMemo(() => {
    const groups: { [key: string]: Photo[] } = {};
    
    // Sort photos by date descending
    const sorted = [...photos].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    sorted.forEach(photo => {
      const date = new Date(photo.date);
      const key = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      if (!groups[key]) groups[key] = [];
      groups[key].push(photo);
    });
    
    return Object.entries(groups);
  }, [photos]);

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-neutral-500">
        <p className="text-lg font-medium">No photos in your timeline</p>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {groupedPhotos.map(([month, monthPhotos], groupIndex) => (
        <section key={month} className="relative">
          <div className="sticky top-0 z-10 py-4 bg-neutral-950/80 backdrop-blur-md -mx-8 px-8 mb-8 border-b border-white/5 flex items-end gap-4">
            <h2 className="text-3xl font-display font-bold tracking-tight">{month}</h2>
            <span className="text-sm font-medium text-neutral-500 mb-1">{monthPhotos.length} photos</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {monthPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg group relative"
                onClick={() => onPhotoClick(photo)}
              >
                <img 
                  src={photo.url} 
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white px-3 py-1 glass rounded-full">
                    {formatDate(photo.date)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
