import styles from "./loading.module.css";

export default function ComicPageLoading() {
  return (
    <div className={styles.loading__container}>
      <div className={styles.loading__comic}></div>
      <div className={styles.loading__contents}></div>
    </div>
  );
}
