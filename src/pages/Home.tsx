import { Hero } from '../components/Hero';
import { CoreCraft } from '../components/CoreCraft';
import { Projects } from '../components/Projects';
import { CTA } from '../components/CTA';
import { LoadingScreen } from '../components/LoadingScreen';
import { useResume } from '../context/ResumeContext';

export function Home() {
  const { data, loading, error } = useResume();

  if (loading) {
    return <LoadingScreen message="Fetching your portfolio…" />;
  }

  if (error || !data) {
    return (
      <section className="px-8 max-w-7xl mx-auto py-32 text-center text-red-600 dark:text-red-400">
        <p className="text-xl font-semibold">Unable to load resume data.</p>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Please check the bearer token configuration and try again.</p>
      </section>
    );
  }

  const contactItems = data.contacts[0]?.Items ?? [];
  const website = contactItems.find((item) => item.startsWith('http')) ?? '';
  const email = contactItems.find((item) => item.includes('@')) ?? '';
  const topSkills = data.keySkills.slice(0, 8).map((skill) => skill.Name);

  return (
    <>
      <Hero
        title="React JS Developer & UI/UX Specialist"
        summary="Driven by enterprise-level product delivery, I build responsive React experiences and reusable design systems for modern web applications."
        topSkills={topSkills}
        contactEmail={email}
        website={website}
      />
      <CoreCraft skills={topSkills} />
      <Projects experiences={data.experiences} />
      <CTA />
    </>
  );
}
