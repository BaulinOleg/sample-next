import BurgerModal from "@/components/ui/modal/BurgerModal"
import Logo from "@/components/logotype/Logo"
import styles from "@/components/header/header.module.css"


export default function Header() {
  return (
    <header className={styles.header}>
      <Logo />
      <BurgerModal />
    </header>
  );
}
