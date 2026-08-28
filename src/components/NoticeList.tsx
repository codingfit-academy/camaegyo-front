import type { Notice } from "@/data/notices";
import styles from "./NoticeList.module.css";

export default function NoticeList({ notices }: { notices: Notice[] }) {
  return (
    <ul className={styles.list}>
      {notices.map((n) => (
        <li key={n.id} className={styles.row}>
          <span className={styles.category}>{n.category}</span>
          <span className={styles.title}>{n.title}</span>
          <span className={styles.date}>{n.date.replaceAll("-", ".")}</span>
        </li>
      ))}
    </ul>
  );
}
