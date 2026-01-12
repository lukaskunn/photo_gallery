/**
 * PhotoModal Component
 *
 * Displays a larger view of a photo with additional details in a modal dialog.
 * Implements accessibility features including focus trapping and keyboard navigation.
 */

'use client';

import { useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { PhotoModalProps } from '@/types/gallery';
import styles from '@/styles/css/components/photo-modal.module.css';

export default function PhotoModal({
  photo,
  isOpen,
  onClose,
  onPrevious,
  onNext,
  hasPrevious = false,
  hasNext = false,
}: PhotoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      switch (event.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          if (hasPrevious && onPrevious) {
            event.preventDefault();
            onPrevious();
          }
          break;
        case 'ArrowRight':
          if (hasNext && onNext) {
            event.preventDefault();
            onNext();
          }
          break;
      }
    },
    [onClose, onPrevious, onNext, hasPrevious, hasNext]
  );

  /**
   * Handle click on backdrop to close modal
   */
  const handleBackdropClick = useCallback(
    (event: React.MouseEvent) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  /**
   * Focus management and body scroll lock
   */
  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element to restore later
      const previouslyFocused = document.activeElement as HTMLElement;

      // Focus the close button when modal opens
      closeButtonRef.current?.focus();

      // Lock body scroll
      document.body.style.overflow = 'hidden';

      // Add keyboard listener
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        // Restore body scroll
        document.body.style.overflow = '';

        // Remove keyboard listener
        document.removeEventListener('keydown', handleKeyDown);

        // Restore focus to the previously focused element
        previouslyFocused?.focus();
      };
    }
  }, [isOpen, handleKeyDown]);

  if (!photo) return null;

  return (
    <div
      className={styles.modalOverlay}
      onClick={handleBackdropClick}
      style={{display: isOpen ? 'flex' : 'none'}}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div className={styles.modalContent} ref={modalRef}>
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close modal"
          type="button"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Navigation Buttons */}
        {hasPrevious && onPrevious && (
          <button
            className={`${styles.navButton} ${styles.prevButton}`}
            onClick={onPrevious}
            aria-label="Previous photo"
            type="button"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        {hasNext && onNext && (
          <button
            className={`${styles.navButton} ${styles.nextButton}`}
            onClick={onNext}
            aria-label="Next photo"
            type="button"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        {/* Image Container */}
        <div className={styles.imageContainer}>
          <Image
            src={photo.secureUrl || photo.url}
            alt={photo.alt || 'Full size photo'}
            width={photo.width}
            height={photo.height}
            className={styles.image}
            priority
            quality={90}
            sizes="(max-width: 768px) 100vw, 90vw"
          />
        </div>
      </div>
    </div>
  );
}
