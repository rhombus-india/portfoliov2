export function CTA() {
  return (
    <section className="px-8 max-w-7xl mx-auto py-32 flex justify-center border-t border-slate-200 dark:border-slate-800/50 mt-16">
      <div className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 p-12 md:p-20 text-center shadow-lg dark:shadow-2xl relative overflow-hidden group">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl rounded-t-full pointer-events-none"></div>
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-fuchsia-500/50 to-transparent"></div>

        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Ready to build something <br />
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-fuchsia-500">
            exceptional?
          </span>
        </h2>
        
        <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
          Currently accepting select projects for Q4 2024. Let's discuss how we can elevate your digital presence.
        </p>
        
        <button className="px-10 py-4 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]">
          Get in touch
        </button>
      </div>
    </section>
  );
}
