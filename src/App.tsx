/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Grid, 
  Clock, 
  Heart, 
  Trash2, 
  Search, 
  Menu, 
  X, 
  Moon, 
  Sun,
  Play,
  Share2,
  Download,
  Settings,
  MoreVertical,
  Filter,
  FolderOpen
} from 'lucide-react';
import { useGallery } from './hooks/useGallery';
import { ViewMode, Photo, Album } from './types';
import { cn } from './utils';

// Components (to be created)
import Sidebar from './components/Sidebar';
import GalleryView from './components/GalleryView';
import TimelineView from './components/TimelineView';
import SlideshowView from './components/SlideshowView';
import BinView from './components/BinView';
import Lightbox from './components/Lightbox';
import UploadModal from './components/UploadModal';

export default function App() {
  const { 
    photos, 
    albums, 
    bin, 
    isLoaded, 
    addPhoto, 
    updatePhoto, 
    deletePhoto, 
    restorePhoto, 
    permanentDelete, 
    toggleFavorite,
    addAlbum,
    seedDemoData
  } = useGallery();

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeAlbumId, setActiveAlbumId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [multiSelect, setMultiSelect] = useState<string[]>([]);

  // Filtering Logic
  const filteredPhotos = useMemo(() => {
    let result = photos;

    if (activeAlbumId !== 'all') {
      if (activeAlbumId === 'favorites') {
        result = result.filter(p => p.isFavorite);
      } else {
        result = result.filter(p => p.albumId === activeAlbumId);
      }
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [photos, activeAlbumId, searchQuery]);

  if (!isLoaded) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-neutral-950">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-bg-dark text-neutral-100 overflow-hidden font-sans bg-editorial">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        activeAlbumId={activeAlbumId}
        setActiveAlbumId={(id) => {
          setActiveAlbumId(id);
          if (viewMode === 'bin') setViewMode('grid');
        }}
        albums={albums}
        onAddAlbum={addAlbum}
        onViewChange={(mode) => setViewMode(mode)}
        currentView={viewMode}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-12 z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-white/10 rounded-full lg:hidden"
              >
                <Menu size={20} />
              </button>
              <h1 className="text-4xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-500">
                Oges Xclusive Beads
              </h1>
            </div>
            
            <div className="relative flex items-center">
              <Search className="absolute left-3 text-neutral-600" size={16} />
              <input 
                type="text" 
                placeholder="Search the archive..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-6 text-xs w-64 focus:outline-none focus:border-white/20 transition-all font-light"
              />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-right">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold">Collector</p>
                <p className="text-sm font-semibold text-primary">Angela Mba</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-neutral-800 border border-white/10 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Angela" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setViewMode(viewMode === 'slideshow' ? 'grid' : 'slideshow')}
                className={cn(
                  "p-2.5 rounded-full border border-white/10 transition-all",
                  viewMode === 'slideshow' ? "bg-primary text-black" : "hover:bg-white/5"
                )}
                title="Slideshow"
              >
                <Play size={18} fill={viewMode === 'slideshow' ? "currentColor" : "none"} />
              </button>
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="w-10 h-10 bg-white text-black hover:bg-primary transition-colors rounded-full flex items-center justify-center shadow-xl shadow-black/40"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-12 pt-8 custom-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewMode}-${activeAlbumId}-${searchQuery}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {viewMode === 'grid' && (
                <GalleryView 
                  photos={filteredPhotos}
                  onPhotoClick={(p) => setSelectedPhoto(p)}
                  toggleFavorite={toggleFavorite}
                  deletePhoto={deletePhoto}
                  multiSelect={multiSelect}
                  setMultiSelect={setMultiSelect}
                  onStartSlideshow={() => setViewMode('slideshow')}
                  onSeedData={seedDemoData}
                />
              )}
              {viewMode === 'timeline' && (
                <TimelineView 
                  photos={filteredPhotos}
                  onPhotoClick={(p) => setSelectedPhoto(p)}
                />
              )}
              {viewMode === 'slideshow' && (
                <SlideshowView photos={filteredPhotos} />
              )}
              {viewMode === 'bin' && (
                <BinView 
                  items={bin}
                  onRestore={restorePhoto}
                  onPermanentDelete={permanentDelete}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {selectedPhoto && (
          <Lightbox 
            photo={selectedPhoto}
            allPhotos={filteredPhotos}
            onClose={() => setSelectedPhoto(null)}
            onNext={(p) => setSelectedPhoto(p)}
            onPrev={(p) => setSelectedPhoto(p)}
            onToggleFavorite={toggleFavorite}
            onDelete={(id) => {
              deletePhoto(id);
              setSelectedPhoto(null);
            }}
          />
        )}
        {isUploadModalOpen && (
          <UploadModal 
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
            onUpload={addPhoto}
            albums={albums}
            activeAlbumId={activeAlbumId}
          />
        )}
      </AnimatePresence>

      <button className="fixed bottom-8 right-8 p-4 glass rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform z-50 text-primary">
        <Menu size={24} />
      </button>
    </div>
  );
}

