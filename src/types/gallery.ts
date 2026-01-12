/**
 * Type definitions for the Photo Gallery
 */

/**
 * Represents a photo in the gallery
 */
export interface Photo {
  id: string;
  publicId: string;
  url: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
  location?: string;
  year?: number;
  alt?: string;
  title?: string;
}

/**
 * Filter state for the gallery
 */
export interface GalleryFilters {
  year: number | null;
}

/**
 * Props for the Gallery component
 */
export interface GalleryProps {
  photos: Photo[];
  years: number[];
}

/**
 * Props for the GalleryItem component
 */
export interface GalleryItemProps {
  photo: Photo;
  onClick: (photo: Photo) => void;
  priority?: boolean;
}

/**
 * Props for the PhotoModal component
 */
export interface PhotoModalProps {
  photo: Photo | null;
  isOpen: boolean;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
}

/**
 * Props for the GalleryFilters component
 */
export interface GalleryFiltersProps {
  years: number[];
  activeFilters: GalleryFilters;
  onFilterChange: (filters: GalleryFilters) => void;
}
