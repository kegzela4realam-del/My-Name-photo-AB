/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Photo {
  id: string;
  url: string; // Base64 or local blob URL for this demo
  title: string;
  description: string;
  date: string; // ISO string
  albumId: string;
  tags: string[];
  isFavorite: boolean;
  type: string; // image/jpeg, etc.
  size: number;
}

export interface Album {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  isPrivate: boolean;
  password?: string;
  color?: string;
}

export interface BinItem {
  id: string;
  photo: Photo;
  deletedAt: string;
}

export type ViewMode = 'grid' | 'timeline' | 'slideshow' | 'bin' | 'favorites';
