'use client';

import {useInView} from 'react-intersection-observer'
import {useEffect, useState, Suspense, ComponentType} from 'react'

interface LazyExampleProps {
  loader: () => Promise<{ default: ComponentType<Record<string, never>> }>;
  placeholderHeight?: number;
}

export default function LazyExample(
  {
    loader,
    placeholderHeight = 100,
  }: LazyExampleProps) {
  const {ref, inView} = useInView({
    triggerOnce: true,
    rootMargin: '400px',
  });

  const [Component, setComponent] = useState<ComponentType<Record<string, never>> | null>(null);

  useEffect(() => {
    if (inView && !Component) {
      loader().then((mod) => setComponent(() => mod.default));
    }
  }, [inView, Component, loader]);

  return (
    <section ref={ref} style={{minHeight: placeholderHeight}}>
      {Component ? (
        <Suspense fallback={<div style={{height: placeholderHeight}}>Загрузка…</div>}>
          <Component/>
        </Suspense>
      ) : (
        <div
          style={{
            height: placeholderHeight,
            background: 'var(--color-gray)',
            borderRadius: 'var(--border-radius-md)',
          }}
        />
      )}
    </section>
  );
}
