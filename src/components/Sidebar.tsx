import { motion } from 'motion/react';
import { 
  FolderOpen, 
  Grid, 
  Clock, 
  Heart, 
  Trash2, 
  Plus,
  ChevronRight,
  Shield,
  Layers
} from 'lucide-react';
import { Album, ViewMode } from '../types';
import { cn } from '../utils';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  activeAlbumId: string;
  setActiveAlbumId: (id: string) => void;
  albums: Album[];
  onAddAlbum: (name: string) => void;
  onViewChange: (mode: ViewMode) => void;
  currentView: ViewMode;
}

export default function Sidebar({
  isOpen,
  setIsOpen,
  activeAlbumId,
  setActiveAlbumId,
  albums,
  onViewChange,
  currentView
}: SidebarProps) {
  const navItems = [
    { id: 'grid', label: 'All Photos', icon: Grid, view: 'grid' as ViewMode },
    { id: 'timeline', label: 'Timeline', icon: Clock, view: 'timeline' as ViewMode },
    { id: 'favorites', label: 'Favorites', icon: Heart, view: 'grid' as ViewMode },
    { id: 'bin', label: 'Trash', icon: Trash2, view: 'bin' as ViewMode },
  ];

  return (
    <aside 
      className={cn(
        "fixed inset-y-0 left-0 z-30 w-20 flex flex-col items-center py-10 border-r border-white/5 bg-black/40 backdrop-blur-xl transition-transform duration-300 lg:relative lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}
    >
      <div className="flex flex-col h-full items-center">
        <div className="mb-16">
          <span className="font-serif text-3xl font-bold italic text-primary">O</span>
        </div>

        <nav className="flex flex-col space-y-12 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'favorites') {
                  setActiveAlbumId('favorites');
                  onViewChange('grid');
                } else {
                  onViewChange(item.view);
                  if (item.view === 'grid') setActiveAlbumId('all');
                }
              }}
              className="group relative flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className={cn(
                "w-10 h-10 flex items-center justify-center rounded-full glass transition-all group-hover:border-white/40",
                (currentView === item.view && (item.id !== 'favorites' || activeAlbumId === 'favorites')) 
                  ? "border-primary text-primary" 
                  : "text-zinc-500"
              )}>
                <item.icon size={18} />
              </div>
              <span className={cn(
                "vertical-text text-[10px] uppercase letter-spacing-lg font-semibold transition-all",
                (currentView === item.view && (item.id !== 'favorites' || activeAlbumId === 'favorites'))
                  ? "text-white border-r-2 border-white pr-2"
                  : "text-zinc-500 hover:text-white"
              )}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition-transform"
          >
            <Layers size={18} className="text-zinc-400" />
          </button>
        </div>
      </div>
    </aside>
  );
}
