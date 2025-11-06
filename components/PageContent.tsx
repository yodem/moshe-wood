'use client';

import NavBar from './NavBar';
import Hero from './Hero';
import About from './About';
import Catalog from './Catalog';
import Contact from './Contact';

export default function PageContent() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <About />
      <Catalog />
      <Contact />
    </main>
  );
}
