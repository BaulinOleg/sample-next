'use client';

import Link from "next/link"
import { AccordionVariant, AccordionItem } from "@/types/ui"
import Icon from "@/components/ui/Icon"
import styles from "./accordion.module.css"


interface AccordionProps {
  item: AccordionItem;
  defaultOpen?: boolean;
  variant?: AccordionVariant;
  onLinkClick?: () => void;
}

export default function Accordion({ item, defaultOpen = false, variant = 'sidebar', onLinkClick }: AccordionProps) {

  const accordionClassName = `${styles.accordion} ${
    variant === 'sidebar' ? styles.sidebar : ''
  } ${
    variant === 'example' ? styles.example : ''
  } ${
    variant === 'code' ? styles.code : ''
  }`;

  return (
    <details className={accordionClassName} open={defaultOpen}>
      <summary className={styles.accordionTitle}>
        <h3>{item.title}</h3>
        {item.iconName && (
          <Icon name={item.iconName} width={24} height={24} />
        )}
      </summary>

      <div className={styles.accordionBody}>
        {item.links && item.links.map((link) => (
          <Link
            key={link.href}
            className={styles.accordionLink}
            href={link.href}
            onClick={() => {
              if (onLinkClick) onLinkClick(); // вызываем закрытие модалки
            }}
          >
            {link.label}
          </Link>
        ))}

        {item.content && (
          variant === 'sidebar' ? (
            <div className={styles.accordionContent}>
              {item.content}
            </div>
          ) : (
            item.content
          )
        )}
      </div>
    </details>
  );
}
