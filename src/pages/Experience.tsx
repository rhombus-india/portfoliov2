import { Rocket, Code2, Database, ShieldCheck, ArrowRight } from 'lucide-react';
import { Timeline, type TimelineItem } from '../components/Timeline';

export function Experience() {
  const experienceData: TimelineItem[] = [
    {
      company: 'Cognizant',
      role: 'Project Associate',
      date: 'MAY 2022 — ONGOING',
      project: 'Verizon Wireless Ecommerce UI/UX',
      bullets: [
        'Develop rich, reusable UI components with React JS and TypeScripts',
        'Write Unit Test Cases with Jest and React Testing Library',
        'Create Design Flows from User Stories, Convert user stories to code and deploy, Also work on performance optimization',
        'Work with various service team for micro-service to integrate service responses to UI. Exposure on Docker and Jenkins for CI/CD Pipeline',
        'Worked with Redux and Redux Saga for state management',
        'Analyze logs in Kibana for issue resolving'
      ],
      skills: ['React JS', 'TypeScript', 'Redux Saga', 'Jest', 'Kibana']
    },
    {
      company: 'Accenture',
      role: 'Application Developer Analyst',
      date: 'FEB 2020 — MAY 2022',
      project: 'myConcerto Asset Management Portal UI/UX',
      bullets: [
        'Developed rich responsive reusable UI components with React JS for Contribution Portal, converting design system to reusable components',
        'Used CSS libraries BootStrap 4 and Tailwind CSS for styling',
        'Used ES6 Scripts to build a highly responsive SPA alongside Webpack and Babel',
        'Worked with Redux for state management',
        'Extensively used chrome developer tools for tracking and debugging',
        'Used Azure DevOps CI-CD Pipeline for continuous deployment, bug tracking and resolving issues'
      ],
      skills: ['React JS', 'Tailwind', 'Bootstrap', 'Webpack', 'Azure DevOps']
    },
    {
      company: 'Accenture',
      role: 'Application Developer Associate',
      date: 'MAR 2019 — JAN 2020',
      project: 'SharePoint Content Management',
      bullets: [
        'Created and Managed Share Point Custom Apps (Lists, Document Libraries)',
        'Worked on SharePoint Timer Jobs for automation',
        'Worked on Windows console job and task scheduler to automate reporting tasks',
        'Used .Net Framework 4.7 and .Net Web API for creating RESTful APIs',
        'Worked on Custom Web Parts'
      ],
      skills: ['.NET 4.7', 'C#', 'REST API', 'SharePoint']
    }
  ];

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
        
        {/* Left Column Timeline */}
        <div className="lg:col-span-8">
          <Timeline items={experienceData} />
        </div>

        {/* Right Column Features */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="p-8 rounded-3xl bg-indigo-500 shadow-xl text-white transform hover:-translate-y-2 transition-transform duration-300">
            <Rocket size={32} className="text-indigo-200 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Optimization Champion</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-12">
              Reduced asset loading latency by 45% through aggressive caching strategies and state-management refinement.
            </p>
            
            <div className="pt-6 border-t border-indigo-400">
              <span className="text-4xl font-extrabold block mb-1">99.9%</span>
              <span className="text-[10px] font-black tracking-widest text-indigo-200 uppercase">UPTIME RELIABILITY</span>
            </div>
          </div>
        </div>

      </div>

      {/* Deep Dive Experiments */}
      <h2 className="text-2xl font-bold mb-8">Deep Dive Experiments</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Code2, title: 'Nebula Design System', desc: 'A custom-built design system for high-performance financial dashboards.', link: 'VIEW REPOSITORY' },
          { icon: Database, title: 'SyncEngine v2', desc: 'Real-time data synchronization layer for distributed asset tracking.', link: 'DOCUMENTATION' },
          { icon: ShieldCheck, title: 'AuthGuardian', desc: 'Identity management suite utilizing biometric auth protocols.', link: 'CASE STUDY' }
        ].map(exp => (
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
