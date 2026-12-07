/**
 * Hardcoded mock datasets for immediate availability when MongoDB is not configured.
 */

export const mockTitles = [
  {
    id: 1,
    title: 'Inception',
    poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    releaseDate: '2010-07-16',
    duration: 148,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Sci-Fi',
    imdbRating: 8.8
  },
  {
    id: 2,
    title: 'Interstellar',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.',
    releaseDate: '2014-11-07',
    duration: 169,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Adventure',
    imdbRating: 8.7
  },
  {
    id: 3,
    title: 'Breaking Bad',
    poster: 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
    description: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student.',
    releaseDate: '2008-01-20',
    duration: 45,
    numOfSeasons: 5,
    numOfEpisodes: 62,
    genre: 'Drama',
    imdbRating: 9.5
  },
  {
    id: 4,
    title: 'The Dark Knight',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    releaseDate: '2008-07-18',
    duration: 152,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Action',
    imdbRating: 9.0
  },
  {
    id: 5,
    title: 'The Matrix',
    poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    description: 'A hacker discovers that reality is a simulation and joins a group working to break free from its control.',
    releaseDate: '1999-03-31',
    duration: 136,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Sci-Fi',
    imdbRating: 8.7
  },
  {
    id: 6,
    title: 'Parasite',
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    description: 'Two families from very different circumstances become entangled when one family starts working for the other.',
    releaseDate: '2019-05-30',
    duration: 132,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Drama',
    imdbRating: 8.5
  },
  {
    id: 7,
    title: 'The Shawshank Redemption',
    poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    description: 'An accountant serving a life sentence builds a lasting friendship and holds on to hope.',
    releaseDate: '1994-09-23',
    duration: 142,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Drama',
    imdbRating: 9.3
  },
  {
    id: 8,
    title: 'Spider-Man: Into the Spider-Verse',
    poster: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
    description: 'A teenager meets heroes from other dimensions and discovers they must work together to save their worlds.',
    releaseDate: '2018-12-06',
    duration: 117,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Animation',
    imdbRating: 8.4
  },
  {
    id: 9,
    title: 'Dune: Part Two',
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    description: 'A young heir joins a desert people and faces a conflict that will shape the future of their world.',
    releaseDate: '2024-02-28',
    duration: 167,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Sci-Fi',
    imdbRating: 8.5
  },
  {
    id: 10,
    title: 'Game of Thrones',
    poster: 'https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg',
    description: 'Several noble families compete for power while an ancient threat grows beyond their borders.',
    releaseDate: '2011-04-17',
    duration: 57,
    numOfSeasons: 8,
    numOfEpisodes: 73,
    genre: 'Drama',
    imdbRating: 9.2
  },
  {
    id: 11,
    title: 'Stranger Things',
    poster: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    description: 'A group of friends encounter strange events and hidden experiments in their small town.',
    releaseDate: '2016-07-15',
    duration: 50,
    numOfSeasons: 5,
    numOfEpisodes: 42,
    genre: 'Sci-Fi',
    imdbRating: 8.6
  },
  {
    id: 12,
    title: 'The Office',
    poster: 'https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg',
    description: 'The everyday lives of office coworkers are captured in a documentary-style comedy.',
    releaseDate: '2005-03-24',
    duration: 22,
    numOfSeasons: 9,
    numOfEpisodes: 201,
    genre: 'Comedy',
    imdbRating: 9.0
  },
  {
    id: 13,
    title: 'Oppenheimer',
    poster: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    description: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    releaseDate: '2023-07-21',
    duration: 180,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Drama',
    imdbRating: 8.3
  },
  {
    id: 14,
    title: 'The Lord of the Rings: The Return of the King',
    poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
    description: 'The final battle for Middle-earth begins as Frodo and Sam approach Mount Doom.',
    releaseDate: '2003-12-17',
    duration: 201,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Adventure',
    imdbRating: 9.0
  },
  {
    id: 15,
    title: 'Gladiator',
    poster: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    description: 'A betrayed Roman general fights his way through the arena to seek justice.',
    releaseDate: '2000-05-01',
    duration: 155,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Action',
    imdbRating: 8.5
  },
  {
    id: 16,
    title: 'The Avengers',
    poster: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
    description: "Earth's mightiest heroes unite to stop a powerful threat from taking over the planet.",
    releaseDate: '2012-04-25',
    duration: 143,
    numOfSeasons: 0,
    numOfEpisodes: 0,
    genre: 'Action',
    imdbRating: 8.0
  },
  {
    id: 17,
    title: 'Friends',
    poster: 'https://image.tmdb.org/t/p/w500/f496cm9enuEsZkSPzCwnTESEK5s.jpg',
    description: 'Six friends share the everyday adventures of life, love, and work in New York City.',
    releaseDate: '1994-09-22',
    duration: 22,
    numOfSeasons: 10,
    numOfEpisodes: 236,
    genre: 'Comedy',
    imdbRating: 8.8
  },
  {
    id: 18,
    title: 'The Crown',
    poster: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg',
    description: 'A dramatized look at the reign of Queen Elizabeth II and the events that shaped it.',
    releaseDate: '2016-11-04',
    duration: 58,
    numOfSeasons: 6,
    numOfEpisodes: 60,
    genre: 'Drama',
    imdbRating: 8.6
  },
  {
    id: 19,
    title: 'The Mandalorian',
    poster: 'https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg',
    description: 'A lone bounty hunter travels the outer reaches of the galaxy with a mysterious young companion.',
    releaseDate: '2019-11-12',
    duration: 40,
    numOfSeasons: 3,
    numOfEpisodes: 24,
    genre: 'Sci-Fi',
    imdbRating: 8.6
  },
  {
    id: 20,
    title: 'Sherlock',
    poster: 'https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg',
    description: 'Sherlock Holmes and Dr. Watson solve modern-day mysteries in London.',
    releaseDate: '2010-07-25',
    duration: 90,
    numOfSeasons: 4,
    numOfEpisodes: 13,
    genre: 'Drama',
    imdbRating: 9.1
  }
];

export const mockUsers = [
  {
    id: 1,
    userId: 'sampleuser',
    name: 'Alex Papadopoulos',
    age: 26,
    email: 'alex@moviebuddy.gr',
    password: 'samplepassword',
    favoriteMovies: [1, 2, 4, 5, 6, 7, 8, 9],
    bio: 'Movie buff who loves clever sci-fi, psychological thrillers, and discovering hidden gems. I enjoy late-night movie marathons, great soundtracks, and talking through plot twists over coffee.',
    madeIn: 'Greece',
    job: 'Software Engineer',
    into: 'Sci-Fi, Thrillers, Hiking',
    education: 'ECE AUTH',
    sex: 'Male',
    isVisible: true,
    likedUsers: [2],
    matchedUsers: [2],
    images: ['https://randomuser.me/api/portraits/men/32.jpg']
  },
  {
    id: 2,
    userId: 'eleni_k',
    name: 'Eleni Konstantinou',
    age: 25,
    email: 'eleni@moviebuddy.gr',
    password: 'password123',
    favoriteMovies: [1, 3],
    bio: 'I love character-driven stories, indie films, and capturing the world through photography. On weekends, you will usually find me at a cozy cinema or exploring a new cafe.',
    madeIn: 'Greece',
    job: 'UX Designer',
    into: 'Drama, Indie Films, Photography',
    education: 'Graphic Design',
    sex: 'Female',
    isVisible: true,
    likedUsers: [1],
    matchedUsers: [1],
    images: ['https://randomuser.me/api/portraits/women/44.jpg']
  },
  {
    id: 3,
    userId: 'nikos_m',
    name: 'Nikos Makris',
    age: 28,
    email: 'nikos@moviebuddy.gr',
    password: 'password123',
    favoriteMovies: [2, 4],
    bio: 'Always up for an action movie, a sci-fi marathon, or a co-op gaming night. I like discovering new directors, sharing movie recommendations, and finding the best snacks for a movie night.',
    madeIn: 'Greece',
    job: 'Data Analyst',
    into: 'Action, Sci-Fi, Gaming',
    education: 'Computer Science',
    sex: 'Male',
    isVisible: true,
    likedUsers: [],
    matchedUsers: [],
    images: ['https://randomuser.me/api/portraits/men/65.jpg']
  }
];

export const mockReviews = [
  {
    id: 1,
    titleId: 1,
    userId: 1,
    comment: 'Mind-bending masterpiece! Nolan at his absolute best.',
    rate: 9,
    date: '2026-06-14'
  },
  {
    id: 2,
    titleId: 3,
    userId: 2,
    comment: 'Greatest TV series ever written.',
    rate: 10,
    date: '2026-07-02'
  }
];

export const mockTexts = [
  {
    id: 1,
    sender: 'sampleuser',
    receiver: 'eleni_k',
    script: 'Hey Eleni! Saw you also love Inception and Breaking Bad!',
    date: '2026-11-10'
  },
  {
    id: 2,
    sender: 'eleni_k',
    receiver: 'sampleuser',
    script: 'Hi Alex! Yes, huge fan of Nolan movies. Want to watch a movie this weekend?',
    date: '2026-11-10'
  }
];
