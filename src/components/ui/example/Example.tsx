'use client';

import React, {useEffect, useState} from 'react'
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import {oneDark, prism} from 'react-syntax-highlighter/dist/esm/styles/prism'

import Accordion from "@/components/ui/accordion/Accordion"
import Button from '@/components/ui/button/Button'
import Icon from '@/components/ui/Icon'
import styles from './example.module.css'

interface ExampleProps {
  id: string;
  title: React.ReactNode;
  description: React.ReactNode;
  codePath: string; // путь к файлу с примером кода (относительно /public)
  children?: React.ReactNode;
}

export default function Example({id, title, description, codePath, children}: ExampleProps) {
  const [code, setCode] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(codePath)
      .then(res => res.text())
      .then(text => setCode(text));

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);

    const handleThemeChange = (e: MediaQueryListEvent) => {
      setIsDark(e.matches);
    };

    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
  }, [codePath]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Ошибка копирования:', err);
    }
  };

  return (
    <div className="container" id={id}>
      <h2>{title}</h2>
      <p className={styles.componentDesc}>{description}</p>

      <Accordion
        variant="example"
        item={{
          title: 'Example',
          content: (
            <div className={styles.exampleLive}>
              {children}
            </div>
          )
        }}
        defaultOpen={false}
      />

      <Accordion
        variant="code"
        item={{
          iconName: 'code',
          content: (
            <div className={styles.componentCode}>
              <Button
                className={styles.componentCodeCopyBtn}
                variant="outline"
                icon={<Icon name="copy" width={24} height={24}/>}
                size="sm"
                onClick={handleCopy}
              >
                {copied ? 'Скопировано!' : 'Скопировать'}
              </Button>

              <SyntaxHighlighter language="tsx" style={isDark ? oneDark : prism}>
                {code}
              </SyntaxHighlighter>
            </div>
          )
        }}
        defaultOpen={false}
      />
    </div>
  );
}
