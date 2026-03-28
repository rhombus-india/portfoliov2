import { CheckCircle2 } from 'lucide-react';

export interface TimelineItem {
  company: string;
  role: string;
  date: string;
  project: string;
  description?: string;
  bullets?: string[];
  skills: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="flex flex-col space-y-8">
      {items.map((item, idx) => (
        <div 
          key={idx} 
          className="p-8 md:p-12 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm shadow-indigo-500/5 transition-all duration-500 relative group overflow-hidden animate-slide-in-right opacity-0 hover:shadow-xl dark:hover:shadow-indigo-500/10"
          style={{ animationDelay: `${idx * 200}ms` }}
        >
          
          <div className="absolute top-8 right-8 text-xs font-black tracking-widest text-fuchsia-500 uppercase text-right opacity-80 group-hover:opacity-100 transition-opacity">
            {item.date}
          </div>

          <h2 className="text-3xl font-bold mb-1 pr-32">{item.company}</h2>
          <p className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-10">{item.role}</p>
          
          <div className="flex flex-col items-start w-full">
            <h3 className="text-lg font-bold mb-4">{item.project}</h3>
            
            {item.description && (
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                {item.description}
              </p>
            )}

            {item.bullets && item.bullets.length > 0 && (
              <ul className="space-y-4 mb-8">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle2 size={16} className="text-indigo-500 mt-1 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {item.skills.map(tech => (
                <span key={tech} className="px-4 py-1.5 text-[10px] font-bold rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:-translate-y-1 hover:shadow-md hover:bg-indigo-50 dark:hover:bg-indigo-500/20 transition-all duration-300 cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
