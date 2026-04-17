import { Rocket, Code2, Database, ShieldCheck, ArrowRight } from 'lucide-react';
import { Timeline, type TimelineItem } from '../components/Timeline';
import { LoadingScreen } from '../components/LoadingScreen';
import { useResume } from '../context/ResumeContext';
import type { ExperienceItem } from '../types/resume';

function extractSkills(item: ExperienceItem) {
  const content = [item.Title, item.Description, item.LineItems.join(' ')].join(' ').toLowerCase();
  const candidates = [
    'react js', 'typescript', 'redux saga', 'redux', 'jest', 'kibana',
    'bootstrap 4', 'tailwind css', 'webpack', 'azure devops',
    'docker', 'jenkins', 'mongodb', 'sql', '.net', 'c#', 'sharepoint', 'node js', 'express'
  ];

  return candidates.filter((skill) => content.includes(skill)).map((skill) => {
    if (skill === 'react js') return 'React JS';
    if (skill === 'typescript') return 'TypeScript';
    if (skill === 'redux saga') return 'Redux Saga';
    if (skill === 'bootstrap 4') return 'Bootstrap 4';
    if (skill === 'tailwind css') return 'Tailwind CSS';
    if (skill === 'azure devops') return 'Azure DevOps';
    if (skill === 'node js') return 'Node JS';
    if (skill === '.net') return '.NET';
    return skill.charAt(0).toUpperCase() + skill.slice(1);
  });
}

export function Experience() {
  const { data, loading, error } = useResume();

  if (loading) {
    return <LoadingScreen message="Loading experience timeline…" />;
  }

  if (error || !data) {
    return (
      <section className="px-8 max-w-7xl mx-auto py-32 text-center text-red-600 dark:text-red-400">
        <p className="text-xl font-semibold">Unable to load experience data.</p>
      </section>
    );
  }

  const experienceData: TimelineItem[] = data.experiences.map((experience) => ({
    company: experience.Company,
    role: experience.Positions[0] ?? experience.Title,
    date: experience.TimeLine,
    project: experience.Title,
    description: experience.Description,
    bullets: experience.LineItems,
    skills: experience.SkillsUsed.length > 0 ? experience.SkillsUsed : extractSkills(experience),
  }));

  return (
    <section className="px-8 max-w-7xl mx-auto py-16 animate-fade-in">
      <div className="mb-20">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Crafting <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">Digital</span> Legacies.
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          A journey through enterprise ecosystems and technical precision. Bridging the gap between complex infrastructure and seamless user experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-8">
          <Timeline items={experienceData} />
        </div>

        <div className="lg:col-span-4 flex flex-col">
          <div className="p-8 rounded-3xl bg-indigo-500 shadow-xl text-white transform hover:-translate-y-2 transition-transform duration-300">
            <Rocket size={32} className="text-indigo-200 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Optimization Champion</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-12">
              Focused on performance, reusable component design, and delivery across enterprise-grade product ecosystems.
            </p>
            <div className="pt-6 border-t border-indigo-400">
              <span className="text-4xl font-extrabold block mb-1">99.9%</span>
              <span className="text-[10px] font-black tracking-widest text-indigo-200 uppercase">UPTIME RELIABILITY</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-8">Deep Dive Experiments</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Code2, title: 'Nebula Design System', desc: 'A custom-built design system for high-performance financial dashboards.', link: 'VIEW REPOSITORY' },
          { icon: Database, title: 'SyncEngine v2', desc: 'Real-time data synchronization layer for distributed asset tracking.', link: 'DOCUMENTATION' },
          { icon: ShieldCheck, title: 'AuthGuardian', desc: 'Identity management suite utilizing biometric auth protocols.', link: 'CASE STUDY' }
        ].map((exp) => (
          <div key={exp.title} className="p-8 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:shadow-none transition-all duration-300 group flex flex-col">
            <div className="p-3 bg-fuchsia-50 dark:bg-fuchsia-500/10 rounded-full text-fuchsia-500 w-fit mb-6 transition-transform group-hover:scale-110">
              <exp.icon size={20} />
            </div>
            <h3 className="font-bold mb-3">{exp.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 flex-grow">
              {exp.desc}
            </p>
            <a href="#" className="flex items-center space-x-2 text-[10px] font-bold tracking-widest text-indigo-500 uppercase hover:text-indigo-600 transition-colors">
              <span>{exp.link}</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
