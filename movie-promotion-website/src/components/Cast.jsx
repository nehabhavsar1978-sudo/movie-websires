function Cast({ movie }) {
  return (
    <section>
      <h2>Cast</h2>

      <div className="grid grid-cols-3 gap-4">
        {movie?.cast?.map((actor, index) => (
          <div key={index}>
            <img
              src={actor.image}
              alt={actor.name}
              className="w-full"
            />

            <h3>{actor.name}</h3>
            <p>{actor.character}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cast;