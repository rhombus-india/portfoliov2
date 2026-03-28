import { Code2, Share2, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-8 max-w-7xl mx-auto py-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <h4 className="text-fuchsia-500 font-bold tracking-tight mb-2">Binary Atelier</h4>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © 2024 Binary Atelier. Crafted with intention.
        </p>
      </div>

      <div className="flex items-center space-x-6 text-slate-400">
        <a href="https://github.com/rhombuscoder" target="_blank" rel="noopener noreferrer" aria-label="Github code" className="hover:text-indigo-500 hover:-translate-y-1 hover:scale-110 active:scale-90 transition-all duration-300"><Code2 size={20} /></a>
        <a href="https://linkedin.com/in/writabrata-roy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fuchsia-500 hover:-translate-y-1 hover:scale-110 active:scale-90 transition-all duration-300"><Share2 size={20} /></a>
        <a href="mailto:writabrataroy95@outlook.com" aria-label="Email" className="hover:text-blue-500 hover:-translate-y-1 hover:scale-110 active:scale-90 transition-all duration-300"><Mail size={20} /></a>
      </div>
    </footer>
  );
}
