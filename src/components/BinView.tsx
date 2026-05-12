import { motion } from 'motion/react';
import { RefreshCw, Trash2, ShieldAlert } from 'lucide-react';
import { BinItem } from '../types';
import { formatRelativeTime } from '../utils';

interface BinViewProps {
  items: BinItem[];
  onRestore: (binId: string) => void;
  onPermanentDelete: (binId: string) => void;
}

export default function BinView({ items, onRestore, onPermanentDelete }: BinViewProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-neutral-500 gap-4">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
          <Trash2 size={40} />
        </div>
        <p className="text-lg font-medium">Recycle bin is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm">
        <ShieldAlert size={18} />
        <p>Items in the trash will be permanently deleted after 30 days. You can restore them anytime before that.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group glass-dark rounded-3xl overflow-hidden border border-white/5"
          >
            <div className="relative aspect-[4/3]">
              <img 
                src={item.photo.url} 
                alt={item.photo.title}
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button
                  onClick={() => onRestore(item.id)}
                  className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95"
                  title="Restore"
                >
                  <RefreshCw size={24} />
                </button>
                <button
                  onClick={() => onPermanentDelete(item.id)}
                  className="p-3 bg-red-500/80 hover:bg-red-500 backdrop-blur-md rounded-full text-white transition-all hover:scale-110 active:scale-95"
                  title="Delete Permanently"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-medium truncate">{item.photo.title}</h4>
              <p className="text-xs text-neutral-500 mt-1">Deleted {formatRelativeTime(item.deletedAt)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
