import React from "react"

// Accordion type
export type AccordionVariant = 'sidebar' | 'example' | 'code';

export interface AccordionItem {
  title?: string;
  links?: {
    label: string;
    href: string;
  }[];
  content?: React.ReactNode;
  iconName?: IconName;
}

// Button type
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'burger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  as?: 'button' | 'a' | 'div';
  href?: string;
  target?: string;
}

// Icon type
export type IconName =
  | "close"
  | "copy"
  | "code"
  | "burger";