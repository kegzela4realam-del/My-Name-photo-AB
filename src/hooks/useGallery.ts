import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Photo, Album, BinItem, ViewMode } from '../types';

const STORAGE_KEY = 'lumina_gallery_data';

interface GalleryData {
  photos: Photo[];
  albums: Album[];
  bin: BinItem[];
}

export function useGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [bin, setBin] = useState<BinItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initial Load
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data: GalleryData = JSON.parse(saved);
        setPhotos(data.photos || []);
        setAlbums(data.albums || []);
        setBin(data.bin || []);
      } catch (e) {
        console.error('Failed to parse gallery data', e);
      }
    } else {
      // Default Albums
      const defaultAlbums: Album[] = [
        { id: 'all', name: 'All Photos', description: 'Everything in one place', createdAt: new Date().toISOString(), isPrivate: false },
        { id: 'family', name: 'Family', description: 'Special moments with family', createdAt: new Date().toISOString(), isPrivate: false },
        { id: 'travel', name: 'Travel', description: 'Adventures around the world', createdAt: new Date().toISOString(), isPrivate: false },
        { id: 'nature', name: 'Nature', description: 'The beauty of the outdoors', createdAt: new Date().toISOString(), isPrivate: false },
        { id: 'work', name: 'Work', description: 'Projects and office life', createdAt: new Date().toISOString(), isPrivate: false },
        { id: 'events', name: 'Events', description: 'Parties and gatherings', createdAt: new Date().toISOString(), isPrivate: false },
      ];
      setAlbums(defaultAlbums);
    }
    setIsLoaded(true);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (isLoaded) {
      const data: GalleryData = { photos, albums, bin };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [photos, albums, bin, isLoaded]);

  const addPhoto = useCallback((photoData: Omit<Photo, 'id' | 'date'>) => {
    const newPhoto: Photo = {
      ...photoData,
      id: uuidv4(),
      date: new Date().toISOString(),
    };
    setPhotos(prev => [newPhoto, ...prev]);
    return newPhoto;
  }, []);

  const updatePhoto = useCallback((id: string, updates: Partial<Photo>) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePhoto = useCallback((id: string) => {
    const photoToDelete = photos.find(p => p.id === id);
    if (photoToDelete) {
      setBin(prev => [{ id: uuidv4(), photo: photoToDelete, deletedAt: new Date().toISOString() }, ...prev]);
      setPhotos(prev => prev.filter(p => p.id !== id));
    }
  }, [photos]);

  const restorePhoto = useCallback((binId: string) => {
    const item = bin.find(i => i.id === binId);
    if (item) {
      setPhotos(prev => [item.photo, ...prev]);
      setBin(prev => prev.filter(i => i.id !== binId));
    }
  }, [bin]);

  const permanentDelete = useCallback((binId: string) => {
    setBin(prev => prev.filter(i => i.id !== binId));
  }, []);

  const addAlbum = useCallback((name: string, description: string = '', isPrivate: boolean = false, password?: string) => {
    const newAlbum: Album = {
      id: uuidv4(),
      name,
      description,
      isPrivate,
      password,
      createdAt: new Date().toISOString(),
    };
    setAlbums(prev => [...prev, newAlbum]);
    return newAlbum;
  }, []);

  const deleteAlbum = useCallback((albumId: string) => {
    if (['all', 'family', 'travel', 'nature', 'work', 'events'].includes(albumId)) return; // Prevent deleting defaults
    setAlbums(prev => prev.filter(a => a.id !== albumId));
    // Reassign photos to 'all' or original album? 
    // Usually photos stay but album reference might become invalid.
    setPhotos(prev => prev.map(p => p.albumId === albumId ? { ...p, albumId: 'all' } : p));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p));
  }, []);

  const seedDemoData = useCallback(() => {
    const demoPhotos: Photo[] = [
      {
        id: uuidv4(),
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200',
        title: 'Yosemite Valley',
        description: 'Breathtaking view of the valley during our mountain hike.',
        date: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
        albumId: 'nature',
        tags: ['Nature', 'Mountains', 'Travel'],
        isFavorite: true,
        type: 'image/jpeg',
        size: 1024 * 1024 * 1.5
      },
      {
        id: uuidv4(),
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200',
        title: 'Road Trip 2024',
        description: 'Driving through the national park. The colors were incredible.',
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        albumId: 'travel',
        tags: ['Travel', 'Roadtrip', 'Fun'],
        isFavorite: false,
        type: 'image/jpeg',
        size: 1024 * 1024 * 2.1
      },
      {
        id: uuidv4(),
        url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1200',
        title: 'Sunday Dinner',
        description: 'Gathered everyone for a spontaneous feast.',
        date: new Date().toISOString(),
        albumId: 'family',
        tags: ['Family', 'Food', 'Fun'],
        isFavorite: true,
        type: 'image/jpeg',
        size: 1024 * 1024 * 0.9
      },
      {
        id: uuidv4(),
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
        title: 'New Office Setup',
        description: 'Finally finished the renovation. Minimal and clean.',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        albumId: 'work',
        tags: ['Work', 'Design', 'Minimal'],
        isFavorite: false,
        type: 'image/jpeg',
        size: 1024 * 1024 * 1.2
      }
    ];
    setPhotos(prev => [...demoPhotos, ...prev]);
  }, []);

  return {
    photos,
    albums,
    bin,
    isLoaded,
    addPhoto,
    updatePhoto,
    deletePhoto,
    restorePhoto,
    permanentDelete,
    addAlbum,
    deleteAlbum,
    toggleFavorite,
    seedDemoData
  };
}
