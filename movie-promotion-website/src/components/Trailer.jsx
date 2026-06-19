import React from "react";

const Trailer = ({ movie }) => {
  return (
    <section
      id="trailer"
      className="py-20 bg-gray-900 text-center text-white"
    >
      <h2 className="text-4xl font-bold mb-8">
        Official Trailer
      </h2>

      <button className="bg-red-600 px-8 py-4 rounded-lg text-xl hover:bg-red-700">
        {movie.trailerButtonText}
      </button>
    </section>
  );
};

export default Trailer;