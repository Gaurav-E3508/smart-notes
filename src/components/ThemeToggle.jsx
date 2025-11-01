import { Sun, Moon } from 'lucide-react';

function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={`fixed top-6 right-6 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
        isDark
          ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400 shadow-lg shadow-slate-900/50'
          : 'bg-white hover:bg-gray-50 text-gray-600 shadow-lg'
      } hover:scale-110 active:scale-95`}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

export default ThemeToggle;
