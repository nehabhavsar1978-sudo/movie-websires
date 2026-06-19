import React, { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MoviesCard from "./components/MoviesCard";
import moviesData from "./data/moviesData";

// Rest of your unused layout component imports can remain here if needed:
// import Header from "./components/Header"; ...

function App() {
  const [theme, setTheme] = useState("dark");
  const [movies, setMovies] = useState(moviesData);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [showSeries, setShowSeries] = useState(false);

  // Memoized filter logic
  const filtered = useMemo(() => {
    return movies.filter((m) => {
      if (showSeries && m.type !== "series") return false;
      if (language !== "all" && m.language !== language) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        (m.title && m.title.toLowerCase().includes(q)) ||
        (m.story && m.story.toLowerCase().includes(q)) ||
        (m.category && m.category.toLowerCase().includes(q))
      );
    });
  }, [movies, query, language, showSeries]);

  // Form Submission handler
  function addMovie(event) {
    event.preventDefault();
    const f = event.target;
    const newMovie = {
      id: Date.now(),
      title: f.title.value || "Untitled",
      year: f.year.value || "2026",
      language: f.language.value || "English",
      type: f.type.value || "movie",
      poster: f.poster.value || "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
      story: f.story.value || "",
      category: f.category.value || "Other",
    };
    setMovies((s) => [newMovie, ...s]);
    f.reset();
  }

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      theme === "dark" ? "bg-slate-900 text-white" : "bg-gray-50 text-slate-900"
    }`}>
      
      {/* Integrated Dedicated Navbar */}
      <Navbar 
        theme={theme} 
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} 
      />

      {/* Main Content Layout Container */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        
        {/* Search Layout Elements */}
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          language={language}
          onLanguageChange={setLanguage}
          showSeries={showSeries}
          onShowSeriesChange={setShowSeries}
        />

        {/* Form Management Elements */}
        <section className={`p-6 rounded-xl border ${
          theme === "dark" ? "bg-slate-950/40 border-slate-800" : "bg-white border-gray-200"
        } shadow-sm`}>
          <h2 className="text-xl font-semibold mb-4">Add Movie / Series</h2>
          <form onSubmit={addMovie} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input name="title" placeholder="Title" className={`p-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`} />
            <input name="year" placeholder="Year" className={`p-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`} />
            <select name="language" className={`p-2.5 border rounded-lg text-sm outline-none ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`}>
              <option>English</option>
              <option>Hindi</option>
              <option>Gujarati</option>
            </select>
            <select name="type" className={`p-2.5 border rounded-lg text-sm outline-none ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`}>
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
            <input name="poster" placeholder="Poster URL" className={`p-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2 ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`} />
            <input name="category" placeholder="Category" className={`p-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`} />
            <input name="story" placeholder="Short story" className={`p-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 md:col-span-4 ${theme === "dark" ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-gray-300"}`} />
            <div className="md:col-span-4 flex justify-end">
              <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 transform transition-all text-sm font-medium rounded-lg text-white shadow-md shadow-blue-600/20">
                Add Movie
              </button>
            </div>
          </form>
        </section>

        {/* Cards Output Display */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Results ({filtered.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((movie) => (
              <MoviesCard key={`${movie.id}-${movie.title}`} movie={movie} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;