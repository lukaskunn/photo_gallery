/**
 * Server actions for fetching gallery data
 */

'use server';

import {
  getPhotosFromCloudinary,
  getYearsFromCloudinary
} from '@/lib/cloudinary';
import { Photo } from '@/types/gallery';

export interface GalleryData {
  photos: Photo[];
  years: number[];
}

export interface PaginatedPhotos {
  photos: Photo[];
  hasMore: boolean;
  total: number;
}

/**
 * Fetch all gallery data from Cloudinary
 */
export async function getGalleryData(): Promise<GalleryData> {
  try {
    const photos = await getPhotosFromCloudinary({
      folder: '2026',
      maxResults: 20,
    });

    // Fetch years directly from Cloudinary
    const years = await getYearsFromCloudinary();

    return {
      photos,
      years,
    };
  } catch (error) {
    console.error('Error fetching gallery data:', error);

    return {
      photos: [],
      years: [],
    };
  }
}

/**
 * Fetch photos from a specific year folder with pagination
 */
export async function getPhotosByYear(
  year: number,
  offset: number = 0,
  limit: number = 20
): Promise<PaginatedPhotos> {
  try {
    // Note: Cloudinary search API doesn't support offset directly
    // We fetch more and slice, or implement cursor-based pagination
    const photos = await getPhotosFromCloudinary({
      folder: year.toString(),
      maxResults: offset + limit + 1, // Fetch one extra to check if there's more
    });

    const paginatedPhotos = photos.slice(offset, offset + limit);
    const hasMore = photos.length > offset + limit;

    return {
      photos: paginatedPhotos,
      hasMore,
      total: photos.length,
    };
  } catch (error) {
    console.error(`Error fetching photos for year ${year}:`, error);
    return {
      photos: [],
      hasMore: false,
      total: 0,
    };
  }
}

/**
 * Fetch all photos from all year folders
 */
export async function getAllPhotos(
  offset: number = 0,
  limit: number = 20
): Promise<PaginatedPhotos> {
  try {
    const years = await getYearsFromCloudinary();

    // Fetch photos from all years in parallel
    const allPhotosPromises = years.map(year =>
      getPhotosFromCloudinary({
        folder: year.toString(),
        maxResults: 500, // High limit to get most photos
      })
    );

    const allPhotosArrays = await Promise.all(allPhotosPromises);
    const allPhotos = allPhotosArrays.flat();

    const paginatedPhotos = allPhotos.slice(offset, offset + limit);
    const hasMore = allPhotos.length > offset + limit;

    return {
      photos: paginatedPhotos,
      hasMore,
      total: allPhotos.length,
    };
  } catch (error) {
    console.error('Error fetching all photos:', error);
    return {
      photos: [],
      hasMore: false,
      total: 0,
    };
  }
}
