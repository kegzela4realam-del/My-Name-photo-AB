import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  File, 
  CheckCircle2, 
  AlertCircle,
  Tag as TagIcon
} from 'lucide-react';
import { Album, Photo } from '../types';
import { cn } from '../utils';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (photoData: Omit<Photo, 'id' | 'date'>) => Photo;
  albums: Album[];
  activeAlbumId: string;
}

export default function UploadModal({
  onClose,
  onUpload,
  albums,
  activeAlbumId
}: UploadModalProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState(activeAlbumId === 'all' ? 'all' : activeAlbumId);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const processUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);

    for (const file of files) {
      const reader = new FileReader();
      await new Promise((resolve) => {
        reader.onload = async (e) => {
          const url = e.target?.result as string;
          onUpload({
            url,
            title: files.length === 1 ? (title || file.name) : file.name,
            description: description,
            albumId: selectedAlbumId,
            tags: tags,
            isFavorite: false,
            type: file.type,
            size: file.size
          });
          resolve(null);
        };
        reader.readAsDataURL(file);
      });
    }

    setUploading(false);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-4xl glass-dark border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl h-[640px]"
      >
        {/* Left: Content Area */}
        <div className="flex-1 p-8 flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-display font-bold">Upload Memories</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X/></button>
          </div>

          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={cn(
              "flex-1 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center gap-4 transition-all overflow-hidden relative",
              isDragging ? "border-primary bg-primary/10" : "border-white/10 hover:border-white/20 bg-white/5"
            )}
          >
            {files.length > 0 ? (
              <div className="flex flex-col items-center gap-4 w-full h-full p-4">
                 <div className="grid grid-cols-4 gap-4 w-full">
                   {files.slice(0, 8).map((f, i) => (
                     <div key={i} className="aspect-square bg-white/5 rounded-xl flex items-center justify-center border border-white/10 relative group">
                        <ImageIcon className="text-neutral-600" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <CheckCircle2 size={16} className="text-green-500" />
                        </div>
                     </div>
                   ))}
                   {files.length > 8 && (
                     <div className="aspect-square bg-white/5 rounded-xl flex items-center justify-center border border-white/10 text-xs font-bold text-neutral-500">
                        +{files.length - 8}
                     </div>
                   )}
                 </div>
                 <p className="text-sm font-medium text-primary">{files.length} file(s) selected</p>
                 <button 
                  onClick={() => setFiles([])}
                  className="text-xs text-neutral-500 hover:text-white underline underline-offset-4"
                >
                  Clear all
                </button>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/20">
                  <Upload size={32} />
                </div>
                <div className="text-center">
                  <p className="text-lg font-medium">Drag & Drop photos here</p>
                  <p className="text-sm text-neutral-500">or click to browse your files</p>
                </div>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                />
              </>
            )}
          </div>

          <div className="flex gap-4">
            <button
               onClick={onClose}
               className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all"
            >
              Cancel
            </button>
            <button
              onClick={processUpload}
              disabled={files.length === 0 || uploading}
              className={cn(
                "flex-[2] py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all",
                (files.length === 0 || uploading) && "opacity-50 grayscale cursor-not-allowed"
              )}
            >
              {uploading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  <span>Upload Photos</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Info Area */}
        <div className="w-full md:w-80 bg-white/5 p-8 flex flex-col gap-8 border-l border-white/5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Information</p>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400">Title</label>
              <input 
                type="text" 
                placeholder="Memory name..." 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 bg-black/20 border border-white/10 rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400">Description</label>
              <textarea 
                rows={3}
                placeholder="What's the story behind these photos?" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400">Album</label>
              <select 
                value={selectedAlbumId}
                onChange={(e) => setSelectedAlbumId(e.target.value)}
                className="w-full h-11 bg-black/20 border border-white/10 rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {albums.map(album => (
                  <option key={album.id} value={album.id}>{album.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400">Tags</label>
              <div className="flex flex-wrap gap-2">
                {['Summer', 'Travel', 'Work', 'Fun'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => {
                      if (tags.includes(tag)) setTags(tags.filter(t => t !== tag));
                      else setTags([...tags, tag]);
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all",
                      tags.includes(tag) ? "bg-primary border-primary text-white" : "bg-white/5 border-white/10 text-neutral-400 hover:border-white/20"
                    )}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto bg-primary/5 rounded-2xl p-4 border border-primary/10">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle size={14} className="text-primary" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Pro Tip</p>
            </div>
            <p className="text-[10px] text-neutral-400 leading-relaxed">
              You can multi-select images by holding Shift while selecting files from your computer.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
