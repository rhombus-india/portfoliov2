interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Fetching portfolio data...' }: LoadingScreenProps) {
  return (
    <section className="min-h-[calc(100vh-6rem)] flex items-center justify-center px-6 py-20 bg-slate-50 dark:bg-slate-950">
      <div className="relative max-w-xl w-full text-center overflow-hidden rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-10 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl">
        <div className="mx-auto mb-8 h-28 w-28 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-[0_0_60px_rgba(99,102,241,0.28)] flex items-center justify-center text-white text-4xl animate-pulse">
          ✨
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-indigo-500 mb-4">Loading resume data</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">{message}</h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Pulling experience, key skills, certifications, and contact details from the API. Hang tight while the portfolio loads.
        </p>

        <div className="mt-10 flex items-end justify-center gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <span
              key={index}
              className="block h-12 w-3 rounded-full bg-indigo-500/25 dark:bg-fuchsia-500/25 animate-bounce"
              style={{ animationDelay: `${index * 120}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
