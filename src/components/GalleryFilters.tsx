/**
 * GalleryFilters Component
 *
 * Provides filtering options for the photo gallery including
 * collection and year filters. Implements link-based navigation.
 */

'use client';

import { useCallback } from 'react';
import { GalleryFiltersProps, GalleryFilters } from '@/types/gallery';
import styles from '@/styles/css/components/gallery-filters.module.css';

export default function GalleryFiltersComponent({
  years,
  activeFilters,
  onFilterChange,
}: GalleryFiltersProps) {
  const handleYearClick = useCallback(
    (year: number | null) => {
      const newFilters: GalleryFilters = {
        ...activeFilters,
        year,
      };
      onFilterChange(newFilters);
    },
    [activeFilters, onFilterChange]
  );

  return (
    <div className={styles.filtersContainer} role="navigation" aria-label="Gallery filters">
      <div className={styles.filtersWrapper}>

        {/* Years Section */}
        <div className={styles.filterSection}>
          <span className={styles.filterLabel}>Year:</span>
          <div className={styles.filterLinks}>
            <button
              className={`${styles.filterLink} ${activeFilters.year === null ? styles.active : ''}`}
              onClick={() => handleYearClick(null)}
              aria-current={activeFilters.year === null ? 'true' : undefined}
            >
              ALL PHOTOS
            </button>
            {years.map((year) => (
              <button
                key={year}
                className={`${styles.filterLink} ${activeFilters.year === year ? styles.active : ''}`}
                onClick={() => handleYearClick(year)}
                aria-current={activeFilters.year === year ? 'true' : undefined}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
