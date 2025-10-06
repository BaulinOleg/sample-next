'use client';

import Hero from "@/sections/hero/Hero"
import LazyExample from "@/components/ui/example/LazyExample"
import { sections } from '@/config/sectionsMap'


export default function Home() {
  return (
    <>
      <Hero />

      {sections.map(({ id, loader }) => (
        <LazyExample key={id} loader={loader} />
      ))}
    </>
  );
}

