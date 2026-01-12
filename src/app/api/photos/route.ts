/**
 * Photos API Route
 *
 * Fetches photos from Cloudinary and returns them with metadata
 */

import { NextResponse } from 'next/server';
import { getPhotosFromCloudinary, getYears } from '@/lib/cloudinary';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const photos = await getPhotosFromCloudinary({
      folder: process.env.CLOUDINARY_FOLDER || '2026',
      maxResults: 100,
    });

    const years = getYears(photos);

    return NextResponse.json({
      photos,
      years,
      total: photos.length,
    });
  } catch (error) {
    console.error('Error fetching photos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch photos' },
      { status: 500 }
    );
  }
}
