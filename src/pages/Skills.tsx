import { Award, Cloud, Shield, Code, CheckCircle } from 'lucide-react';

export function Skills() {
  const competencies = [
    'HTML5', 'CSS3', 'React JS', 'Node JS', 'MongoDB', 'TypeScript',
    'Express', 'JavaScript', 'C#', '.Net', 'SQL', 'JIRA', 'KIBANA', 'Docker', 'AWS'
  ];

  return (
    <section className="px-8 max-w-7xl mx-auto py-16">
      <div className="mb-20 animate-fade-in-up opacity-0 [animation-delay:100ms]">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Technical <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">Arsenal</span> &<br /> Honors
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          A curated selection of technical proficiencies, engineering philosophies, and industry recognitions accumulated through years of intentional craft.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
        
        {/* Core Competencies Box */}
        <div className="md:col-span-8 p-10 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-xl dark:shadow-none flex flex-col justify-between animate-slide-in-left opacity-0 [animation-delay:200ms]">
          <div>
            <div className="flex items-center space-x-3 mb-10">
              <Code size={24} className="text-indigo-500 dark:text-slate-400" />
              <h2 className="text-2xl font-bold">Core Competencies</h2>
            </div>

            <div className="flex flex-wrap gap-3 mb-12">
              {competencies.map((skill, i) => (
                <span 
                  key={skill} 
                  className={`px-6 py-2.5 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-default ${
                    i === 2 || i === 5 ? 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20 hover:shadow-indigo-500/20' : 
                    i === 8 || i === 12 ? 'bg-slate-800 text-white dark:bg-slate-800/80 dark:text-slate-300 hover:shadow-slate-800/20' :
                    'bg-slate-50 dark:bg-[#0c1017] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100 dark:border-slate-800/50">
            <div>
              <h3 className="text-[10px] font-black tracking-widest text-fuchsia-500 uppercase mb-4">Engineering Style</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Prioritizing type-safety, modular architecture, and low-latency interactions. Advocate for clean code and modern state management.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] font-black tracking-widest text-fuchsia-500 uppercase mb-4">Current Focus</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Exploring deep CI/CD pipeline automation and frontend performance optimization for scalable microservice environments.
              </p>
            </div>
          </div>
        </div>

        {/* Tech Master Badge Box */}
        <div className="md:col-span-4 p-10 rounded-3xl bg-slate-900 dark:bg-[#151824] text-white border border-slate-800 shadow-xl dark:shadow-none relative overflow-hidden group animate-slide-in-right opacity-0 [animation-delay:200ms] hover:-translate-y-1 transition-transform duration-500">
          <div className="absolute top-0 right-0 p-32 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:bg-fuchsia-500/30 transition-colors duration-700 pointer-events-none"></div>
          
          <div className="p-4 bg-fuchsia-500/20 rounded-full w-fit mb-8 text-fuchsia-400 border border-fuchsia-500/30">
            <Award size={32} />
          </div>

          <h3 className="text-3xl font-bold mb-4">Maverick Tech Master</h3>
          <span className="inline-block px-3 py-1 bg-fuchsia-500 text-white text-[10px] font-black tracking-widest rounded-full mb-8">YEAR 2021</span>

          <p className="text-slate-400 text-sm leading-relaxed mb-16">
            Awarded for introducing and implementing significant new technologies and demonstrating exceptional technical momentum.
          </p>

          <p className="text-[10px] font-black tracking-widest text-fuchsia-400 uppercase border-t border-slate-800 pt-6">
            Issued By Cognizant / Accenture
          </p>
        </div>

      </div>

      {/* Certifications row */}
      <div className="mb-8 flex items-center space-x-3 animate-fade-in-up opacity-0 [animation-delay:300ms]">
        <CheckCircle size={20} className="text-indigo-500" />
        <h2 className="text-2xl font-bold">Professional Certifications</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { icon: Cloud, title: 'AZ-900 Azure Fundamentals', org: 'Microsoft', type: 'Professional Level' },
          { icon: Code, title: 'HackerRank React Certified', org: 'HackerRank', type: 'Specialization' },
          { icon: Shield, title: 'Javascript Basics Certified', org: 'HackerRank', type: 'Specialization' }
        ].map((cert, index) => (
          <div 
            key={cert.title} 
            className="p-6 rounded-2xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col group hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-indigo-500/10 transition-all duration-300 animate-fade-in-up opacity-0"
            style={{ animationDelay: `${400 + index * 100}ms` }}
          >
            <div className="flex justify-between items-start mb-6">
              <cert.icon size={24} className="text-indigo-500 dark:text-indigo-400" />
              <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase flex items-center space-x-1">
                <span>VERIFIED</span>
              </span>
            </div>
            <h3 className="font-bold mb-2">{cert.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
              <span>{cert.org}</span>
              <span className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
              <span>{cert.type}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Continuous Evolution image banner */}
      <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex items-end animate-fade-in-up opacity-0 [animation-delay:700ms] group">
        <div className="absolute inset-0 bg-slate-900 border border-slate-800 flex items-center justify-center">
             <div className="text-6xl md:text-9xl font-black text-slate-800/80 tracking-widest uppercase truncate mix-blend-overlay group-hover:scale-105 transition-transform duration-1000">
                 SKILL VISUALIZATION
             </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        <div className="relative z-10 p-10 md:p-12 w-full max-w-2xl text-white">
          <h2 className="text-3xl md:text-4xl font-bold italic mb-4">Continuous Evolution</h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Technology never stands still, and neither do we. Every line of code is a step toward a more intuitive digital future.
          </p>
        </div>
      </div>

    </section>
  );
}
