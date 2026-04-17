import { Code2, Send, ExternalLink } from 'lucide-react';

interface HeroProps {
  title: string;
  summary: string;
  topSkills: string[];
  contactEmail: string;
  website?: string;
}

export function Hero({ title, summary, topSkills, contactEmail, website }: HeroProps) {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 max-w-7xl mx-auto pb-16">
      <div className="md:w-1/2 flex flex-col space-y-8 z-10 w-full animate-fade-in-up">
        <div className="flex items-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm px-4 py-2 rounded-full w-fit max-w-full animate-fade-in-up [animation-delay:100ms] opacity-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300">
            Available for new opportunities
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight md:leading-tight animate-fade-in-up [animation-delay:200ms] opacity-0 text-slate-800 dark:text-slate-100">
          Hi, I'm <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-fuchsia-500">
            Writabrata Roy.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed mix-blend-normal animate-fade-in-up [animation-delay:300ms] opacity-0">
          {summary}
        </p>

        <div className="flex flex-wrap gap-2 animate-fade-in-up [animation-delay:350ms] opacity-0">
          {topSkills.map((skill) => (
            <span key={skill} className="px-4 py-2 text-xs font-semibold rounded-full bg-slate-100 dark:bg-[#0c1017] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
              {skill}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-up [animation-delay:400ms] opacity-0">
          <a href={`mailto:${contactEmail}`} className="px-8 py-3.5 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-semibold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] flex items-center space-x-2 w-full sm:w-auto justify-center group">
            <span>Get in touch</span>
            <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          {website ? (
            <a href={website} target="_blank" rel="noreferrer" className="px-8 py-3.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95 text-slate-900 dark:text-white font-medium rounded-full transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center group">
              <span>View Work</span>
              <ExternalLink size={16} className="group-hover:rotate-45 transition-transform" />
            </a>
          ) : (
            <button className="px-8 py-3.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95 text-slate-900 dark:text-white font-medium rounded-full transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center group">
              <span>View Work</span>
              <ExternalLink size={16} className="group-hover:rotate-45 transition-transform" />
            </button>
          )}
        </div>
      </div>

      <div className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center w-full animate-fade-in-up [animation-delay:500ms] opacity-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/20 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-slow-spin mix-blend-multiply dark:mix-blend-lighten filter blur-2xl"></div>

        <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] overflow-hidden rounded-[30%_70%_50%_50%/50%_30%_70%_50%] border border-slate-200/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-900/80 shadow-2xl z-10">
          <img
            src="/profile.jpg"
            alt="Writabrata Roy"
            className="w-full h-full object-cover object-top grayscale-0 opacity-100 hover:scale-[1.03] transition-transform duration-700"
          />
        </div>

        <div className="absolute bottom-4 -left-4 md:left-4 bg-white dark:bg-[#151824] p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center space-x-4 animate-float z-20">
          <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-500">
            <Code2 size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Expertise</p>
            <p className="text-sm font-semibold dark:text-white">{title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
