/**
 * Cloudinary Configuration and Utilities
 *
 * This module handles all Cloudinary-related operations including
 * fetching images from the cloud and transforming them for optimal display.
 */

import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary with environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Represents a photo from Cloudinary with metadata
 */
export interface CloudinaryPhoto {
  id: string;
  publicId: string;
  url: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
  location?: string;
  dateTaken?: string;
  year?: number;
  alt?: string;
  title?: string;
}

/**
 * Options for fetching photos from Cloudinary
 */
export interface FetchPhotosOptions {
  folder?: string;
  year?: number;
  maxResults?: number;
}

/**
 * Fetches photos from a specific Cloudinary folder
 *
 * @param options - Options for filtering and fetching photos
 * @returns Array of CloudinaryPhoto objects
 */
export async function getPhotosFromCloudinary(
  options: FetchPhotosOptions = {}
): Promise<CloudinaryPhoto[]> {
  const { folder = '2025', maxResults = 10 } = options;

  try {
    // Search for images in the specified folder
    const result = await cloudinary.search.expression(`folder:${folder}/*`)
      .sort_by('filename', 'desc')
      .max_results(maxResults)
      .with_field('context')
      .execute();
      
    // Transform the results into our CloudinaryPhoto format
    const photos: CloudinaryPhoto[] = result.resources.map((resource: {
      asset_id: string;
      public_id: string;
      url: string;
      secure_url: string;
      width: number;
      height: number;
      format: string;
      context?: {
        custom?: {
          location?: string;
          alt?: string;
          title?: string;
        };
      };
      created_at: string;
    }) => {
      // Extract context/metadata if available
      const context = resource.context?.custom || {};
      const dateTaken = resource.created_at;
      const year = dateTaken ? new Date(dateTaken).getFullYear() : undefined;

      return {
        id: resource.asset_id,
        publicId: resource.public_id,
        url: resource.url,
        secureUrl: resource.secure_url,
        width: resource.width,
        height: resource.height,
        format: resource.format,
        location: context.location,
        dateTaken,
        year,
        alt: context.alt,
        title: context.title,
      };
    });

    return photos;
  } catch (error) {
    console.error('Error fetching photos from Cloudinary:', error);
    return [];
  }
}

/**
 * Get all unique years from photos
 */
export function getYears(photos: CloudinaryPhoto[]): number[] {
  const years = new Set<number>();
  photos.forEach((photo) => {
    if (photo.year) {
      years.add(photo.year);
    }
  });
  return Array.from(years).sort((a, b) => b - a); // Sort descending (newest first)
}

/**
 * Get all year folders from Cloudinary root folders
 */
export async function getYearsFromCloudinary(): Promise<number[]> {
  try {
    const result = await cloudinary.api.root_folders();

    const years: number[] = result.folders
      .map((folder: { name: string }) => {
        const year = parseInt(folder.name, 10);
        return isNaN(year) ? null : year;
      })
      .filter((year: number | null): year is number => year !== null)
      .sort((a: number, b: number) => b - a); // Sort descending (newest first)

    return years;
  } catch (error) {
    console.error('Error fetching year folders from Cloudinary:', error);
    return [];
  }
}

/**
 * Generate an optimized image URL for web display
 */
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: string | number;
    format?: string;
  } = {}
): string {
  const { width, height, quality = 'auto', format = 'auto' } = options;

  const transformations: string[] = [
    `q_${quality}`,
    `f_${format}`,
  ];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);

  const transformation = transformations.join(',');
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformation}/${publicId}`;
}

export default cloudinary;
