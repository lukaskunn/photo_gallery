import styles from '@/styles/css/components/hero-section.module.css';

export default function Title() {
  return (
    <div className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.title}>
          <p> Photo <em>Gallery</em> </p>
        </h1>
        <p className={styles.description}>
          A curated collection of visual stories captured
          through my lens on my free time.
        </p>
      </div>
    </div>
  );
}
