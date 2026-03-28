import { Hero } from '../components/Hero';
import { CoreCraft } from '../components/CoreCraft';
import { Projects } from '../components/Projects';
import { CTA } from '../components/CTA';

export function Home() {
  return (
    <>
      <Hero />
      <CoreCraft />
      <Projects />
      <CTA />
    </>
  );
}
