import type { ComponentType } from 'react'

export interface SectionConfig {
  id: string;
  name: string;
  loader: () => Promise<{ default: ComponentType<Record<string, never>> }>;
}

export const sections: SectionConfig[] = [
  {
    id: 'accordion',
    name: 'AccordionExample',
    loader: () => import('@/sections/AccordionExample'),
  },
  {
    id: 'button',
    name: 'ButtonExample',
    loader: () => import('@/sections/ButtonExample'),
  },
  // {
  //   id: 'input',
  //   name: 'InputExample',
  //   loader: () => import('@/sections/InputExample'),
  // },
  // {
  //   id: 'accordion',
  //   name: 'AccordionExample',
  //   loader: () => import('@/sections/AccordionExample'),
  // },
];
