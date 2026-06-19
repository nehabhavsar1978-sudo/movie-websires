import React from 'react';

export default function SearchBar({ isDarkMode }) {
  return (
    <section className={`p-4 rounded-xl border transition-colors duration-200 ${
      isDarkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-gray-200'
    } shadow-sm`}>
      <div className="flex flex-col md:flex-row gap-4 items-center">
        
        {/* Input Field */}
        <div className="relative flex-1 w-full">
          <input 
            type="text" 
            placeholder="Search movies or series..." 
            className={`w-full pl-4 pr-4 py-2.5 rounded-lg border outline-none text-sm transition-all focus:ring-2 focus:ring-blue-500 ${
              isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-gray-50 border-gray-300 text-gray-900'
            }`}
          />
        </div>
        
        {/* Filters Panel */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <select className={`px-4 py-2.5 rounded-lg border text-sm outline-none cursor-pointer ${
            isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-gray-50 border-gray-300 text-gray-900'
          }`}>
            <option>All languages</option>
            <option>English</option>
            <option>Spanish</option>
          </select>

          <label className={`flex items-center gap-2 cursor-pointer select-none text-sm font-medium ${
            isDarkMode ? 'text-slate-300' : 'text-gray-700'
          }`}>
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            Series only
          </label>
        </div>

      </div>
    </section>
  );
}