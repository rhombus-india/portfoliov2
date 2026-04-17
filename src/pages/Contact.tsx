import { GraduationCap, Send } from 'lucide-react';
import { LoadingScreen } from '../components/LoadingScreen';
import { useResume } from '../context/ResumeContext';

function formatContactLabel(value: string) {
  if (value.includes('@')) return 'Email';
  if (value.startsWith('http')) return 'Website';
  if (/^[+\d\s()-]{7,}$/.test(value)) return 'Phone';
  return 'Profile';
}

export function Contact() {
  const { data, loading, error } = useResume();

  if (loading) {
    return <LoadingScreen message="Loading contact and education details…" />;
  }

  if (error || !data) {
    return (
      <section className="px-8 max-w-7xl mx-auto py-32 text-center text-red-600 dark:text-red-400">
        <p className="text-xl font-semibold">Unable to load contact details.</p>
      </section>
    );
  }

  const contactItems = data.contacts[0]?.Items ?? [];
  const education = data.education;
  const languages = data.languages;

  return (
    <section className="px-8 max-w-7xl mx-auto py-16">
      <div className="mb-20 animate-fade-in-up opacity-0 [animation-delay:100ms]">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Crafting connections in the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">
            Digital Ether.
          </span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          An exploration of knowledge and collaboration. Here lies my academic foundation, contact links, and language fluency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col space-y-8 animate-slide-in-left opacity-0 [animation-delay:200ms]">
          <div className="p-10 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-sm shadow-indigo-500/5 hover:shadow-xl dark:shadow-none hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl text-indigo-500">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-2xl font-bold">Academic Root</h2>
            </div>

            {education.map((school) => (
              <div key={school.id} className="mb-8">
                <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-400 mb-1">{school.Institue}</h3>
                <p className="font-semibold text-slate-700 dark:text-slate-300">{school.Title}</p>
                <p className="text-sm text-slate-500 mt-1">{school.Timeline} • {school.Description}</p>
              </div>
            ))}

            <div className="flex flex-wrap gap-2">
              {languages.map((language) => (
                <span key={language.id} className="px-3 py-1 text-[10px] font-black tracking-widest uppercase rounded-full bg-slate-100 dark:bg-[#0c1017] text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                  {language.Name} • {language.Proficiency}
                </span>
              ))}
            </div>
          </div>

          <div className="px-4">
            <h3 className="text-lg font-bold mb-3">Philosophy</h3>
            <p className="text-slate-500 dark:text-slate-400 italic text-sm md:text-base border-l-2 border-slate-200 dark:border-slate-800 pl-4">
              "The pursuit of knowledge is a continuous loop of creation and refinement. I aim to bridge the gap between technical complexity and human intuition."
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-slate-200 dark:border-slate-800 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
              alt="University Campus"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>

        <div className="p-10 rounded-3xl bg-white dark:bg-[#151824] border border-slate-100 dark:border-slate-800 shadow-xl dark:shadow-none transition-all duration-300 flex flex-col relative overflow-hidden group animate-slide-in-right opacity-0 [animation-delay:300ms]">
          <div className="absolute top-0 right-0 p-32 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-fuchsia-500/20 transition-colors duration-700"></div>

          <h2 className="text-3xl font-bold mb-4 z-10">Initiate Dialogue</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-10 text-sm z-10">
            Whether it's a project inquiry or a technical discussion, the terminal is open.
          </p>

          <div className="space-y-4 z-10">
            {contactItems.map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-[#0c1017]">
                <p className="text-[10px] uppercase tracking-widest text-indigo-500 font-bold mb-2">{formatContactLabel(item)}</p>
                <p className="text-sm text-slate-700 dark:text-slate-200 break-words">
                  {item.startsWith('http') ? (
                    <a href={item} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                      {item}
                    </a>
                  ) : (
                    item
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <button type="button" className="group flex items-center space-x-2 px-8 py-3 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]">
              <span>Send Signal</span>
              <Send size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
