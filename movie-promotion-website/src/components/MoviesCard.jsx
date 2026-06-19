function MoviesCard({ movie }) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-bold text-white">{movie.title}</h2>

        <p className="text-red-500 mt-2">Release Year: {movie.year}</p>

        <p className="text-gray-300 mt-4 text-sm leading-6">{movie.story}</p>

        <p className="text-sm mt-2 text-gray-400">Language: {movie.language}</p>

        <button className="mt-4 bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700">
          Read More
        </button>
      </div>
    </div>
  );
}

export default MoviesCard;