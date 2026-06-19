import React from "react";

const Header = () => {
  return (
    <header className="bg-black text-white py-5">
      <div className="container mx-auto flex justify-between px-6">
        <h1 className="text-2xl font-bold">
          Movie Promotion
        </h1>

        <nav className="space-x-5">
          <a href="#story">Story</a>
          <a href="#cast">Cast</a>
          <a href="#release">Release</a>
          <a href="#trailer">Trailer</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;