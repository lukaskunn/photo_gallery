/**
 * Photo Gallery - Home Page
 *
 * Main page that displays the photo gallery with filtering capabilities.
 * Photos are fetched from Cloudinary and displayed in a masonry grid layout.
 */

import { getGalleryData } from './actions';
import { Gallery, Title } from '@/components';
import styles from '@/styles/css/pages/homepage.module.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch gallery data from Cloudinary
  const { photos, years } = await getGalleryData();

  return (
    <main className={styles.main} id="main-content">
      <a href="#gallery-content" className="sr-only">
        Skip to gallery content
      </a>
      <Title />
      <div id="gallery-content" style={{width: '100%'}}>
        <Gallery
          photos={photos}
          years={years}
        />
      </div>
    </main>
  );
}
