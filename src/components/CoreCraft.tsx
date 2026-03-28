import { AppWindow, Sparkles, Zap, ShieldCheck } from 'lucide-react';


export function CoreCraft() {
  return (
    <section id="skills" className="px-8 max-w-7xl mx-auto py-24">
      <div className="mb-16 max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Core Craft</h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Precision-engineered solutions meets visionary design. My toolkit is built for the next generation of the web.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[200px]">
        {/* Full Stack Card */}
        <div className="md:col-span-6 md:row-span-2 p-8 md:p-12 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 flex flex-col group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
          
          <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl text-indigo-500 w-fit mb-8">
            <AppWindow size={32} />
          </div>
          
          <h3 className="text-2xl font-bold mb-4">Full Stack Architecture</h3>
          <p className="text-slate-500 dark:text-slate-400 flex-grow leading-relaxed">
            Scaling applications from zero to production using modern cloud infrastructure and reactive frameworks.
          </p>

          <div className="flex flex-wrap gap-2 mt-auto pt-8">
            {['React', 'Node.js', 'Postgres'].map(tech => (
              <span key={tech} className="px-4 py-1.5 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Visual Experience Card */}
        <div className="md:col-span-6 md:row-span-1 p-8 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 flex justify-between items-start group">
          <div>
            <h3 className="text-xl font-bold mb-3">Visual Experience</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Translating complex data into fluid, intuitive user interfaces.
            </p>
          </div>
          <div className="p-4 bg-fuchsia-50 dark:bg-fuchsia-500/10 rounded-2xl text-fuchsia-500 group-hover:rotate-12 transition-transform duration-300">
            <Sparkles size={32} />
          </div>
        </div>

        {/* Performance Card */}
        <div className="md:col-span-3 md:row-span-1 p-8 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 flex flex-col justify-between group">
          <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-blue-500 w-fit">
            <Zap size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">Performance</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs">
              Lightning fast architectures optimized for scale.
            </p>
          </div>
        </div>

        {/* Security Card */}
        <div className="md:col-span-3 md:row-span-1 p-8 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-300 flex flex-col justify-between group">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl text-emerald-500 w-fit">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">Security</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs">
              Enterprise grade secure data processing.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
