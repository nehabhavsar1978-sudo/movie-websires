import React from 'react';

export default function Navbar({ isDarkMode, onToggleTheme }) {
  return (
    <nav className={`flex items-center justify-between px-6 py-4 border-b transition-colors duration-200 ${
      isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-gray-200'
    } shadow-sm`}>
      {/* Branding */}
      <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
        Movie World
      </h1>
      
      {/* Action Button */}
      <button 
        onClick={onToggleTheme}
        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
          isDarkMode 
            ? 'border-slate-700 hover:bg-slate-800 text-slate-200' 
            : 'border-gray-300 hover:bg-gray-100 text-gray-700'
        }`}
      >
        Toggle Theme
      </button>
    </nav>
  );
}