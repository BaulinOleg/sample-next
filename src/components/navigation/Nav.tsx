import {accordionData} from "@/data/accordionData"
import Accordion from "@/components/ui/accordion/Accordion"
import styles from "./nav.module.css"


interface NavProps {
  onLinkClick?: () => void;
}

export default function Nav({ onLinkClick }: NavProps) {
  return (
    <nav className={styles.nav}>
      <ul className={styles.navList} role="list">
        {accordionData.map((item, index) => (
          <li className={styles.navItem} key={index}>
            <Accordion
              item={{ ...item, iconName: 'close' }}
              defaultOpen={index === 0}
              onLinkClick={onLinkClick}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}