'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { GalleryProps, GalleryFilters, Photo } from '@/types/gallery';
import { getPhotosByYear, getAllPhotos, PaginatedPhotos } from '@/app/actions';
import GalleryFiltersComponent from './GalleryFilters';
import GalleryItem from './GalleryItem';
import styles from '@/styles/css/components/gallery.module.css';

interface PhotoCache {
  photos: Photo[];
  hasMore: boolean;
  total: number;
}

export default function Gallery({ photos: initialPhotos, years }: GalleryProps) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  const [filters, setFilters] = useState<GalleryFilters>({
    year: null,
  });

  // Cache for storing fetched photos by filter
  const cacheRef = useRef<Map<string, PhotoCache>>(new Map());
  const currentOffsetRef = useRef<number>(0);

  // Generate cache key from filters
  const getCacheKey = (year: number | null): string => {
    return year === null ? 'all' : `year_${year}`;
  };

  useEffect(() => {
    const loadPhotos = async () => {
      const cacheKey = getCacheKey(filters.year);

      // Check cache first
      const cached = cacheRef.current.get(cacheKey);
      if (cached) {
        setPhotos(cached.photos);
        setHasMore(cached.hasMore);
        currentOffsetRef.current = cached.photos.length;
        return;
      }

      // Load from server
      setIsLoading(true);
      try {
        let result: PaginatedPhotos;

        if (filters.year !== null) {
          result = await getPhotosByYear(filters.year, 0, 20);
        } else {
          result = await getAllPhotos(0, 20);
        }

        setPhotos(result.photos);
        setHasMore(result.hasMore);
        currentOffsetRef.current = result.photos.length;

        // Store in cache
        cacheRef.current.set(cacheKey, {
          photos: result.photos,
          hasMore: result.hasMore,
          total: result.total,
        });
      } catch (error) {
        console.error('Error loading photos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPhotos();
  }, [filters.year]);

  const currentPhotoIndex = useMemo(() => {
    return -1;
  }, []);

  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;

    const cacheKey = getCacheKey(filters.year);
    setIsLoadingMore(true);

    try {
      let result: PaginatedPhotos;
      const offset = currentOffsetRef.current;

      if (filters.year !== null) {
        result = await getPhotosByYear(filters.year, offset, 20);
      } else {
        result = await getAllPhotos(offset, 20);
      }

      const newPhotos = [...photos, ...result.photos];
      setPhotos(newPhotos);
      setHasMore(result.hasMore);
      currentOffsetRef.current = newPhotos.length;

      // Update cache
      cacheRef.current.set(cacheKey, {
        photos: newPhotos,
        hasMore: result.hasMore,
        total: result.total,
      });
    } catch (error) {
      console.error('Error loading more photos:', error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [filters.year, photos, hasMore, isLoadingMore]);

  const handleFilterChange = useCallback((newFilters: GalleryFilters) => {
    setFilters(newFilters);
  }, []);

  const handlePhotoClick = useCallback((photo: Photo) => {
    // Photo modal is now handled within GalleryItem
  }, []);

  return (
    <section className={styles.gallerySection} aria-label="Photo Gallery">
      <GalleryFiltersComponent
        years={years}
        activeFilters={filters}
        onFilterChange={handleFilterChange}
      />

      {isLoading ? (
        <div className={styles.loadingState} role="status" aria-live="polite">
          <div className={styles.loadingSpinner}></div>
          <p>Loading photos...</p>
        </div>
      ) : photos.length > 0 ? (
        <div className={styles.galleryGrid} role="list" aria-label="Gallery photos">
          {photos.map((photo, index) => (
            <div key={photo.id} className={styles.gridItem} role="listitem">
              <GalleryItem
                photo={photo}
                onClick={handlePhotoClick}
                priority={index < 8}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState} role="status">
          <h3 className={styles.emptyTitle}>No photos found</h3>
        </div>
      )}

      {hasMore && !isLoading && (
        <div className={styles.loadMoreContainer}>
          <button
            className={styles.loadMoreButton}
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            aria-label="Load more photos"
          >
            {isLoadingMore ? 'Loading...' : 'LOAD MORE PHOTOS'}
          </button>
        </div>
      )}
    </section>
  );
}
