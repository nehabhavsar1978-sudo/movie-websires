    
import React from "react";

const Synopsis = ({ movie }) => {
  return (
    <section id="story" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6">
          Story
        </h2>

        <p className="text-lg text-gray-700">
          {movie.synopsis}
        </p>
      </div>
    </section>
  );
};

export default Synopsis;
