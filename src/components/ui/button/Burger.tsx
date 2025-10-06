import React from 'react'
import Button from '@/components/ui/button/Button'
import Icon from '@/components/ui/Icon'


interface BurgerProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Burger({ isOpen, onToggle }: BurgerProps) {
  return (
    <Button
      onClick={onToggle}
      aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
      aria-expanded={isOpen}
      variant="burger"
      size="sm"
      icon={
        <Icon
          name={isOpen ? 'close' : 'burger'}
          width={24}
          height={24}
        />
      }
      aria-haspopup="dialog"
    />
  );
}
