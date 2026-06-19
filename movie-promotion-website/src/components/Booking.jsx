function Booking() {
  return (
    <section className="py-20 bg-gradient-to-r from-red-900 to-black text-center">
      <h2 className="text-4xl font-bold mb-4">
        Book Your Seats Now
      </h2>

      <p className="text-gray-300 mb-8">
        Experience the movie on the big screen.
      </p>

      <a
        href="https://in.bookmyshow.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-red-600 px-10 py-4 rounded-lg text-lg hover:bg-red-700"
      >
        🎬 Book Tickets
      </a>
    </section>
  );
}

export default Booking;