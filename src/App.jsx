import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BackgroundFX from './components/BackgroundFX';

const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Education = lazy(() => import('./components/Education'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const SectionFallback = () => (
  <div className="section-padding section-container">
    <div className="animate-pulse space-y-4 max-w-2xl">
      <div className="h-4 w-24 rounded bg-white/5" />
      <div className="h-10 w-3/4 rounded bg-white/5" />
      <div className="h-4 w-1/2 rounded bg-white/5" />
    </div>
  </div>
);

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dark-bg text-white">
      <BackgroundFX />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<SectionFallback />}>
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
