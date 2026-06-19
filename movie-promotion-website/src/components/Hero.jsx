import React from "react";

const Hero = ({ movie }) => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${movie.poster})`
      }}
    >
      <div className="bg-black/70 w-full h-full flex items-center">
        <div className="container mx-auto px-6 text-white">
          <h1 className="text-6xl font-bold">
            {movie.title}
          </h1>

          <p className="text-2xl mt-4">
            {movie.tagline}
          </p>

          <button className="mt-8 bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700">
            Book Tickets
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;