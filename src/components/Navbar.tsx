import { Moon, Sun, Home, Briefcase, Zap, Mail } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import clsx from 'clsx';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const links = [
    { name: 'HOME', path: '/', Icon: Home },
    { name: 'EXPERIENCE', path: '/experience', Icon: Briefcase },
    { name: 'SKILLS', path: '/skills', Icon: Zap },
    { name: 'CONTACT', path: '/contact', Icon: Mail }
  ];

  return (
    <nav className="flex items-center justify-between py-6 px-8 max-w-7xl mx-auto w-full absolute top-0 left-1/2 -translate-x-1/2 z-50">
      <Link to="/" className="text-xl font-bold tracking-tight">
        Digital Sanctuary
      </Link>
      
      <div className="hidden md:flex items-center space-x-10 text-xs font-semibold tracking-widest text-slate-500 dark:text-slate-400">
        {links.map(({ name, path, Icon }) => {
          return (
            <NavLink 
              key={name} 
              to={path} 
              className={({ isActive }) => clsx(
                "hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-300 uppercase hover:scale-110 active:scale-95 flex items-center space-x-2 group",
                isActive ? "text-indigo-500 dark:text-indigo-400 border-b-2 border-indigo-500 pb-1" : "pb-1 border-b-2 border-transparent"
              )}
            >
              <Icon size={14} className="group-hover:-translate-y-0.5 transition-transform" />
              <span>{name}</span>
            </NavLink>
          );
        })}
        
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}
