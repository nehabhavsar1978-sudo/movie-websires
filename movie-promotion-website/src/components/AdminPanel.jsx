import { useState } from 'react';

function AdminPanel({ movies, setMovies }) {
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    synopsis: '',
    poster: '',
    releaseDate: '',
    trailerButton: 'Watch Trailer',
    trailer: '',
    bookingUrl: '',
    director: '',
    producer: '',
    music: '',
  });

  const [castMembers, setCastMembers] = useState([]);
  const [castInput, setCastInput] = useState({ name: '', character: '', image: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCastInput = (e) => {
    const { name, value } = e.target;
    setCastInput({ ...castInput, [name]: value });
  };

  const addCastMember = () => {
    if (castInput.name && castInput.character && castInput.image) {
      setCastMembers([...castMembers, castInput]);
      setCastInput({ name: '', character: '', image: '' });
    }
  };

  const removeCastMember = (index) => {
    setCastMembers(castMembers.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.synopsis || !formData.poster) {
      alert('Please fill in all required fields');
      return;
    }

    const movieObject = {
      id: editingId || movies.length + 1,
      title: formData.title,
      tagline: formData.tagline,
      synopsis: formData.synopsis,
      poster: formData.poster,
      releaseDate: formData.releaseDate,
      trailerButton: formData.trailerButton,
      trailer: formData.trailer,
      bookingUrl: formData.bookingUrl,
      production: {
        director: formData.director,
        producer: formData.producer,
        music: formData.music,
      },
      cast: castMembers,
    };

    if (editingId) {
      setMovies(movies.map((m) => (m.id === editingId ? movieObject : m)));
      setEditingId(null);
    } else {
      setMovies([...movies, movieObject]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      tagline: '',
      synopsis: '',
      poster: '',
      releaseDate: '',
      trailerButton: 'Watch Trailer',
      trailer: '',
      bookingUrl: '',
      director: '',
      producer: '',
      music: '',
    });
    setCastMembers([]);
    setShowForm(false);
  };

  const editMovie = (movie) => {
    setFormData({
      title: movie.title,
      tagline: movie.tagline,
      synopsis: movie.synopsis,
      poster: movie.poster,
      releaseDate: movie.releaseDate,
      trailerButton: movie.trailerButton,
      trailer: movie.trailer,
      bookingUrl: movie.bookingUrl,
      director: movie.production.director,
      producer: movie.production.producer,
      music: movie.production.music,
    });
    setCastMembers(movie.cast || []);
    setEditingId(movie.id);
    setShowForm(true);
  };

  const deleteMovie = (id) => {
    if (confirm('Are you sure you want to delete this movie?')) {
      setMovies(movies.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-red-600">Admin Panel</h1>

        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className="mb-6 bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-bold"
        >
          {showForm ? 'Cancel' : 'Add New Movie'}
        </button>

        {showForm && (
          <div className="bg-gray-800 p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingId ? 'Edit Movie' : 'Add New Movie'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold">Movie Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Tagline</label>
                  <input
                    type="text"
                    name="tagline"
                    value={formData.tagline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Synopsis *</label>
                <textarea
                  name="synopsis"
                  value={formData.synopsis}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold">Poster Image URL *</label>
                  <input
                    type="url"
                    name="poster"
                    value={formData.poster}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Release Date</label>
                  <input
                    type="text"
                    name="releaseDate"
                    value={formData.releaseDate}
                    onChange={handleInputChange}
                    placeholder="e.g., 25 December 2026"
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold">Trailer URL</label>
                  <input
                    type="url"
                    name="trailer"
                    value={formData.trailer}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Booking URL</label>
                  <input
                    type="url"
                    name="bookingUrl"
                    value={formData.bookingUrl}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                  />
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-xl font-bold mb-4">Production Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-2 font-semibold">Director</label>
                    <input
                      type="text"
                      name="director"
                      value={formData.director}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-semibold">Producer</label>
                    <input
                      type="text"
                      name="producer"
                      value={formData.producer}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-semibold">Music Composer</label>
                    <input
                      type="text"
                      name="music"
                      value={formData.music}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-xl font-bold mb-4">Cast Members</h3>
                <div className="space-y-4">
                  {castMembers.map((member, index) => (
                    <div key={index} className="bg-gray-700 p-4 rounded flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="text-gray-300">as {member.character}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCastMember(index)}
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  ))}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <input
                      type="text"
                      name="name"
                      value={castInput.name}
                      onChange={handleCastInput}
                      placeholder="Actor Name"
                      className="px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                    <input
                      type="text"
                      name="character"
                      value={castInput.character}
                      onChange={handleCastInput}
                      placeholder="Character Name"
                      className="px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                    <input
                      type="url"
                      name="image"
                      value={castInput.image}
                      onChange={handleCastInput}
                      placeholder="Actor Image URL"
                      className="px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-red-600"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addCastMember}
                    className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold"
                  >
                    Add Cast Member
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 px-6 py-3 rounded font-bold text-lg"
              >
                {editingId ? 'Update Movie' : 'Create Movie'}
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{movie.synopsis}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => editMovie(movie)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteMovie(movie.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
