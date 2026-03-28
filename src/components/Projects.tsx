import { Link, Share2, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

export function Projects() {
  const projects = [
    {
      title: 'Aether Capital',
      category: 'FINTECH • 2023',
      description: 'Designing a high-frequency trading interface that visualizes complex market movements with zero latency. Focused on clarity and speed.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Nexus Studio',
      category: 'CREATIVE AGENCY • 2024',
      description: 'A fully custom portfolio engine built for a global creative team. Implemented complex canvas-based animations and custom transitions.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    }
  ];

  return (
    <section id="art" className="px-8 max-w-7xl mx-auto py-24 border-t border-slate-200 dark:border-slate-800/50">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Curated Projects</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            A selection of recent works where I've pushed the boundaries of what's possible in the browser.
          </p>
        </div>
        <a href="#work" className="flex items-center space-x-2 text-indigo-500 hover:text-indigo-600 font-semibold transition-colors group">
          <span>Explore Archive</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="flex flex-col space-y-24">
        {projects.map((project, idx) => (
          <div key={idx} className={clsx("flex flex-col md:flex-row gap-8 items-center group", idx % 2 !== 0 && "md:flex-row-reverse")}>
            
            {/* Project Image */}
            <div className="w-full md:w-3/5 rounded-3xl overflow-hidden relative shadow-lg dark:shadow-2xl border border-slate-100 dark:border-slate-800">
               <div className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-900/20 group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none mix-blend-multiply"></div>
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-auto aspect-video object-cover group-hover:scale-105 transition-transform duration-700" 
               />
            </div>

            {/* Project Details */}
            <div className="w-full md:w-2/5 md:px-8 flex flex-col justify-center">
               <p className="text-xs font-black tracking-widest text-fuchsia-500 uppercase mb-4">
                 {project.category}
               </p>
               <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
               <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                 {project.description}
               </p>
               
               <div className="flex items-center space-x-4">
                 <button className="p-3 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-full transition-all border border-slate-200 dark:border-slate-700">
                   <Link size={18} />
                 </button>
                 <button className="p-3 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-full transition-all border border-slate-200 dark:border-slate-700">
                   <Share2 size={18} />
                 </button>
               </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
