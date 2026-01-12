'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { GalleryItemProps } from '@/types/gallery';
import PhotoModal from './PhotoModal';
import styles from '@/styles/css/components/gallery-item.module.css';

export default function GalleryItem({ photo, onClick, priority = false }: GalleryItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsModalOpen(true);
    onClick(photo);
  }, [photo, onClick]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setIsModalOpen(true);
        onClick(photo);
      }
    },
    [photo, onClick]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      <article
        className={styles.galleryItem}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        tabIndex={0}
        role="button"
        aria-label={`View ${photo.title || photo.alt || 'photo'} in full size`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={photo.secureUrl || photo.url}
            alt={photo.alt || 'Gallery photo'}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={styles.image}
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            quality={80}
          />

          {/* Preload full-size image on hover */}
          {isHovered && (
            <link
              rel="preload"
              as="image"
              href={photo.secureUrl || photo.url}
              // @ts-ignore - Next.js Image preload
              imageSrcSet={`${photo.secureUrl || photo.url}?q=90`}
            />
          )}

          {/* Overlay with click indicator */}
          <div className={styles.overlay} aria-hidden="true">
            [ Click to View Photo ]
          </div>
        </div>
      </article>

      {/* Photo Modal - Pre-loaded but hidden */}
      <PhotoModal
        photo={photo}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPrevious={undefined}
        onNext={undefined}
        hasPrevious={false}
        hasNext={false}
      />
    </>
  );
}
