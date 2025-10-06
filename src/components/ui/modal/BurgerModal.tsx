'use client';

import React, { useState } from 'react'
import Burger from '@/components/ui/button/Burger'
import Modal from './Modal'
import Nav from "@/components/navigation/Nav"


export default function BurgerModal() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((v) => !v);
  const close = () => setIsOpen(false);

  return (
    <>
      <Burger isOpen={isOpen} onToggle={toggle} />

      <Modal open={isOpen} onClose={close} showCloseButton={false}>
        <Nav onLinkClick={close} />
      </Modal>
    </>
  );
}
