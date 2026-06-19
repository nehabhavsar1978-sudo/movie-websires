const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    category: "Trending",
    language: "English",
    type: "movie",
    year: "2019",
    rating: "8.4",
    poster: "https://image.tmdb.org/t/p/w500/or06FQrDklrc1oUlllLp3hLexqP.jpg",
  },

  {
    id: 2,
    title: "Avatar",
    category: "Trending",
    language: "English",
    type: "movie",
    year: "2009",
    rating: "7.9",
    poster: "https://image.tmdb.org/t/p/w500/jRXYj3dL0DsJ3pgskP8VW6Kce1e.jpg",
  },

  {
    id: 3,
    title: "Batman",
    category: "Popular",
    language: "English",
    type: "movie",
    year: "2022",
    rating: "8.0",
    poster: "https://image.tmdb.org/t/p/w500/nGzLhxx3mWD7NmksWxwKjRjQkJ5.jpg",
  },

  {
    id: 4,
    title: "Interstellar",
    category: "Popular",
    language: "English",
    type: "movie",
    year: "2014",
    rating: "8.7",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCu244myL1bC.jpg",
  },

  {
    id: 5,
    title: "Joker",
    category: "Top Rated",
    language: "English",
    type: "movie",
    year: "2019",
    rating: "8.4",
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8M2J16FhdzmYGPV.jpg",
  },

  {
    id: 6,
    title: "Titanic",
    category: "Classic",
    language: "English",
    type: "movie",
    year: "1997",
    rating: "7.9",
    poster: "https://image.tmdb.org/t/p/w500/qsZsq8r0A2z6bvqEEUJVeutm41C.jpg",
  },
  {
    id: 7,
    title: "KGF Chapter 2",
    year: "2022",
    language: "Hindi",
    type: "movie",
    poster: "https://image.tmdb.org/t/p/w500/AETzC7M9heufYwzYW5p6D8gLvgL.jpg",
    story: "Rocky has risen from poverty to become the most powerful man in the Kolar Gold Fields. As enemies gather from all sides, he must fight to protect his empire and fulfill the promise he made to his mother."
  },

  {
    id: 8,
    title: "Pushpa: The Rise",
    year: "2021",
    language: "Hindi",
    type: "movie",
    poster: "https://image.tmdb.org/t/p/w500/Jt5VvJnKrctJXPQmdG0PAKzS6sH.jpg",
    story: "Pushpa Raj begins his journey as a daily wage worker and rises through the ranks of the red sandalwood smuggling syndicate. His ambition and fearless attitude bring him both power and dangerous enemies."
  },

  {
    id: 9,
    title: "Salaar",
    year: "2023",
    language: "Hindi",
    type: "movie",
    poster: "https://image.tmdb.org/t/p/w500/HKKhZ8LhR46H3J3BqzgW8hXnHp8.jpg",
    story: "A powerful friendship between two men is tested in a violent kingdom ruled by politics, betrayal, and war. Salaar becomes the symbol of loyalty, strength, and revenge."
  },

  // English movies (11-50)
  {
    id: 11,
    title: "The Shawshank Redemption",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmJy/ZimUmesBKMl.jpg"
  },
  {
    id: 12,
    title: "The Godfather",
    language: "English",
    type: "movie",
    year: "1972",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsU3VLzN4Z5fA.jpg"
  },
  {
    id: 13,
    title: "Pulp Fiction",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/dM2w364MScsjFjitquDE3kPrxc3.jpg"
  },
  {
    id: 14,
    title: "The Dark Knight",
    language: "English",
    type: "movie",
    year: "2008",
    poster: "https://image.tmdb.org/t/p/w500/1hqwGsViQRoMw1CxvN5w6hoIGkD.jpg"
  },
  {
    id: 15,
    title: "Forrest Gump",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://image.tmdb.org/t/p/w500/arXVcNJIYF9gK4XDaRhTBWCkSJU.jpg"
  },
  {
    id: 16,
    title: "Inception",
    language: "English",
    type: "movie",
    year: "2010",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDMPS6qySUJSstSCNad.jpg"
  },
  {
    id: 17,
    title: "Interstellar",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCu244myL1bC.jpg"
  },
  {
    id: 18,
    title: "Gladiator",
    language: "English",
    type: "movie",
    year: "2000",
    poster: "https://image.tmdb.org/t/p/w500/MR3UtKvl59s5WlcBx3v4YfCWyQq.jpg"
  },
  {
    id: 19,
    title: "Titanic",
    language: "English",
    type: "movie",
    year: "1997",
    poster: "https://image.tmdb.org/t/p/w500/qsZsq8r0A2z6bvqEEUJVeutm41C.jpg"
  },
  {
    id: 20,
    title: "The Matrix",
    language: "English",
    type: "movie",
    year: "1999",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXqfge.jpg"
  },
  {
    id: 21,
    title: "Oppenheimer",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Oppenheimer"
  },
  {
    id: 22,
    title: "Barbie",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Barbie"
  },
  {
    id: 23,
    title: "Dune: Part Two",
    language: "English",
    type: "movie",
    year: "2024",
    poster: "https://via.placeholder.com/400x600?text=Dune+Part+Two"
  },
  {
    id: 24,
    title: "Spider-Man: Across the Spider-Verse",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Spider-Man+Across+the+Spider-Verse"
  },
  {
    id: 25,
    title: "Everything Everywhere All at Once",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Everything+Everywhere+All+at+Once"
  },
  {
    id: 26,
    title: "Top Gun: Maverick",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Top+Gun+Maverick"
  },
  {
    id: 27,
    title: "The Batman",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=The+Batman"
  },
  {
    id: 28,
    title: "Avatar: The Way of Water",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Avatar+The+Way+of+Water"
  },
  {
    id: 29,
    title: "Poor Things",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Poor+Things"
  },
  {
    id: 30,
    title: "Killers of the Flower Moon",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Killers+of+the+Flower+Moon"
  },
  {
    id: 31,
    title: "Avengers: Endgame",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Avengers+Endgame"
  },
  {
    id: 32,
    title: "Mad Max: Fury Road",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Mad+Max+Fury+Road"
  },
  {
    id: 33,
    title: "John Wick",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=John+Wick"
  },
  {
    id: 34,
    title: "Blade Runner 2049",
    language: "English",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Blade+Runner+2049"
  },
  {
    id: 35,
    title: "The Martian",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=The+Martian"
  },
  {
    id: 36,
    title: "Arrival",
    language: "English",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=Arrival"
  },
  {
    id: 37,
    title: "Edge of Tomorrow",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Edge+of+Tomorrow"
  },
  {
    id: 38,
    title: "Mission: Impossible - Fallout",
    language: "English",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Mission+Impossible+Fallout"
  },
  {
    id: 39,
    title: "Star Wars: The Force Awakens",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Star+Wars+The+Force+Awakens"
  },
  {
    id: 40,
    title: "Tenet",
    language: "English",
    type: "movie",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Tenet"
  },
  {
    id: 41,
    title: "The Grand Budapest Hotel",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=The+Grand+Budapest+Hotel"
  },
  {
    id: 42,
    title: "La La Land",
    language: "English",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=La+La+Land"
  },
  {
    id: 43,
    title: "Knives Out",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Knives+Out"
  },
  {
    id: 44,
    title: "The Social Network",
    language: "English",
    type: "movie",
    year: "2010",
    poster: "https://via.placeholder.com/400x600?text=The+Social+Network"
  },
  {
    id: 45,
    title: "Whiplash",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Whiplash"
  },
  {
    id: 46,
    title: "The Wolf of Wall Street",
    language: "English",
    type: "movie",
    year: "2013",
    poster: "https://via.placeholder.com/400x600?text=The+Wolf+of+Wall+Street"
  },
  {
    id: 47,
    title: "Parasite",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Parasite"
  },
  {
    id: 48,
    title: "Joker",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Joker"
  },
  {
    id: 49,
    title: "Get Out",
    language: "English",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Get+Out"
  },
  {
    id: 50,
    title: "A Quiet Place",
    language: "English",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=A+Quiet+Place"
  },

  // Hindi movies (51-80)
  {
    id: 51,
    title: "Sholay",
    language: "Hindi",
    type: "movie",
    year: "1975",
    poster: "https://via.placeholder.com/400x600?text=Sholay"
  },
  {
    id: 52,
    title: "Dilwale Dulhania Le Jayenge",
    language: "Hindi",
    type: "movie",
    year: "1995",
    poster: "https://via.placeholder.com/400x600?text=DDLJ"
  },
  {
    id: 53,
    title: "3 Idiots",
    language: "Hindi",
    type: "movie",
    year: "2009",
    poster: "https://via.placeholder.com/400x600?text=3+Idiots"
  },
  {
    id: 54,
    title: "Lagaan",
    language: "Hindi",
    type: "movie",
    year: "2001",
    poster: "https://via.placeholder.com/400x600?text=Lagaan"
  },
  {
    id: 55,
    title: "Dangal",
    language: "Hindi",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=Dangal"
  },
  
  // English movies (11-50)
  {
    id: 11,
    title: "The Shawshank Redemption",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://via.placeholder.com/400x600?text=The+Shawshank+Redemption"
  },
  {
    id: 12,
    title: "The Godfather",
    language: "English",
    type: "movie",
    year: "1972",
    poster: "https://via.placeholder.com/400x600?text=The+Godfather"
  },
  {
    id: 13,
    title: "Pulp Fiction",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://via.placeholder.com/400x600?text=Pulp+Fiction"
  },
  {
    id: 14,
    title: "The Dark Knight",
    language: "English",
    type: "movie",
    year: "2008",
    poster: "https://via.placeholder.com/400x600?text=The+Dark+Knight"
  },
  {
    id: 15,
    title: "Forrest Gump",
    language: "English",
    type: "movie",
    year: "1994",
    poster: "https://via.placeholder.com/400x600?text=Forrest+Gump"
  },
  {
    id: 16,
    title: "Inception",
    language: "English",
    type: "movie",
    year: "2010",
    poster: "https://via.placeholder.com/400x600?text=Inception"
  },
  {
    id: 17,
    title: "Interstellar",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Interstellar"
  },
  {
    id: 18,
    title: "Gladiator",
    language: "English",
    type: "movie",
    year: "2000",
    poster: "https://via.placeholder.com/400x600?text=Gladiator"
  },
  {
    id: 19,
    title: "Titanic",
    language: "English",
    type: "movie",
    year: "1997",
    poster: "https://via.placeholder.com/400x600?text=Titanic"
  },
  {
    id: 20,
    title: "The Matrix",
    language: "English",
    type: "movie",
    year: "1999",
    poster: "https://via.placeholder.com/400x600?text=The+Matrix"
  },
  {
    id: 21,
    title: "Oppenheimer",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Oppenheimer"
  },
  {
    id: 22,
    title: "Barbie",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Barbie"
  },
  {
    id: 23,
    title: "Dune: Part Two",
    language: "English",
    type: "movie",
    year: "2024",
    poster: "https://via.placeholder.com/400x600?text=Dune+Part+Two"
  },
  {
    id: 24,
    title: "Spider-Man: Across the Spider-Verse",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Spider-Man+Across+the+Spider-Verse"
  },
  {
    id: 25,
    title: "Everything Everywhere All at Once",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Everything+Everywhere+All+at+Once"
  },
  {
    id: 26,
    title: "Top Gun: Maverick",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Top+Gun+Maverick"
  },
  {
    id: 27,
    title: "The Batman",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=The+Batman"
  },
  {
    id: 28,
    title: "Avatar: The Way of Water",
    language: "English",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Avatar+The+Way+of+Water"
  },
  {
    id: 29,
    title: "Poor Things",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Poor+Things"
  },
  {
    id: 30,
    title: "Killers of the Flower Moon",
    language: "English",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Killers+of+the+Flower+Moon"
  },
  {
    id: 31,
    title: "Avengers: Endgame",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Avengers+Endgame"
  },
  {
    id: 32,
    title: "Mad Max: Fury Road",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Mad+Max+Fury+Road"
  },
  {
    id: 33,
    title: "John Wick",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=John+Wick"
  },
  {
    id: 34,
    title: "Blade Runner 2049",
    language: "English",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Blade+Runner+2049"
  },
  {
    id: 35,
    title: "The Martian",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=The+Martian"
  },
  {
    id: 36,
    title: "Arrival",
    language: "English",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=Arrival"
  },
  {
    id: 37,
    title: "Edge of Tomorrow",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Edge+of+Tomorrow"
  },
  {
    id: 38,
    title: "Mission: Impossible - Fallout",
    language: "English",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Mission+Impossible+Fallout"
  },
  {
    id: 39,
    title: "Star Wars: The Force Awakens",
    language: "English",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Star+Wars+The+Force+Awakens"
  },
  {
    id: 40,
    title: "Tenet",
    language: "English",
    type: "movie",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Tenet"
  },
  {
    id: 41,
    title: "The Grand Budapest Hotel",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=The+Grand+Budapest+Hotel"
  },
  {
    id: 42,
    title: "La La Land",
    language: "English",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=La+La+Land"
  },
  {
    id: 43,
    title: "Knives Out",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Knives+Out"
  },
  {
    id: 44,
    title: "The Social Network",
    language: "English",
    type: "movie",
    year: "2010",
    poster: "https://via.placeholder.com/400x600?text=The+Social+Network"
  },
  {
    id: 45,
    title: "Whiplash",
    language: "English",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Whiplash"
  },
  {
    id: 46,
    title: "The Wolf of Wall Street",
    language: "English",
    type: "movie",
    year: "2013",
    poster: "https://via.placeholder.com/400x600?text=The+Wolf+of+Wall+Street"
  },
  {
    id: 47,
    title: "Parasite",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Parasite"
  },
  {
    id: 48,
    title: "Joker",
    language: "English",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Joker"
  },
  {
    id: 49,
    title: "Get Out",
    language: "English",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Get+Out"
  },
  {
    id: 50,
    title: "A Quiet Place",
    language: "English",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=A+Quiet+Place"
  },

  // Hindi movies (51-80)
  {
    id: 51,
    title: "Sholay",
    language: "Hindi",
    type: "movie",
    year: "1975",
    poster: "https://via.placeholder.com/400x600?text=Sholay"
  },
  {
    id: 52,
    title: "Dilwale Dulhania Le Jayenge",
    language: "Hindi",
    type: "movie",
    year: "1995",
    poster: "https://via.placeholder.com/400x600?text=DDLJ"
  },
  {
    id: 53,
    title: "3 Idiots",
    language: "Hindi",
    type: "movie",
    year: "2009",
    poster: "https://via.placeholder.com/400x600?text=3+Idiots"
  },
  {
    id: 54,
    title: "Lagaan",
    language: "Hindi",
    type: "movie",
    year: "2001",
    poster: "https://via.placeholder.com/400x600?text=Lagaan"
  },
  {
    id: 55,
    title: "Dangal",
    language: "Hindi",
    type: "movie",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=Dangal"
  },
  {
    id: 56,
    title: "Zindagi Na Milegi Dobara",
    language: "Hindi",
    type: "movie",
    year: "2011",
    poster: "https://via.placeholder.com/400x600?text=Zindagi+Na+Milegi+Dobara"
  },
  {
    id: 57,
    title: "Gully Boy",
    language: "Hindi",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Gully+Boy"
  },
  {
    id: 58,
    title: "Chak De! India",
    language: "Hindi",
    type: "movie",
    year: "2007",
    poster: "https://via.placeholder.com/400x600?text=Chak+De+India"
  },
  {
    id: 59,
    title: "Rang De Basanti",
    language: "Hindi",
    type: "movie",
    year: "2006",
    poster: "https://via.placeholder.com/400x600?text=Rang+De+Basanti"
  },
  {
    id: 60,
    title: "Swades",
    language: "Hindi",
    type: "movie",
    year: "2004",
    poster: "https://via.placeholder.com/400x600?text=Swades"
  },
  {
    id: 61,
    title: "Taare Zameen Par",
    language: "Hindi",
    type: "movie",
    year: "2007",
    poster: "https://via.placeholder.com/400x600?text=Taare+Zameen+Par"
  },
  {
    id: 62,
    title: "Munna Bhai M.B.B.S.",
    language: "Hindi",
    type: "movie",
    year: "2003",
    poster: "https://via.placeholder.com/400x600?text=Munna+Bhai+MBBS"
  },
  {
    id: 63,
    title: "Queen",
    language: "Hindi",
    type: "movie",
    year: "2013",
    poster: "https://via.placeholder.com/400x600?text=Queen"
  },
  {
    id: 64,
    title: "Andhadhun",
    language: "Hindi",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Andhadhun"
  },
  {
    id: 65,
    title: "PK",
    language: "Hindi",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=PK"
  },
  {
    id: 66,
    title: "Bajrangi Bhaijaan",
    language: "Hindi",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Bajrangi+Bhaijaan"
  },
  {
    id: 67,
    title: "Barfi!",
    language: "Hindi",
    type: "movie",
    year: "2012",
    poster: "https://via.placeholder.com/400x600?text=Barfi"
  },
  {
    id: 68,
    title: "Drishyam",
    language: "Hindi",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Drishyam"
  },
  {
    id: 69,
    title: "Kahaani",
    language: "Hindi",
    type: "movie",
    year: "2012",
    poster: "https://via.placeholder.com/400x600?text=Kahaani"
  },
  {
    id: 70,
    title: "Udaan",
    language: "Hindi",
    type: "movie",
    year: "2010",
    poster: "https://via.placeholder.com/400x600?text=Udaan"
  },
  {
    id: 71,
    title: "12th Fail",
    language: "Hindi",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=12th+Fail"
  },
  {
    id: 72,
    title: "Jawan",
    language: "Hindi",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Jawan"
  },
  {
    id: 73,
    title: "Pathaan",
    language: "Hindi",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Pathaan"
  },
  {
    id: 74,
    title: "RRR",
    language: "Hindi",
    type: "movie",
    year: "2022",
    poster: "https://via-placeholder.com/medium?text=RRR"
  },
  {
    id: 75,
    title: "Brahmāstra",
    language: "Hindi",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Brahmastra"
  },
  {
    id: 76,
    title: "Kantara",
    language: "Hindi",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Kantara"
  },
  {
    id: 77,
    title: "Vikram Vedha",
    language: "Hindi",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Vikram+Vedha"
  },
  {
    id: 78,
    title: "Bhool Bhulaiyaa 2",
    language: "Hindi",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Bhool+Bhulaiyaa+2"
  },
  {
    id: 79,
    title: "Animal",
    language: "Hindi",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Animal"
  },
  {
    id: 80,
    title: "Dunki",
    language: "Hindi",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Dunki"
  },

  // Gujarati movies (81-100)
  {
    id: 81,
    title: "Chhello Divas",
    language: "Gujarati",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Chhello+Divas"
  },
  {
    id: 82,
    title: "Hellaro",
    language: "Gujarati",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Hellaro"
  },
  {
    id: 83,
    title: "Reva",
    language: "Gujarati",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Reva"
  },
  {
    id: 84,
    title: "Karsandas Pay & Use",
    language: "Gujarati",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Karsandas+Pay+%26+Use"
  },
  {
    id: 85,
    title: "Kevi Rite Jaish",
    language: "Gujarati",
    type: "movie",
    year: "2012",
    poster: "https://via.placeholder.com/400x600?text=Kevi+Rite+Jaish"
  },
  {
    id: 86,
    title: "Bey Yaar",
    language: "Gujarati",
    type: "movie",
    year: "2014",
    poster: "https://via.placeholder.com/400x600?text=Bey+Yaar"
  },
  {
    id: 87,
    title: "Gujjubhai the Great",
    language: "Gujarati",
    type: "movie",
    year: "2015",
    poster: "https://via.placeholder.com/400x600?text=Gujjubhai+the+Great"
  },
  {
    id: 88,
    title: "Shu Thayu?",
    language: "Gujarati",
    type: "movie",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Shu+Thayu"
  },
  {
    id: 89,
    title: "Love Ni Bhavai",
    language: "Gujarati",
    type: "movie",
    year: "2017",
    poster: "https://via.placeholder.com/400x600?text=Love+Ni+Bhavai"
  },
  {
    id: 90,
    title: "Montu Ni Bittu",
    language: "Gujarati",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Montu+Ni+Bittu"
  },
  {
    id: 91,
    title: "21mu Tiffin",
    language: "Gujarati",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=21mu+Tiffin"
  },
  {
    id: 92,
    title: "Vash",
    language: "Gujarati",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Vash"
  },
  {
    id: 93,
    title: "Kutch Express",
    language: "Gujarati",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Kutch+Express"
  },
  {
    id: 94,
    title: "Mara Pappa Superhero",
    language: "Gujarati",
    type: "movie",
    year: "2021",
    poster: "https://via.placeholder.com/400x600?text=Mara+Pappa+Superhero"
  },
  {
    id: 95,
    title: "Fakt Mahilao Maate",
    language: "Gujarati",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Fakt+Mahilao+Maate"
  },
  {
    id: 96,
    title: "Medley",
    language: "Gujarati",
    type: "movie",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Medley"
  },
  {
    id: 97,
    title: "Kasoombo",
    language: "Gujarati",
    type: "movie",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Kasoombo"
  },
  {
    id: 98,
    title: "Chal Mann Jeetva Jaiye 2",
    language: "Gujarati",
    type: "movie",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=Chal+Mann+Jeetva+Jaiye+2"
  },
  {
    id: 99,
    title: "Bachubhai",
    language: "Gujarati",
    type: "movie",
    year: "2023",
    poster: "https://via.placeholder.com/400x600?text=Bachubhai"
  },
  {
    id: 100,
    title: "Trisha on the Rocks",
    language: "Gujarati",
    type: "movie",
    year: "2024",
    poster: "https://via.placeholder.com/400x600?text=Trisha+on+the+Rocks"
  },

  // Hindi series (101-110)
  {
    id: 101,
    title: "Sacred Games",
    language: "Hindi",
    type: "series",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Sacred+Games"
  },
  {
    id: 102,
    title: "Mirzapur",
    language: "Hindi",
    type: "series",
    year: "2018",
    poster: "https://via.placeholder.com/400x600?text=Mirzapur"
  },
  {
    id: 103,
    title: "The Family Man",
    language: "Hindi",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=The+Family+Man"
  },
  {
    id: 104,
    title: "Panchayat",
    language: "Hindi",
    type: "series",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Panchayat"
  },
  {
    id: 105,
    title: "Scam 1992: The Harshad Mehta Story",
    language: "Hindi",
    type: "series",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Scam+1992"
  },
  {
    id: 106,
    title: "Kota Factory",
    language: "Hindi",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Kota+Factory"
  },
  {
    id: 107,
    title: "Paatal Lok",
    language: "Hindi",
    type: "series",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Paatal+Lok"
  },
  {
    id: 108,
    title: "Asur",
    language: "Hindi",
    type: "series",
    year: "2020",
    poster: "https://via.placeholder.com/400x600?text=Asur"
  },
  {
    id: 109,
    title: "Delhi Crime",
    language: "Hindi",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Delhi+Crime"
  },
  {
    id: 110,
    title: "Gullak",
    language: "Hindi",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Gullak"
  },

  // English series (111-120)
  {
    id: 111,
    title: "Breaking Bad",
    language: "English",
    type: "series",
    year: "2008",
    poster: "https://via.placeholder.com/400x600?text=Breaking+Bad"
  },
  {
    id: 112,
    title: "Game of Thrones",
    language: "English",
    type: "series",
    year: "2011",
    poster: "https://via.placeholder.com/400x600?text=Game+of+Thrones"
  },
  {
    id: 113,
    title: "Stranger Things",
    language: "English",
    type: "series",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=Stranger+Things"
  },
  {
    id: 114,
    title: "The Office",
    language: "English",
    type: "series",
    year: "2005",
    poster: "https://via.placeholder.com/400x600?text=The+Office"
  },
  {
    id: 115,
    title: "Friends",
    language: "English",
    type: "series",
    year: "1994",
    poster: "https://via.placeholder.com/400x600?text=Friends"
  },
  {
    id: 116,
    title: "The Crown",
    language: "English",
    type: "series",
    year: "2016",
    poster: "https://via.placeholder.com/400x600?text=The+Crown"
  },
  {
    id: 117,
    title: "Peaky Blinders",
    language: "English",
    type: "series",
    year: "2013",
    poster: "https://via.placeholder.com/400x600?text=Peaky+Blinders"
  },
  {
    id: 118,
    title: "Chernobyl",
    language: "English",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=Chernobyl"
  },
  {
    id: 119,
    title: "The Mandalorian",
    language: "English",
    type: "series",
    year: "2019",
    poster: "https://via.placeholder.com/400x600?text=The+Mandalorian"
  },
  {
    id: 120,
    title: "House of the Dragon",
    language: "English",
    type: "series",
    year: "2022",
    poster: "https://via.placeholder.com/400x600?text=House+of+the+Dragon"
  }

];

export default movies;