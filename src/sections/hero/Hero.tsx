import styles from "@/sections/hero/hero.module.css"


export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1>
          Компонентная шпаргалка на Next.js (TypeScript)
        </h1>
        <h2>Добро пожаловать в мой личный справочник UI-компонентов.</h2>
        <p className={styles.heroText}>
          Этот проект создан с целью систематизации наиболее часто используемых элементов интерфейса
          в реальных проектах на базе Next.js, с акцентом на переиспользуемость,
          документацию и практические примеры.
        </p>
      </div>
    </section>
  );
}
