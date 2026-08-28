import styles from "./BibleVerse.module.css";

export default function BibleVerse({ text, reference }: { text: string; reference: string }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.mark} aria-hidden="true">“</span>
      <p className={styles.text}>{text}</p>
      <p className={styles.reference}>{reference}</p>
    </div>
  );
}
