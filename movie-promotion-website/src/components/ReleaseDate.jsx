import React from "react";

const ReleaseDate = ({ movie }) => {
  return (
    <section
      id="release"
      className="py-20 text-center bg-red-600 text-white"
    >
      <h2 className="text-4xl font-bold">
        Release Date
      </h2>

      <p className="text-3xl mt-5">
        {movie.releaseDate}
      </p>
    </section>
  );
};

export default ReleaseDate;