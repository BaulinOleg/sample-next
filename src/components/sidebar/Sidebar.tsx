import Nav from "@/components/navigation/Nav"
import styles from "@/components/sidebar/sidebar.module.css"


export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <Nav />
    </aside>
  );
}
