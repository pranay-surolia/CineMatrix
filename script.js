const MOVIES = [
  {
    id: 1,
    slug: "the-shawshank-redemption-1994",
    title: "The Shawshank Redemption",
    year: 1994,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies",
      "Hollywood Movies"
    ],
    plot: "A moving story of hope, friendship and endurance; a near-universal crowd-pleaser.",
    editorialRecommendation: "A moving story of hope, friendship and endurance; a near-universal crowd-pleaser.",
    cast: [
      "Tim Robbins",
      "Morgan Freeman",
      "Bob Gunton",
      "William Sadler",
      "Clancy Brown"
    ],
    director: "Frank Darabont",
    rating: 9.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpghttps://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 2,
    slug: "the-godfather-1972",
    title: "The Godfather",
    year: 1972,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Overall Greatest Movies",
      "Crime Films",
      "Hollywood Movies"
    ],
    plot: "A landmark family-and-power drama with extraordinary performances and precise storytelling.",
    editorialRecommendation: "A landmark family-and-power drama with extraordinary performances and precise storytelling.",
    cast: [
      "Marlon Brando",
      "Al Pacino",
      "James Caan",
      "Robert Duvall",
      "Diane Keaton"
    ],
    director: "Francis Ford Coppola",
    rating: 9.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAY2xsJVIZxm3K0gNtOMr9CSCvLdr5kdo3V3pv2HMuUkTBhFzRe5-b8NDRmO1mt5S5Xp_YyQ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 3,
    slug: "the-dark-knight-2008",
    title: "The Dark Knight",
    year: 2008,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies",
      "Hollywood Movies"
    ],
    plot: "A tightly constructed superhero crime epic with memorable moral conflicts.",
    editorialRecommendation: "A tightly constructed superhero crime epic with memorable moral conflicts.",
    cast: [
      "Christian Bale",
      "Heath Ledger",
      "Aaron Eckhart",
      "Michael Caine",
      "Gary Oldman",
      "Maggie Gyllenhaal"
    ],
    director: "Christopher Nolan",
    rating: 9.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfE_qrYMBZ_JB8om-34WGaZARhpX26yWRttqIDvn4_7l--UzX8mxKcPrc59IcvTpEA_G8gPA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 4,
    slug: "the-godfather-part-ii-1974",
    title: "The Godfather Part II",
    year: 1974,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies"
    ],
    plot: "An ambitious continuation that deepens the saga through parallel timelines.",
    editorialRecommendation: "An ambitious continuation that deepens the saga through parallel timelines.",
    cast: [
      "Al Pacino",
      "Robert De Niro",
      "Robert Duvall",
      "Diane Keaton",
      "John Cazale"
    ],
    director: "Francis Ford Coppola",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb_1BZT8fdnnZuF-LI1wLsYN3D8G-Y43BMxnSx5mEflvwmsCfUtBMhp6ndI978BfSDxfEk&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 5,
    slug: "12-angry-men-1957",
    title: "12 Angry Men",
    year: 1957,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies",
      "Hollywood Movies"
    ],
    plot: "A masterclass in dialogue, tension and changing one person's mind.",
    editorialRecommendation: "A masterclass in dialogue, tension and changing one person's mind.",
    cast: [
      "Henry Fonda",
      "Lee J. Cobb",
      "Martin Balsam",
      "John Fiedler",
      "E.G. Marshall"
    ],
    director: "Sidney Lumet",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BYjE4NzdmOTYtYjc5Yi00YzBiLWEzNDEtNTgxZGQ2MWVkN2NiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 6,
    slug: "the-lord-of-the-rings-the-return-of-the-king-2003",
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies"
    ],
    plot: "A grand, emotionally satisfying fantasy finale.",
    editorialRecommendation: "A grand, emotionally satisfying fantasy finale.",
    cast: [
      "Elijah Wood",
      "Ian McKellen",
      "Viggo Mortensen",
      "Sean Astin",
      "Orlando Bloom",
      "Andy Serkis"
    ],
    director: "Peter Jackson",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 7,
    slug: "schindlers-list-1993",
    title: "Schindler's List",
    year: 1993,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Overall Greatest Movies",
      "Biographical Films"
    ],
    plot: "A deeply serious historical drama; important, but emotionally difficult.",
    editorialRecommendation: "A deeply serious historical drama; important, but emotionally difficult.",
    cast: [
      "Liam Neeson",
      "Ben Kingsley",
      "Ralph Fiennes"
    ],
    director: "Steven Spielberg",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNjM1ZDQxYWUtMzQyZS00MTE1LWJmZGYtNGUyNTdlYjM3ZmVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 8,
    slug: "pulp-fiction-1994",
    title: "Pulp Fiction",
    year: 1994,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Overall Greatest Movies",
      "Crime Films"
    ],
    plot: "Inventive structure, sharp dialogue and intersecting crime stories.",
    editorialRecommendation: "Inventive structure, sharp dialogue and intersecting crime stories.",
    cast: [
      "John Travolta",
      "Samuel L. Jackson",
      "Uma Thurman",
      "Bruce Willis",
      "Tim Roth",
      "Ving Rhames"
    ],
    director: "Quentin Tarantino",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnGCzmGmsRibDgznp0tB9bnYys9uvwhuL9Q3FdrFX4qWjByIIUV9iws6c&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 9,
    slug: "the-good-the-bad-and-the-ugly-1966",
    title: "The Good, the Bad and the Ugly",
    year: 1966,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies"
    ],
    plot: "An influential western with iconic music and visual storytelling.",
    editorialRecommendation: "An influential western with iconic music and visual storytelling.",
    cast: [
      "Clint Eastwood",
      "Eli Wallach",
      "Lee Van Cleef"
    ],
    director: "Sergio Leone",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/S/pv-target-images/cb568103186d7bae5bec5c20180fc3f864b3fa35093cf04d0c18d59cfdba5007.png",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 10,
    slug: "forrest-gump-1994",
    title: "Forrest Gump",
    year: 1994,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Overall Greatest Movies",
      "Hollywood Movies"
    ],
    plot: "A warm, bittersweet journey through personal and historical change.",
    editorialRecommendation: "A warm, bittersweet journey through personal and historical change.",
    cast: [
      "Tom Hanks",
      "Robin Wright",
      "Gary Sinise",
      "Sally Field"
    ],
    director: "Robert Zemeckis",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR28455MjUpQZkuCdqqeUbOBCyxuyWHIUgV_groI5v-qcAu0U8yDjtBuzyd&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 11,
    slug: "fullmetal-alchemist-brotherhood-2009",
    title: "Fullmetal Alchemist: Brotherhood",
    year: 2009,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A complete fantasy adventure balancing humour, ethics and emotional stakes.",
    editorialRecommendation: "A complete fantasy adventure balancing humour, ethics and emotional stakes.",
    cast: [
      "Romi Park",
      "Rie Kugimiya",
      "Shinichiro Miki",
      "Fumiko Orikasa"
    ],
    director: "Yasuhiro Irie",
    rating: 9.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMzNiODA5NjYtYWExZS00OTc4LTg3N2ItYWYwYTUyYmM5MWViXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 12,
    slug: "attack-on-titan-2013",
    title: "Attack on Titan",
    year: 2013,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A large-scale mystery-action saga with layered revelations; intense in tone.",
    editorialRecommendation: "A large-scale mystery-action saga with layered revelations; intense in tone.",
    cast: [
      "Yuki Kaji",
      "Yui Ishikawa",
      "Marina Inoue"
    ],
    director: "Tetsuro Araki, Masashi Koizuka, Yuichi Hayashi",
    rating: 9.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 13,
    slug: "hunter-x-hunter-2011",
    title: "Hunter x Hunter",
    year: 2011,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "Inventive world-building and unusually thoughtful adventure arcs.",
    editorialRecommendation: "Inventive world-building and unusually thoughtful adventure arcs.",
    cast: [
      "Megumi Han",
      "Mariya Ise",
      "Miyuki Sawashiro",
      "Keiji Fujiwara"
    ],
    director: "Hiroshi Kojina",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 14,
    slug: "steinsgate-2011",
    title: "Steins;Gate",
    year: 2011,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A clever time-travel story that rewards patience.",
    editorialRecommendation: "A clever time-travel story that rewards patience.",
    cast: [
      "Mamoru Miyano",
      "Asami Imai",
      "Kana Hanazawa"
    ],
    director: "Hiroshi Hamasaki, Takuya Sato",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 15,
    slug: "death-note-2006",
    title: "Death Note",
    year: 2006,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A gripping battle of strategy, ego and justice.",
    editorialRecommendation: "A gripping battle of strategy, ego and justice.",
    cast: [
      "Mamoru Miyano",
      "Kappei Yamaguchi",
      "Aya Hirano",
      "Shidou Nakamura"
    ],
    director: "Tetsuro Araki",
    rating: 8.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 16,
    slug: "cowboy-bebop-1998",
    title: "Cowboy Bebop",
    year: 1998,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "Stylish science-fiction noir with superb music and episodic storytelling.",
    editorialRecommendation: "Stylish science-fiction noir with superb music and episodic storytelling.",
    cast: [
      "Koichi Yamadera",
      "Unsho Ishizuka",
      "Megumi Hayashibara",
      "Aoi Tada"
    ],
    director: "Shinichiro Watanabe",
    rating: 8.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1RQy_k66C3_vpBPKRHIXmZ3GByog5niz4hCxU0VNHVQlFLAc_4nJe1Qw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 17,
    slug: "vinland-saga-2019",
    title: "Vinland Saga",
    year: 2019,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A historical epic about revenge, growth and the cost of violence.",
    editorialRecommendation: "A historical epic about revenge, growth and the cost of violence.",
    cast: [
      "Yuto Uemura",
      "Kenjiro Tsuda"
    ],
    director: "Shuhei Yabuta",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNDA3MGNmZTEtMzFiMy00ZmViLThhNmQtMjQ4ZDc5MDEyN2U1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 18,
    slug: "one-piece-1999",
    title: "One Piece",
    year: 1999,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A long-running adventure built around friendship, freedom and discovery.",
    editorialRecommendation: "A long-running adventure built around friendship, freedom and discovery.",
    cast: [
      "Mayumi Tanaka",
      "Kazuya Nakai",
      "Akemi Okamura",
      "Kappei Yamaguchi",
      "Hiroaki Hirata"
    ],
    director: "Konosuke Uda, Munehisa Sakai, Tatsuya Nagamine",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXiTxYlCC_OaUl0g6bYW9G3VqK164ETEx7MW6lt293ySgRiHN-h1zoKnan&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 19,
    slug: "demon-slayer-kimetsu-no-yaiba-2019",
    title: "Demon Slayer: Kimetsu no Yaiba",
    year: 2019,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "Polished animation and accessible emotional adventure.",
    editorialRecommendation: "Polished animation and accessible emotional adventure.",
    cast: [
      "Natsuki Hanae",
      "Akari Kito",
      "Hiro Shimono",
      "Yoshitsugu Matsuoka"
    ],
    director: "Haruo Sotozaki",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3qgqxDB6ev3jxtiS0oHssqcG7tz7Hem7I98Nn28YScl9F6tqKrYk9koSZ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 20,
    slug: "your-name-2016",
    title: "Your Name",
    year: 2016,
    type: "anime",
    genres: [
      "Anime"
    ],
    language: "Japanese",
    mood: [
      "Adventurous",
      "Emotional"
    ],
    categories: [
      "Anime"
    ],
    plot: "A visually beautiful, heartfelt animated fantasy romance.",
    editorialRecommendation: "A visually beautiful, heartfelt animated fantasy romance.",
    cast: [
      "Ryunosuke Kamiki",
      "Mone Kamishiraishi",
      "Masami Nagasawa",
      "Etsuko Ichihara"
    ],
    director: "Makoto Shinkai",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0gnZ_nNCtQu8oHxDRHisODtX-set7hEipMbg7F4frIBWh9xsudwJdi2c&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 21,
    slug: "the-shining-1980",
    title: "The Shining",
    year: 1980,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A chilling slow-burn built on atmosphere, isolation and unsettling imagery.",
    editorialRecommendation: "A chilling slow-burn built on atmosphere, isolation and unsettling imagery.",
    cast: [
      "Jack Nicholson",
      "Shelley Duvall",
      "Danny Lloyd",
      "Scatman Crothers"
    ],
    director: "Stanley Kubrick",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhlk9mdF5Q9uZHBFjpfxqzxrwU92euZ9TdvCui17ftyUx283NcE29EqZnm&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 22,
    slug: "get-out-2017",
    title: "Get Out",
    year: 2017,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "Smart social satire wrapped in an effective psychological horror story.",
    editorialRecommendation: "Smart social satire wrapped in an effective psychological horror story.",
    cast: [
      "Daniel Kaluuya",
      "Allison Williams",
      "Catherine Keener",
      "Bradley Whitford",
      "Lakeith Stanfield"
    ],
    director: "Jordan Peele",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcrySs1JcJbM01Wr41wrjnjjOK3i7Sq-m6rNae2Wv-cgQCpsFISUnOxfg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 23,
    slug: "psycho-1960",
    title: "Psycho",
    year: 1960,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A foundational suspense-horror film with landmark editing and surprises.",
    editorialRecommendation: "A foundational suspense-horror film with landmark editing and surprises.",
    cast: [
      "Anthony Perkins",
      "Janet Leigh",
      "Vera Miles",
      "John Gavin"
    ],
    director: "Alfred Hitchcock",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvib3bT9viSws4z7-fZkAohNCLyibFcWHVriO9W_Sv1A&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 24,
    slug: "the-thing-1982",
    title: "The Thing",
    year: 1982,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "Paranoia and isolation drive this influential creature-feature.",
    editorialRecommendation: "Paranoia and isolation drive this influential creature-feature.",
    cast: [
      "Kurt Russell",
      "Wilford Brimley",
      "Keith David",
      "Richard Dysart",
      "T.K. Carter"
    ],
    director: "John Carpenter",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/commons/9/92/The_Thing_1982_publicity_still.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 25,
    slug: "the-exorcist-1973",
    title: "The Exorcist",
    year: 1973,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A landmark supernatural horror film; very intense for some viewers.",
    editorialRecommendation: "A landmark supernatural horror film; very intense for some viewers.",
    cast: [
      "Ellen Burstyn",
      "Max von Sydow",
      "Linda Blair",
      "Jason Miller"
    ],
    director: "William Friedkin",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0A3oWN9p8yasyEewPG70RhiPi2IOvEyEWv5TAH_NIjioXp6LBc7iSzCM&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 26,
    slug: "hereditary-2018",
    title: "Hereditary",
    year: 2018,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A carefully made family-centred psychological horror film.",
    editorialRecommendation: "A carefully made family-centred psychological horror film.",
    cast: [
      "Toni Collette",
      "Alex Wolff",
      "Milly Shapiro",
      "Gabriel Byrne",
      "Ann Dowd"
    ],
    director: "Ari Aster",
    rating: 7.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSprS03Ut9ocf2snlpoAwgbc-ho-hsPNBAL2vr09Gp7EWkIW826VEUY664&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 27,
    slug: "the-babadook-2014",
    title: "The Babadook",
    year: 2014,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A layered story using a monster to explore grief and fear.",
    editorialRecommendation: "A layered story using a monster to explore grief and fear.",
    cast: [
      "Essie Davis",
      "Noah Wiseman",
      "Daniel Henshall"
    ],
    director: "Jennifer Kent",
    rating: 6.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQym6hXnBVay5dUefLhlhNapQJpx07e7QSt9HN-VdpdffDiuG42u-Yizd08&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 28,
    slug: "a-nightmare-on-elm-street-1984",
    title: "A Nightmare on Elm Street",
    year: 1984,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A creative supernatural premise that shaped the genre.",
    editorialRecommendation: "A creative supernatural premise that shaped the genre.",
    cast: [
      "Robert Englund",
      "Heather Langenkamp",
      "John Saxon",
      "Johnny Depp"
    ],
    director: "Wes Craven",
    rating: 7.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfzhhZN7Pd6VB_dMDiRa5qYyD1crBBUP6_C16W7pbwmw&s",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 29,
    slug: "train-to-busan-2016",
    title: "Train to Busan",
    year: 2016,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "Korean",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "A fast, emotional survival thriller with strong character work.",
    editorialRecommendation: "A fast, emotional survival thriller with strong character work.",
    cast: [
      "Gong Yoo",
      "Ma Dong-seok",
      "Jung Yu-mi",
      "Kim Su-an"
    ],
    director: "Yeon Sang-ho",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2obA-maNoBnA6PhCOSaYLffYhL1dIBMt-65TurBq-5pB6HpOE7xkM554y&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 30,
    slug: "the-others-2001",
    title: "The Others",
    year: 2001,
    type: "movie",
    genres: [
      "Horror"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Horror Films"
    ],
    plot: "An elegant gothic mystery whose atmosphere does much of the work.",
    editorialRecommendation: "An elegant gothic mystery whose atmosphere does much of the work.",
    cast: [
      "Nicole Kidman",
      "Fionnula Flanagan",
      "Christopher Eccleston"
    ],
    director: "Alejandro Amenábar",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToJcnIsS1drE6C-y6et7FsQcpkyXLzpNXZk7o3Cg2F46H38Z1FwIPb0M8&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 31,
    slug: "2001-a-space-odyssey-1968",
    title: "2001: A Space Odyssey",
    year: 1968,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A visually ambitious meditation on humanity, technology and evolution.",
    editorialRecommendation: "A visually ambitious meditation on humanity, technology and evolution.",
    cast: [
      "Keir Dullea",
      "Gary Lockwood",
      "William Sylvester",
      "Douglas Rain"
    ],
    director: "Stanley Kubrick",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcVO2ZXg-KS1uI4q5yh3vroiV_CXZUTKU-6D55-gnn1wXVqxrUDjFP_Q&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 32,
    slug: "interstellar-2014",
    title: "Interstellar",
    year: 2014,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films",
      "Hollywood Movies"
    ],
    plot: "Big-screen space adventure grounded in family emotion and scientific ideas.",
    editorialRecommendation: "Big-screen space adventure grounded in family emotion and scientific ideas.",
    cast: [
      "Matthew McConaughey",
      "Anne Hathaway",
      "Jessica Chastain",
      "Michael Caine",
      "Mackenzie Foy"
    ],
    director: "Christopher Nolan",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkUqb-86cLqozgook0Yj9QkHHAiSEqNGoHe3CgZYIrjuH8fOVC0kcKexd&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 33,
    slug: "blade-runner-2049-2017",
    title: "Blade Runner 2049",
    year: 2017,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A richly designed, thoughtful science-fiction detective story.",
    editorialRecommendation: "A richly designed, thoughtful science-fiction detective story.",
    cast: [
      "Ryan Gosling",
      "Harrison Ford",
      "Ana de Armas",
      "Jared Leto",
      "Robin Wright"
    ],
    director: "Denis Villeneuve",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 34,
    slug: "the-matrix-1999",
    title: "The Matrix",
    year: 1999,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A hugely influential action film about reality, control and choice.",
    editorialRecommendation: "A hugely influential action film about reality, control and choice.",
    cast: [
      "Keanu Reeves",
      "Laurence Fishburne",
      "Carrie-Anne Moss",
      "Hugo Weaving"
    ],
    director: "Lana Wachowski, Lilly Wachowski",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 35,
    slug: "arrival-2016",
    title: "Arrival",
    year: 2016,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A thoughtful first-contact story built around language and time.",
    editorialRecommendation: "A thoughtful first-contact story built around language and time.",
    cast: [
      "Amy Adams",
      "Jeremy Renner",
      "Forest Whitaker"
    ],
    director: "Denis Villeneuve",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3XS4JaOR_E2WjTINuzfioH2fY1iV0i04PkhWGdrbFZNcveJHHQpFqsHg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 36,
    slug: "inception-2010",
    title: "Inception",
    year: 2010,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films",
      "Hollywood Movies"
    ],
    plot: "A puzzle-box heist film with spectacular visual concepts.",
    editorialRecommendation: "A puzzle-box heist film with spectacular visual concepts.",
    cast: [
      "Leonardo DiCaprio",
      "Joseph Gordon-Levitt",
      "Elliot Page",
      "Tom Hardy",
      "Ken Watanabe",
      "Marion Cotillard"
    ],
    director: "Christopher Nolan",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPv9pdgORtRy81cWqafpO9qzjOebWNOI_-WBu1S5uNn-HazD9mQwPYius&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 37,
    slug: "the-empire-strikes-back-1980",
    title: "The Empire Strikes Back",
    year: 1980,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A character-rich space-opera sequel with lasting influence.",
    editorialRecommendation: "A character-rich space-opera sequel with lasting influence.",
    cast: [
      "Mark Hamill",
      "Harrison Ford",
      "Carrie Fisher",
      "Billy Dee Williams",
      "Anthony Daniels"
    ],
    director: "Irvin Kershner",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVWo28FjyyhOxXk_J4DJNCA1Af6PNY3xc39Pi1Kx0ELSgkREz14K8FxCs&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 38,
    slug: "alien-1979",
    title: "Alien",
    year: 1979,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A tense, atmospheric blend of science fiction and horror.",
    editorialRecommendation: "A tense, atmospheric blend of science fiction and horror.",
    cast: [
      "Sigourney Weaver",
      "Tom Skerritt",
      "John Hurt",
      "Ian Holm",
      "Veronica Cartwright"
    ],
    director: "Ridley Scott",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BN2NhMDk2MmEtZDQzOC00MmY5LThhYzAtMDdjZGFjOGZjMjdjXkEyXkFqcGc@._V1_QL75_UX190_CR0,3,190,281_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 39,
    slug: "children-of-men-2006",
    title: "Children of Men",
    year: 2006,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "A gripping dystopian drama known for immersive cinematography.",
    editorialRecommendation: "A gripping dystopian drama known for immersive cinematography.",
    cast: [
      "Clive Owen",
      "Julianne Moore",
      "Michael Caine",
      "Chiwetel Ejiofor"
    ],
    director: "Alfonso Cuarón",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMDNkNmNiYzYtYWY0YS00NWEwLTgwMWUtYjM0M2E4Nzk3MzhmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 40,
    slug: "the-martian-2015",
    title: "The Martian",
    year: 2015,
    type: "movie",
    genres: [
      "Science Fiction"
    ],
    language: "English",
    mood: [
      "Mind-bending",
      "Atmospheric"
    ],
    categories: [
      "Science-Fiction Films"
    ],
    plot: "An optimistic survival story driven by science and ingenuity.",
    editorialRecommendation: "An optimistic survival story driven by science and ingenuity.",
    cast: [
      "Matt Damon",
      "Jessica Chastain",
      "Chiwetel Ejiofor",
      "Jeff Daniels",
      "Kristen Wiig"
    ],
    director: "Ridley Scott",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShh2mW_oFar_w6QkGZpTxQs3YAWnBJdRaSCtN8FcMStnltMf8IClYyHX8&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 41,
    slug: "se7en-1995",
    title: "Se7en",
    year: 1995,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A dark, meticulously paced detective thriller; mature subject matter.",
    editorialRecommendation: "A dark, meticulously paced detective thriller; mature subject matter.",
    cast: [
      "Brad Pitt",
      "Morgan Freeman",
      "Gwyneth Paltrow",
      "Kevin Spacey"
    ],
    director: "David Fincher",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx4ExFuCh2jgWvG4tAOphlzpEcmAwFfZBpgmfghu54gUDJHQWGrEJ1dSw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 42,
    slug: "the-silence-of-the-lambs-1991",
    title: "The Silence of the Lambs",
    year: 1991,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A landmark psychological thriller led by two exceptional performances.",
    editorialRecommendation: "A landmark psychological thriller led by two exceptional performances.",
    cast: [
      "Jodie Foster",
      "Anthony Hopkins",
      "Scott Glenn",
      "Ted Levine"
    ],
    director: "Jonathan Demme",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO-YBnooSpjFekdZ2DgyGpxFt3VQohMZsQMsNnp4LfsHn1G3klJH7qufA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 43,
    slug: "parasite-2019",
    title: "Parasite",
    year: 2019,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "Korean",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A genre-shifting story of class, suspense and social tension.",
    editorialRecommendation: "A genre-shifting story of class, suspense and social tension.",
    cast: [
      "Song Kang-ho",
      "Lee Sun-kyun",
      "Cho Yeo-jeong",
      "Choi Woo-shik",
      "Park So-dam"
    ],
    director: "Bong Joon-ho",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5c3dOTyPRyNl8BOK7DPk9Cg3CQwmXVLlIYXAHdx3dxQE9D01NRgJKji8&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 44,
    slug: "prisoners-2013",
    title: "Prisoners",
    year: 2013,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A morally complex missing-person mystery with powerful performances.",
    editorialRecommendation: "A morally complex missing-person mystery with powerful performances.",
    cast: [
      "Hugh Jackman",
      "Jake Gyllenhaal",
      "Viola Davis",
      "Maria Bello",
      "Paul Dano"
    ],
    director: "Denis Villeneuve",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEOpth0fPZLUhmowHUYFLkY4RxRG2ltGr2E9ycHCWv-u2yHnYfHOH2QJU&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 45,
    slug: "the-prestige-2006",
    title: "The Prestige",
    year: 2006,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A clever rivalry story full of misdirection and carefully planted clues.",
    editorialRecommendation: "A clever rivalry story full of misdirection and carefully planted clues.",
    cast: [
      "Hugh Jackman",
      "Christian Bale",
      "Michael Caine",
      "Scarlett Johansson",
      "David Bowie"
    ],
    director: "Christopher Nolan",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d2/Prestige_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 46,
    slug: "shutter-island-2010",
    title: "Shutter Island",
    year: 2010,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "An atmospheric mystery that invites a second viewing.",
    editorialRecommendation: "An atmospheric mystery that invites a second viewing.",
    cast: [
      "Leonardo DiCaprio",
      "Mark Ruffalo",
      "Ben Kingsley",
      "Michelle Williams"
    ],
    director: "Martin Scorsese",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://a.ltrbxd.com/resized/film-poster/4/5/4/0/9/45409-shutter-island-0-230-0-345-crop.jpg?v=85dd4c38e3",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 47,
    slug: "gone-girl-2014",
    title: "Gone Girl",
    year: 2014,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A sharp media-age mystery with shifting perspectives.",
    editorialRecommendation: "A sharp media-age mystery with shifting perspectives.",
    cast: [
      "Ben Affleck",
      "Rosamund Pike",
      "Neil Patrick Harris",
      "Tyler Perry"
    ],
    director: "David Fincher",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgoZImKIUpRlCod1UynI2ctvVzj_o58eUUFDvAt_LDVM-P9cPZ9VB8T0jn&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 48,
    slug: "memento-2000",
    title: "Memento",
    year: 2000,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "An ingenious reverse-structured mystery about memory.",
    editorialRecommendation: "An ingenious reverse-structured mystery about memory.",
    cast: [
      "Guy Pearce",
      "Carrie-Anne Moss",
      "Joe Pantoliano"
    ],
    director: "Christopher Nolan",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS_pp0BW3XGxmG-YzW5hMwAJk1muAk_inYJupy45CqHvaj5aVnPp1CdG2q&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 49,
    slug: "the-usual-suspects-1995",
    title: "The Usual Suspects",
    year: 1995,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A classic puzzle thriller built around unreliable storytelling.",
    editorialRecommendation: "A classic puzzle thriller built around unreliable storytelling.",
    cast: [
      "Kevin Spacey",
      "Gabriel Byrne",
      "Chazz Palminteri",
      "Benicio del Toro",
      "Stephen Baldwin"
    ],
    director: "Bryan Singer",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH32ZBgpvE8JTt4aSAh1ua5bWG_h_TpSH33B4Jh8UH9MWzZV9vG24VTqc&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 50,
    slug: "north-by-northwest-1959",
    title: "North by Northwest",
    year: 1959,
    type: "movie",
    genres: [
      "Thriller"
    ],
    language: "English",
    mood: [
      "Suspenseful",
      "Mind-bending"
    ],
    categories: [
      "Thriller Films"
    ],
    plot: "A witty, influential chase thriller from Alfred Hitchcock.",
    editorialRecommendation: "A witty, influential chase thriller from Alfred Hitchcock.",
    cast: [
      "Cary Grant",
      "Eva Marie Saint",
      "James Mason"
    ],
    director: "Alfred Hitchcock",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQbngNk2kR5Uq8IpAy-EyhKF-5tIOG_hthg6MQxCbYkAY4docvb_hdqysD&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 51,
    slug: "goodfellas-1990",
    title: "Goodfellas",
    year: 1990,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films",
      "Hollywood Movies"
    ],
    plot: "An energetic, influential account of organised crime and its consequences.",
    editorialRecommendation: "An energetic, influential account of organised crime and its consequences.",
    cast: [
      "Ray Liotta",
      "Robert De Niro",
      "Joe Pesci",
      "Lorraine Bracco",
      "Paul Sorvino"
    ],
    director: "Martin Scorsese",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkFOv0PKJ9zFRcqfhwfoutq_tLMFOmvw0Rz7IsDEcjUAFykXDNJKYDVOk&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 52,
    slug: "city-of-god-2002",
    title: "City of God",
    year: 2002,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "Portuguese",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films"
    ],
    plot: "A formally inventive Brazilian crime drama; intense subject matter.",
    editorialRecommendation: "A formally inventive Brazilian crime drama; intense subject matter.",
    cast: [
      "Alexandre Rodrigues",
      "Leandro Firmino",
      "Phellipe Haagensen",
      "Douglas Silva"
    ],
    director: "Fernando Meirelles, Kátia Lund",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhePQjiSKFFLjZbugnDJ83DMMqbt_JwEmao7qQwPo2zJywW_7c4r9s0sQ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 53,
    slug: "the-departed-2006",
    title: "The Departed",
    year: 2006,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films"
    ],
    plot: "A tense undercover story with sharp writing and an outstanding ensemble.",
    editorialRecommendation: "A tense undercover story with sharp writing and an outstanding ensemble.",
    cast: [
      "Leonardo DiCaprio",
      "Matt Damon",
      "Jack Nicholson",
      "Mark Wahlberg",
      "Martin Sheen"
    ],
    director: "Martin Scorsese",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDwmvwbwCKkGlBmWyZINaznCyfY2mopzhgB6RLqekiX60D7N2kAer3i_42&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 54,
    slug: "heat-1995",
    title: "Heat",
    year: 1995,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films"
    ],
    plot: "A thoughtful crime epic built around two professionals on opposite sides.",
    editorialRecommendation: "A thoughtful crime epic built around two professionals on opposite sides.",
    cast: [
      "Al Pacino",
      "Robert De Niro",
      "Val Kilmer",
      "Jon Voight"
    ],
    director: "Michael Mann",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTkxYjU1OTMtYWViZC00ZjAzLWI3MDktZGQ2N2VmMjVjNDRlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 55,
    slug: "memories-of-murder-2003",
    title: "Memories of Murder",
    year: 2003,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "Korean",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films"
    ],
    plot: "A superb procedural inspired by a real investigation.",
    editorialRecommendation: "A superb procedural inspired by a real investigation.",
    cast: [
      "Song Kang-ho",
      "Kim Sang-kyung",
      "Park Hae-il"
    ],
    director: "Bong Joon-ho",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_jlRziTqMxVAoqnojGju-TEqLtRKabq9c603UXMlTLg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 56,
    slug: "the-irishman-2019",
    title: "The Irishman",
    year: 2019,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "English",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films"
    ],
    plot: "A reflective, decades-spanning organised-crime drama.",
    editorialRecommendation: "A reflective, decades-spanning organised-crime drama.",
    cast: [
      "Robert De Niro",
      "Al Pacino",
      "Joe Pesci",
      "Harvey Keitel",
      "Anna Paquin"
    ],
    director: "Martin Scorsese",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9RNk_2SO5PkLze6WRiQILSL5JGJ0gmhpoDXsMOof0ExzZjE50CS4GDktt&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 57,
    slug: "a-prophet-2009",
    title: "A Prophet",
    year: 2009,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "French",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films",
      "French Movies"
    ],
    plot: "A French prison-and-crime drama with a compelling rise-to-power arc.",
    editorialRecommendation: "A French prison-and-crime drama with a compelling rise-to-power arc.",
    cast: [
      "Tahar Rahim",
      "Niels Arestrup",
      "Adel Bencherif"
    ],
    director: "Jacques Audiard",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6hQlXc6LJSt0zpKly_H4BifAXQZ9VoWxAri6lm0qxtg7Pa7rQZ_Mg07DG&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  // NOTE: Document also lists [8.4] for this title in another category; kept 8.2 as the single reference value.
  {
    id: 58,
    slug: "drishyam-2013",
    title: "Drishyam",
    year: 2013,
    type: "movie",
    genres: [
      "Crime"
    ],
    language: "Malayalam",
    mood: [
      "Dark",
      "Suspenseful"
    ],
    categories: [
      "Crime Films",
      "Indian Movies",
      "Malayalam Movies"
    ],
    plot: "A clever Indian family thriller centred on a desperate cover-up.",
    editorialRecommendation: "A clever Indian family thriller centred on a desperate cover-up.",
    cast: [
      "Mohanlal",
      "Meena",
      "Asha Sharath",
      "Siddique"
    ],
    director: "Jeethu Joseph",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://a.ltrbxd.com/resized/film-poster/1/7/0/8/6/8/170868-drishyam-0-230-0-345-crop.jpg?v=0e4a4cfe35",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: "Document also lists [8.4] for this title in another category; kept 8.2 as the single reference value."
  },
  {
    id: 59,
    slug: "singin-in-the-rain-1952",
    title: "Singin' in the Rain",
    year: 1952,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A joyful classic combining dance, comedy and film-history charm.",
    editorialRecommendation: "A joyful classic combining dance, comedy and film-history charm.",
    cast: [
      "Gene Kelly",
      "Debbie Reynolds",
      "Donald O'Connor",
      "Jean Hagen"
    ],
    director: "Gene Kelly, Stanley Donen",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNB01z48Xh0qCAYHvvh1daCaOR2Wiw73iBjIikwNoVdg&s",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 60,
    slug: "the-sound-of-music-1965",
    title: "The Sound of Music",
    year: 1965,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "Beloved songs and an uplifting family story.",
    editorialRecommendation: "Beloved songs and an uplifting family story.",
    cast: [
      "Julie Andrews",
      "Christopher Plummer",
      "Eleanor Parker"
    ],
    director: "Robert Wise",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Sound_of_music.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 61,
    slug: "la-la-land-2016",
    title: "La La Land",
    year: 2016,
    type: "movie",
    genres: [
      "Musical",
      "Romance"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring",
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Musical Films",
      "Romance Films"
    ],
    plot: "A modern musical about ambition, romance and difficult choices.",
    editorialRecommendation: "A modern musical about ambition, romance and difficult choices.",
    cast: [
      "Ryan Gosling",
      "Emma Stone",
      "John Legend",
      "J.K. Simmons"
    ],
    director: "Damien Chazelle",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTquNPUpj2CynXkocYiLUBWglVAIEPRX78rceESTTOmRw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 62,
    slug: "the-wizard-of-oz-1939",
    title: "The Wizard of Oz",
    year: 1939,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A landmark fantasy musical with enduring songs and imagery.",
    editorialRecommendation: "A landmark fantasy musical with enduring songs and imagery.",
    cast: [
      "Judy Garland",
      "Ray Bolger",
      "Bert Lahr",
      "Jack Haley",
      "Margaret Hamilton",
      "Frank Morgan"
    ],
    director: "Victor Fleming",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/commons/6/69/Wizard_of_oz_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 63,
    slug: "west-side-story-1961",
    title: "West Side Story",
    year: 1961,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A powerful musical reworking of a classic love-and-conflict story.",
    editorialRecommendation: "A powerful musical reworking of a classic love-and-conflict story.",
    cast: [
      "Natalie Wood",
      "Richard Beymer",
      "Rita Moreno",
      "George Chakiris",
      "Russ Tamblyn"
    ],
    director: "Robert Wise, Jerome Robbins",
    rating: 7.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4jz7PanE_Q9FgcU5uFtrZ4x9GWaVTpghNnnMuRk1-8Q&s",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 64,
    slug: "whiplash-2014",
    title: "Whiplash",
    year: 2014,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A music-school drama with extraordinary rhythm and tension.",
    editorialRecommendation: "A music-school drama with extraordinary rhythm and tension.",
    cast: [
      "Miles Teller",
      "J.K. Simmons",
      "Melissa Benoist",
      "Paul Reiser"
    ],
    director: "Damien Chazelle",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10488558_p_v12_ai.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 65,
    slug: "the-blues-brothers-1980",
    title: "The Blues Brothers",
    year: 1980,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A comedy-musical powered by soul and blues performances.",
    editorialRecommendation: "A comedy-musical powered by soul and blues performances.",
    cast: [
      "John Belushi",
      "Dan Aykroyd",
      "Carrie Fisher",
      "James Brown",
      "Aretha Franklin",
      "Ray Charles"
    ],
    director: "John Landis",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9HxR9RbqUYOgURRL06acZBRgHYiHu_CrOim23KmuPAq02xStABMmrPiNE&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 66,
    slug: "moulin-rouge-2001",
    title: "Moulin Rouge!",
    year: 2001,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A flamboyant romantic jukebox musical.",
    editorialRecommendation: "A flamboyant romantic jukebox musical.",
    cast: [
      "Nicole Kidman",
      "Ewan McGregor",
      "John Leguizamo",
      "Jim Broadbent"
    ],
    director: "Baz Luhrmann",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://lumiere-a.akamaihd.net/v1/images/moulinrouge_f7ebe98d.jpeg?region=0%2C0%2C584%2C876",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 67,
    slug: "the-greatest-showman-2017",
    title: "The Greatest Showman",
    year: 2017,
    type: "movie",
    genres: [
      "Musical"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring"
    ],
    categories: [
      "Musical Films"
    ],
    plot: "A crowd-pleasing musical with memorable production numbers.",
    editorialRecommendation: "A crowd-pleasing musical with memorable production numbers.",
    cast: [
      "Hugh Jackman",
      "Zac Efron",
      "Michelle Williams",
      "Zendaya",
      "Rebecca Ferguson"
    ],
    director: "Michael Gracey",
    rating: 7.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmS9dGSBKQEq0heIvUIxvsJL_yytXs8lOOuRlpbYNbbvqVZt7BR9BFqjw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 68,
    slug: "coco-2017",
    title: "Coco",
    year: 2017,
    type: "animated",
    genres: [
      "Musical",
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Inspiring",
      "Light-hearted"
    ],
    categories: [
      "Musical Films",
      "Pixar Films"
    ],
    plot: "An animated celebration of music, family and remembrance.",
    editorialRecommendation: "An animated celebration of music, family and remembrance.",
    cast: [
      "Anthony Gonzalez",
      "Gael García Bernal",
      "Benjamin Bratt",
      "Alanna Ubach",
      "Renée Victor"
    ],
    director: "Lee Unkrich, Adrian Molina",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtX1aQBvchlF79yE9YhqI4RuToORu7zZmXAjr6D3CN73K1SIgkce8R_j4&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 69,
    slug: "the-ten-commandments-1956",
    title: "The Ten Commandments",
    year: 1956,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A grand biblical epic with enormous scale and classic Hollywood craft.",
    editorialRecommendation: "A grand biblical epic with enormous scale and classic Hollywood craft.",
    cast: [
      "Charlton Heston",
      "Yul Brynner",
      "Anne Baxter",
      "Edward G. Robinson",
      "Yvonne De Carlo"
    ],
    director: "Cecil B. DeMille",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHpHsaYUnet3VlDwOEL43lDyvkLq9KYUQJcjoJ9S2Geg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 70,
    slug: "ben-hur-1959",
    title: "Ben-Hur",
    year: 1959,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A sweeping historical-biblical epic about faith, revenge and forgiveness.",
    editorialRecommendation: "A sweeping historical-biblical epic about faith, revenge and forgiveness.",
    cast: [
      "Charlton Heston",
      "Stephen Boyd",
      "Jack Hawkins",
      "Haya Harareet"
    ],
    director: "William Wyler",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/commons/2/27/Ben_Hur_1959_film_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 71,
    slug: "the-prince-of-egypt-1998",
    title: "The Prince of Egypt",
    year: 1998,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "Beautifully animated musical storytelling inspired by the Exodus narrative.",
    editorialRecommendation: "Beautifully animated musical storytelling inspired by the Exodus narrative.",
    cast: [
      "Val Kilmer",
      "Ralph Fiennes",
      "Michelle Pfeiffer",
      "Sandra Bullock",
      "Jeff Goldblum",
      "Patrick Stewart"
    ],
    director: "Brenda Chapman, Steve Hickner, Simon Wells",
    rating: 7.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Twt-58ZHTLu0MbYnkmiTiIm3M6AcWVpFFijIrsxrogXSXQ6liSwCB9N0&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 72,
    slug: "mahabharat-animated-2013",
    title: "Mahabharat (animated)",
    year: 2013,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Hindi",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "An accessible animated introduction to the Indian epic.",
    editorialRecommendation: "An accessible animated introduction to the Indian epic.",
    cast: [
      "Amitabh Bachchan",
      "Ajay Devgn",
      "Sunny Deol",
      "Anil Kapoor",
      "Vidya Balan",
      "Manoj Bajpayee",
      "Jackie Shroff",
      "Arshad Warsi"
    ],
    director: "Amaan Khan, Ashish R. Mohan",
    rating: 5.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/6/6c/Mahabharat_3d.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 73,
    slug: "ramayana-the-legend-of-prince-rama-1993",
    title: "Ramayana: The Legend of Prince Rama",
    year: 1993,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Hindi",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A respected animated retelling of the Ramayana.",
    editorialRecommendation: "A respected animated retelling of the Ramayana.",
    cast: [
      "Arun Govil"
    ],
    director: "Yugo Sako, Koichi Sasaki, Ram Mohan",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0dhsZWevKSF6kPOD-p861Lc4JQpF9HJ9ZpAHOpXBGvQkSWgTKd7Bwp1g&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 74,
    slug: "baahubali-the-beginning-2015",
    title: "Baahubali: The Beginning",
    year: 2015,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Telugu",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A fantasy epic drawing on mythic storytelling traditions.",
    editorialRecommendation: "A fantasy epic drawing on mythic storytelling traditions.",
    cast: [
      "Prabhas",
      "Rana Daggubati",
      "Anushka Shetty",
      "Tamannaah Bhatia",
      "Ramya Krishnan",
      "Sathyaraj",
      "Nassar"
    ],
    director: "S. S. Rajamouli",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkiTme3-ZXfOGYkfU7dO256BfUimt2rBLNL6Ku5dGp1yG7WKibC0w_mog&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 75,
    slug: "baahubali-2-the-conclusion-2017",
    title: "Baahubali 2: The Conclusion",
    year: 2017,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Telugu",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films",
      "Telugu Movies"
    ],
    plot: "A large-scale continuation with memorable spectacle.",
    editorialRecommendation: "A large-scale continuation with memorable spectacle.",
    cast: [
      "Prabhas",
      "Rana Daggubati",
      "Anushka Shetty",
      "Tamannaah Bhatia",
      "Ramya Krishnan",
      "Sathyaraj",
      "Nassar"
    ],
    director: "S. S. Rajamouli",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYkYNAJfUPMSnktdgJ5LvAk_ZKOnOZqXqM-CIvK2JTW4KiC7CX1_2yEipn&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 76,
    slug: "kantara-2022",
    title: "Kantara",
    year: 2022,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Kannada",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A contemporary story shaped by regional folklore and ritual traditions.",
    editorialRecommendation: "A contemporary story shaped by regional folklore and ritual traditions.",
    cast: [
      "Rishab Shetty",
      "Sapthami Gowda",
      "Kishore",
      "Achyuth Kumar",
      "Pramod Shetty"
    ],
    director: "Rishab Shetty",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFAysHsWM4hhPBvZcrJNOBFmUk2D9hPgrd_mA8dhKWwA&s",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 77,
    slug: "tumbbad-2018",
    title: "Tumbbad",
    year: 2018,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "Hindi",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A visually distinctive folk-horror fantasy about greed and a mythical entity.",
    editorialRecommendation: "A visually distinctive folk-horror fantasy about greed and a mythical entity.",
    cast: [
      "Sohum Shah",
      "Jyoti Malshe",
      "Anita Date",
      "Deepak Damle"
    ],
    director: "Rahi Anil Barve, Anand Gandhi, Adesh Prasad",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbVvxBQqerFNzlhMadlZKGBYCvHs7nJKOeZamvqLqBdwBrUPJXt3OuqWk&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 78,
    slug: "the-mahabharata-peter-brook-1989",
    title: "The Mahabharata (Peter Brook)",
    year: 1989,
    type: "movie",
    genres: [
      "Mythology"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Atmospheric"
    ],
    categories: [
      "Mythological Films"
    ],
    plot: "A thoughtful, stage-derived international adaptation of the epic.",
    editorialRecommendation: "A thoughtful, stage-derived international adaptation of the epic.",
    cast: [
      "Robert Langton Lloyd",
      "Andrzej Seweryn",
      "Mallika Sarabhai",
      "Bruce Myers",
      "Vittorio Mezzogiorno"
    ],
    director: "Peter Brook",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/7/70/TheMahabarata1989.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 79,
    slug: "before-sunrise-1995",
    title: "Before Sunrise",
    year: 1995,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "English",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "A beautifully observed conversation-led romance.",
    editorialRecommendation: "A beautifully observed conversation-led romance.",
    cast: [
      "Ethan Hawke",
      "Julie Delpy"
    ],
    director: "Richard Linklater",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9rCKIIMSWgOz37gCiu_hw-BpU3OPG7GgN6jz1rXgudW1N8BDO11K6IhYi&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 80,
    slug: "before-sunset-2004",
    title: "Before Sunset",
    year: 2004,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "English",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "A mature, emotionally precise continuation.",
    editorialRecommendation: "A mature, emotionally precise continuation.",
    cast: [
      "Ethan Hawke",
      "Julie Delpy"
    ],
    director: "Richard Linklater",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ1IfyyACchbNlH937DxR1oX-yM4zZQVTTu5F8mKc51WLzvR15pbCRlNFL&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 81,
    slug: "pride-prejudice-2005",
    title: "Pride & Prejudice",
    year: 2005,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "English",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "A charming adaptation with excellent chemistry and period detail.",
    editorialRecommendation: "A charming adaptation with excellent chemistry and period detail.",
    cast: [
      "Keira Knightley",
      "Matthew Macfadyen",
      "Brenda Blethyn",
      "Donald Sutherland",
      "Judi Dench"
    ],
    director: "Joe Wright",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://i0.wp.com/janeaustensworld.com/wp-content/uploads/2025/04/screen-shot-2025-04-25-at-8.24.20-am.png?resize=500%2C737&ssl=1",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 82,
    slug: "eternal-sunshine-of-the-spotless-mind-2004",
    title: "Eternal Sunshine of the Spotless Mind",
    year: 2004,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "English",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "An inventive, bittersweet story about memory and relationships.",
    editorialRecommendation: "An inventive, bittersweet story about memory and relationships.",
    cast: [
      "Jim Carrey",
      "Kate Winslet",
      "Kirsten Dunst",
      "Mark Ruffalo",
      "Elijah Wood",
      "Tom Wilkinson"
    ],
    director: "Michel Gondry",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc9pX6R4Vtg6Ei4l_-iVmLHSFFYw6hBCLvUzfWgzWRkoyaR60fDG1oxLlA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 83,
    slug: "in-the-mood-for-love-2000",
    title: "In the Mood for Love",
    year: 2000,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "Cantonese",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "A visually exquisite portrait of longing and restraint.",
    editorialRecommendation: "A visually exquisite portrait of longing and restraint.",
    cast: [
      "Tony Leung",
      "Maggie Cheung"
    ],
    director: "Wong Kar-wai",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/238/2025/06/24163318/ITMFL25_Poster_Janus_tp-scaled.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 84,
    slug: "the-notebook-2004",
    title: "The Notebook",
    year: 2004,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "English",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films"
    ],
    plot: "A sweeping, sentimental love story.",
    editorialRecommendation: "A sweeping, sentimental love story.",
    cast: [
      "Ryan Gosling",
      "Rachel McAdams",
      "James Garner",
      "Gena Rowlands"
    ],
    director: "Nick Cassavetes",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV2wm91KB3LmyEO8ki21Uf078evPkjH0WZWZjbh-OucuZ8rDRlxf2jaMI&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 85,
    slug: "amélie-2001",
    title: "Amélie",
    year: 2001,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "French",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films",
      "French Movies"
    ],
    plot: "A whimsical French romance about kindness and connection.",
    editorialRecommendation: "A whimsical French romance about kindness and connection.",
    cast: [
      "Audrey Tautou",
      "Mathieu Kassovitz",
      "Rufus",
      "Yolande Moreau",
      "Dominique Pinon"
    ],
    director: "Jean-Pierre Jeunet",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BOTNmYzY0MWQtZGZmNy00Y2Y4LWFmMDQtMTZjYTdiYzEwZGQ2XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 86,
    slug: "sita-ramam-2022",
    title: "Sita Ramam",
    year: 2022,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "Telugu",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films",
      "Telugu Movies"
    ],
    plot: "A lyrical Indian romantic drama told through letters and memory.",
    editorialRecommendation: "A lyrical Indian romantic drama told through letters and memory.",
    cast: [
      "Dulquer Salmaan",
      "Mrunal Thakur",
      "Rashmika Mandanna",
      "Sumanth"
    ],
    director: "Hanu Raghavapudi",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHrrCXUqsLfl2_R8KBMNkvhIqZjwfLbHfwAACI3jJJnA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 87,
    slug: "the-lunchbox-2013",
    title: "The Lunchbox",
    year: 2013,
    type: "movie",
    genres: [
      "Romance"
    ],
    language: "Hindi",
    mood: [
      "Romantic",
      "Emotional"
    ],
    categories: [
      "Romance Films",
      "Indian Movies"
    ],
    plot: "A gentle connection forms through an unusual lunch delivery mix-up.",
    editorialRecommendation: "A gentle connection forms through an unusual lunch delivery mix-up.",
    cast: [
      "Irrfan Khan",
      "Nimrat Kaur",
      "Nawazuddin Siddiqui"
    ],
    director: "Ritesh Batra",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaVSg5dTiGaECYdcfYfKdQ581dOixT98SK9gdcokG3jtpZHBp5RkbhodI&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 88,
    slug: "gandhi-1982",
    title: "Gandhi",
    year: 1982,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A large-scale portrait of the leader and India's independence movement.",
    editorialRecommendation: "A large-scale portrait of the leader and India's independence movement.",
    cast: [
      "Ben Kingsley",
      "Candice Bergen",
      "Edward Fox",
      "John Gielgud",
      "Rohini Hattangadi",
      "Roshan Seth"
    ],
    director: "Richard Attenborough",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNTg3ODhlZTEtM2Q3MC00YzMxLWJjN2YtOWUyMDIyYTlhYzM3XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 89,
    slug: "oppenheimer-2023",
    title: "Oppenheimer",
    year: 2023,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A complex portrait of scientific achievement and responsibility.",
    editorialRecommendation: "A complex portrait of scientific achievement and responsibility.",
    cast: [
      "Cillian Murphy",
      "Emily Blunt",
      "Matt Damon",
      "Robert Downey Jr.",
      "Florence Pugh",
      "Josh Hartnett"
    ],
    director: "Christopher Nolan",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw4Zeq_zJTfuRQBJCseEb452zNAkSnKyefmZZulw0egQ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 90,
    slug: "the-social-network-2010",
    title: "The Social Network",
    year: 2010,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A sharply written account of the creation of Facebook.",
    editorialRecommendation: "A sharply written account of the creation of Facebook.",
    cast: [
      "Jesse Eisenberg",
      "Andrew Garfield",
      "Justin Timberlake",
      "Armie Hammer",
      "Rooney Mara"
    ],
    director: "David Fincher",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 91,
    slug: "the-theory-of-everything-2014",
    title: "The Theory of Everything",
    year: 2014,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A personal portrait of physicist Stephen Hawking and his relationships.",
    editorialRecommendation: "A personal portrait of physicist Stephen Hawking and his relationships.",
    cast: [
      "Eddie Redmayne",
      "Felicity Jones",
      "Charlie Cox",
      "Emily Watson",
      "David Thewlis"
    ],
    director: "James Marsh",
    rating: 7.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTAwMTU4MDA3NDNeQTJeQWpwZ15BbWU4MDk4NTMxNTIx._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 92,
    slug: "the-pianist-2002",
    title: "The Pianist",
    year: 2002,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A moving survival story based on musician Władysław Szpilman's memoir.",
    editorialRecommendation: "A moving survival story based on musician Władysław Szpilman's memoir.",
    cast: [
      "Adrien Brody",
      "Thomas Kretschmann",
      "Frank Finlay",
      "Emilia Fox"
    ],
    director: "Roman Polanski",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjEwNmEwYjgtNTk3ZC00NjljLTg5ZDctZTY3ZGQwZjRkZmQxXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 93,
    slug: "12th-fail-2023",
    title: "12th Fail",
    year: 2023,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "Hindi",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films",
      "Indian Movies"
    ],
    plot: "An inspiring Indian story about persistence and public-service ambitions.",
    editorialRecommendation: "An inspiring Indian story about persistence and public-service ambitions.",
    cast: [
      "Vikrant Massey",
      "Medha Shankar",
      "Anant V Joshi",
      "Anshumaan Pushkar",
      "Priyanshu Chatterjee"
    ],
    director: "Vidhu Vinod Chopra",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkTMUXGbny8ZjxH784XqVDOvjv56_J0cj-41LGMY-ibdybVT1fREXRKIV5&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 94,
    slug: "dangal-2016",
    title: "Dangal",
    year: 2016,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "Hindi",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films",
      "Indian Movies"
    ],
    plot: "A sports biography about a wrestling coach and his daughters.",
    editorialRecommendation: "A sports biography about a wrestling coach and his daughters.",
    cast: [
      "Aamir Khan",
      "Fatima Sana Shaikh",
      "Sanya Malhotra",
      "Sakshi Tanwar",
      "Zaira Wasim",
      "Suhani Bhatnagar"
    ],
    director: "Nitesh Tiwari",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 95,
    slug: "hidden-figures-2016",
    title: "Hidden Figures",
    year: 2016,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "The overlooked contributions of Black women mathematicians at NASA.",
    editorialRecommendation: "The overlooked contributions of Black women mathematicians at NASA.",
    cast: [
      "Taraji P. Henson",
      "Octavia Spencer",
      "Janelle Monáe",
      "Kevin Costner",
      "Kirsten Dunst",
      "Jim Parsons",
      "Mahershala Ali"
    ],
    director: "Theodore Melfi",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpVCtoEnpaql-8jZ6BCzoUEdS7H3YwlyeYv0Kr1K6Fiw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 96,
    slug: "the-kings-speech-2010",
    title: "The King's Speech",
    year: 2010,
    type: "movie",
    genres: [
      "Biography"
    ],
    language: "English",
    mood: [
      "Inspiring",
      "Emotional"
    ],
    categories: [
      "Biographical Films"
    ],
    plot: "A moving account of King George VI working to overcome a speech impediment.",
    editorialRecommendation: "A moving account of King George VI working to overcome a speech impediment.",
    cast: [
      "Colin Firth",
      "Geoffrey Rush",
      "Helena Bonham Carter",
      "Guy Pearce",
      "Timothy Spall",
      "Michael Gambon"
    ],
    director: "Tom Hooper",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMzU5MjEwMTg2Nl5BMl5BanBnXkFtZTcwNzM3MTYxNA@@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 97,
    slug: "the-red-balloon-1956",
    title: "The Red Balloon",
    year: 1956,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A poetic, nearly wordless Paris-set story.",
    editorialRecommendation: "A poetic, nearly wordless Paris-set story.",
    cast: [
      "Pascal Lamorisse",
      "Sabine Lamorisse"
    ],
    director: "Albert Lamorisse",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BN2VmNGVkNGYtM2U4OC00Yjk1LWJlOTctYjM5YWJjZjY1NzMyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 98,
    slug: "la-jetée-1962",
    title: "La Jetée",
    year: 1962,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A landmark science-fiction short told largely through still photographs.",
    editorialRecommendation: "A landmark science-fiction short told largely through still photographs.",
    cast: [
      "Hélène Chatelain",
      "Davos Hanich",
      "Jacques Ledoux",
      "Jean Négroni"
    ],
    director: "Chris Marker",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEv-sIw2jUbIzclkbxq6tD2yMMthotNAERf_v7WdtFPg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 99,
    slug: "the-lunch-date-1989",
    title: "The Lunch Date",
    year: 1989,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A compact, clever story about assumptions and class.",
    editorialRecommendation: "A compact, clever story about assumptions and class.",
    cast: [
      "Danny Aiello",
      "Louise Smith"
    ],
    director: "Adam Davidson",
    rating: 7.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwJMHUJ8jMhDAAbS4h5psLROyLP0GoVtzscw9sPOZ4XQ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 100,
    slug: "neighbours-1952",
    title: "Neighbours",
    year: 1952,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A short anti-war allegory using inventive stop-motion.",
    editorialRecommendation: "A short anti-war allegory using inventive stop-motion.",
    cast: [
      "Jean-Paul Ladouceur",
      "Grant Munro"
    ],
    director: "Norman McLaren",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ-Zg-5djS2Ve8e0Oyk9yjhCxFripyxAnp_J27QaJ3fw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 101,
    slug: "paperman-2012",
    title: "Paperman",
    year: 2012,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A charming black-and-white animated romance.",
    editorialRecommendation: "A charming black-and-white animated romance.",
    cast: [
      "Wordless animated short, no voice cast"
    ],
    director: "John Kahrs",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://resizing.flixster.com/cz38LWCrYvbjB0W61074i2o3QOo=/fit-in/352x330/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9558656_v_v12_af.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 102,
    slug: "bao-2018",
    title: "Bao",
    year: 2018,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A tender Pixar short about parenthood and letting go.",
    editorialRecommendation: "A tender Pixar short about parenthood and letting go.",
    cast: [
      "Near-wordless Pixar short, no major voice cast"
    ],
    director: "Domee Shi",
    rating: 7.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqsbWuReiCfXswa3AC2eCyrsMDC-DYJ5s9QdeukWh7rYghhJNBbm6bUdA2&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 103,
    slug: "the-wrong-trousers-1993",
    title: "The Wrong Trousers",
    year: 1993,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A witty, technically brilliant Wallace & Gromit adventure.",
    editorialRecommendation: "A witty, technically brilliant Wallace & Gromit adventure.",
    cast: [
      "Peter Sallis"
    ],
    director: "Nick Park",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv3TEjKx___Tl_kLRaBV3VEZk1TeNgmYSmOLrE75fxoOHNAJDIJNHu35o&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 104,
    slug: "the-big-shave-1967",
    title: "The Big Shave",
    year: 1967,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A brief experimental film with a provocative message.",
    editorialRecommendation: "A brief experimental film with a provocative message.",
    cast: [
      "Peter Bernuth"
    ],
    director: "Martin Scorsese",
    rating: 6.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTioy_U8bCrmptKwGwsIy61pod70nIR01WX1BlmABM5_w&s",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 105,
    slug: "world-of-tomorrow-2015",
    title: "World of Tomorrow",
    year: 2015,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "An imaginative animated meditation on memory and the future.",
    editorialRecommendation: "An imaginative animated meditation on memory and the future.",
    cast: [
      "Julia Pott",
      "Winona Mae"
    ],
    director: "Don Hertzfeldt",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz3Xd-gl_hbeFZ5FqTk2Nod17a-w-eo-OcrmUBQ3CwbN2AeE0byliqHJU&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 106,
    slug: "the-silent-child-2017",
    title: "The Silent Child",
    year: 2017,
    type: "short",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Short Films"
    ],
    plot: "A moving short about a deaf child and communication.",
    editorialRecommendation: "A moving short about a deaf child and communication.",
    cast: [
      "Rachel Shenton",
      "Maisie Sly",
      "Rachel Fielding"
    ],
    director: "Chris Overton",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShYMfohDoYOZMQEP2jnDPfyJqeKis6acW78abSe4D-m3PbR0Z8x1WjNhzn&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 107,
    slug: "avengers-endgame-2019",
    title: "Avengers: Endgame",
    year: 2019,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A huge emotional payoff to a decade of interconnected storytelling.",
    editorialRecommendation: "A huge emotional payoff to a decade of interconnected storytelling.",
    cast: [
      "Robert Downey Jr.",
      "Chris Evans",
      "Mark Ruffalo",
      "Chris Hemsworth",
      "Scarlett Johansson",
      "Jeremy Renner",
      "Brie Larson"
    ],
    director: "Anthony Russo, Joe Russo",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 108,
    slug: "avengers-infinity-war-2018",
    title: "Avengers: Infinity War",
    year: 2018,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A large ensemble film with strong momentum and stakes.",
    editorialRecommendation: "A large ensemble film with strong momentum and stakes.",
    cast: [
      "Robert Downey Jr.",
      "Chris Hemsworth",
      "Mark Ruffalo",
      "Chris Evans",
      "Josh Brolin",
      "Zoe Saldaña",
      "Chris Pratt"
    ],
    director: "Anthony Russo, Joe Russo",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM9TbxAf-nQ_7WcBLbZSXfAIYi9fwMZ9WJ9-vpFqcXAlEiVrbhlv9gRchN&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 109,
    slug: "spider-man-no-way-home-2021",
    title: "Spider-Man: No Way Home",
    year: 2021,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A crowd-pleasing Spider-Man story about responsibility and identity.",
    editorialRecommendation: "A crowd-pleasing Spider-Man story about responsibility and identity.",
    cast: [
      "Tom Holland",
      "Zendaya",
      "Benedict Cumberbatch",
      "Jacob Batalon",
      "Willem Dafoe",
      "Alfred Molina",
      "Andrew Garfield",
      "Tobey Maguire"
    ],
    director: "Jon Watts",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-qCuUdJwKIB0236e08IglUy6mJ_9tLXMyQlt-Mv_OwzCZWd9YvQcASzA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 110,
    slug: "iron-man-2008",
    title: "Iron Man",
    year: 2008,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "The film that launched the modern Marvel Cinematic Universe.",
    editorialRecommendation: "The film that launched the modern Marvel Cinematic Universe.",
    cast: [
      "Robert Downey Jr.",
      "Gwyneth Paltrow",
      "Jeff Bridges",
      "Terrence Howard"
    ],
    director: "Jon Favreau",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 111,
    slug: "guardians-of-the-galaxy-2014",
    title: "Guardians of the Galaxy",
    year: 2014,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A funny, colourful space adventure with a memorable soundtrack.",
    editorialRecommendation: "A funny, colourful space adventure with a memorable soundtrack.",
    cast: [
      "Chris Pratt",
      "Zoe Saldaña",
      "Dave Bautista",
      "Vin Diesel",
      "Bradley Cooper"
    ],
    director: "James Gunn",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd8YXVJ2xoQTMH5gip_rebUSPTo5OIgnDjvpQ5RZ1kybJSgP3M8H1_9mo7&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 112,
    slug: "black-panther-2018",
    title: "Black Panther",
    year: 2018,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A culturally significant superhero film with rich world-building.",
    editorialRecommendation: "A culturally significant superhero film with rich world-building.",
    cast: [
      "Chadwick Boseman",
      "Michael B. Jordan",
      "Lupita Nyong'o",
      "Danai Gurira",
      "Letitia Wright"
    ],
    director: "Ryan Coogler",
    rating: 7.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlQONaKiRahM6bCXwmfvkALH8cXsmhAJkcJC_88p-1dAw2UaFT5uLZsy8&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 113,
    slug: "captain-america-the-winter-soldier-2014",
    title: "Captain America: The Winter Soldier",
    year: 2014,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A sharp conspiracy thriller within the superhero genre.",
    editorialRecommendation: "A sharp conspiracy thriller within the superhero genre.",
    cast: [
      "Chris Evans",
      "Scarlett Johansson",
      "Sebastian Stan",
      "Anthony Mackie",
      "Samuel L. Jackson",
      "Robert Redford"
    ],
    director: "Anthony Russo, Joe Russo",
    rating: 7.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zkALDpnkXvmNX8ko8scL_JWWTBkDULMnd6iCsdWtGQ&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 114,
    slug: "thor-ragnarok-2017",
    title: "Thor: Ragnarok",
    year: 2017,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A playful, visually bold reinvention of the Thor films.",
    editorialRecommendation: "A playful, visually bold reinvention of the Thor films.",
    cast: [
      "Chris Hemsworth",
      "Tom Hiddleston",
      "Cate Blanchett",
      "Mark Ruffalo",
      "Tessa Thompson",
      "Jeff Goldblum"
    ],
    director: "Taika Waititi",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKNlJRo_76_xvTlc_hGnksy48BnKQ1Dx2-xDbipCgQyb7nLmD6noOu7xzf&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 115,
    slug: "x-men-days-of-future-past-2014",
    title: "X-Men: Days of Future Past",
    year: 2014,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A strong ensemble story combining two generations of characters.",
    editorialRecommendation: "A strong ensemble story combining two generations of characters.",
    cast: [
      "Hugh Jackman",
      "James McAvoy",
      "Michael Fassbender",
      "Jennifer Lawrence",
      "Patrick Stewart",
      "Ian McKellen"
    ],
    director: "Bryan Singer",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9cKEmzgpaSOomD81uOh-V7LeqQghcCZx8dQP1MlxoXPa_Cyge85KP93E&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 116,
    slug: "logan-2017",
    title: "Logan",
    year: 2017,
    type: "movie",
    genres: [
      "Superhero"
    ],
    language: "English",
    mood: [
      "Adventurous",
      "Light-hearted"
    ],
    categories: [
      "Marvel Films"
    ],
    plot: "A reflective superhero western; mature themes and strong language.",
    editorialRecommendation: "A reflective superhero western; mature themes and strong language.",
    cast: [
      "Hugh Jackman",
      "Patrick Stewart",
      "Dafne Keen",
      "Boyd Holbrook"
    ],
    director: "James Mangold",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWTt6RAOJffoYgVwBovreR-8ctDfpYxGpm7SN41hG7G8cDQ1LeJEAM1h4&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 117,
    slug: "walle-2008",
    title: "WALL·E",
    year: 2008,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A near-wordless first half and heartfelt environmental science-fiction.",
    editorialRecommendation: "A near-wordless first half and heartfelt environmental science-fiction.",
    cast: [
      "Ben Burtt",
      "Elissa Knight",
      "Jeff Garlin",
      "Fred Willard",
      "Sigourney Weaver"
    ],
    director: "Andrew Stanton",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 118,
    slug: "toy-story-1995",
    title: "Toy Story",
    year: 1995,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A landmark computer-animated film about friendship and change.",
    editorialRecommendation: "A landmark computer-animated film about friendship and change.",
    cast: [
      "Tom Hanks",
      "Tim Allen",
      "Don Rickles",
      "Jim Varney",
      "Wallace Shawn"
    ],
    director: "John Lasseter",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZTA3OWVjOWItNjE1NS00NzZiLWE1MjgtZDZhMWI1ZTlkNzYwXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 119,
    slug: "inside-out-2015",
    title: "Inside Out",
    year: 2015,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A clever, accessible exploration of emotions and growing up.",
    editorialRecommendation: "A clever, accessible exploration of emotions and growing up.",
    cast: [
      "Amy Poehler",
      "Phyllis Smith",
      "Bill Hader",
      "Lewis Black",
      "Mindy Kaling"
    ],
    director: "Pete Docter",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/0/0a/Inside_Out_%282015_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 120,
    slug: "up-2009",
    title: "Up",
    year: 2009,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "An adventure with a memorable emotional opening and warm humour.",
    editorialRecommendation: "An adventure with a memorable emotional opening and warm humour.",
    cast: [
      "Ed Asner",
      "Christopher Plummer",
      "Jordan Nagai",
      "Bob Peterson"
    ],
    director: "Pete Docter, Bob Peterson",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/0/05/Up_%282009_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 121,
    slug: "finding-nemo-2003",
    title: "Finding Nemo",
    year: 2003,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A colourful ocean adventure about family and courage.",
    editorialRecommendation: "A colourful ocean adventure about family and courage.",
    cast: [
      "Albert Brooks",
      "Ellen DeGeneres",
      "Alexander Gould",
      "Willem Dafoe"
    ],
    director: "Andrew Stanton",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfW1RgnhlHOkZri9hIWTbAMoxri74gm5Yhf5tezNVK9T-OT4m-B0mq4k-I&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 122,
    slug: "ratatouille-2007",
    title: "Ratatouille",
    year: 2007,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "An uplifting story about creativity and following a passion.",
    editorialRecommendation: "An uplifting story about creativity and following a passion.",
    cast: [
      "Patton Oswalt",
      "Ian Holm",
      "Lou Romano",
      "Brian Dennehy",
      "Peter O'Toole"
    ],
    director: "Brad Bird",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKEEIVC4-doWJubUkP1UT-iESD96EofzuS4GV0-toPQCL2HsLMURfAAtW2&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 123,
    slug: "monsters-inc-2001",
    title: "Monsters, Inc.",
    year: 2001,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A funny, inventive world built around an unlikely friendship.",
    editorialRecommendation: "A funny, inventive world built around an unlikely friendship.",
    cast: [
      "John Goodman",
      "Billy Crystal",
      "Mary Gibbs",
      "Steve Buscemi",
      "James Coburn",
      "Jennifer Tilly"
    ],
    director: "Pete Docter",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX2GR22DbVYPHeeCa6nh20C8dqGczIK1QeM4JzyemW3Q1FD3fzzlyy-NqY&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 124,
    slug: "the-incredibles-2004",
    title: "The Incredibles",
    year: 2004,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films",
      "Cartoon / Animated Films"
    ],
    plot: "A stylish family superhero adventure.",
    editorialRecommendation: "A stylish family superhero adventure.",
    cast: [
      "Craig T. Nelson",
      "Holly Hunter",
      "Samuel L. Jackson",
      "Jason Lee",
      "Sarah Vowell",
      "Spencer Fox"
    ],
    director: "Brad Bird",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpgciLlSmkIJrHyhTaUF7hLO9e6Q_3qRFJw77TXT1n-c8VVaIYNbm8PHyj&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 125,
    slug: "soul-2020",
    title: "Soul",
    year: 2020,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Pixar Films"
    ],
    plot: "A thoughtful animated film about purpose, music and everyday life.",
    editorialRecommendation: "A thoughtful animated film about purpose, music and everyday life.",
    cast: [
      "Jamie Foxx",
      "Tina Fey",
      "Graham Norton",
      "Rachel House",
      "Alice Braga"
    ],
    director: "Pete Docter, Kemp Powers",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7MGCfwmK_Eh4ShRYvSc4VWWsE00-vec5CnGfGH_cFz_-Zuzn6nDVGzXI&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 126,
    slug: "spider-man-into-the-spider-verse-2018",
    title: "Spider-Man: Into the Spider-Verse",
    year: 2018,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A visually groundbreaking superhero animation.",
    editorialRecommendation: "A visually groundbreaking superhero animation.",
    cast: [
      "Shameik Moore",
      "Jake Johnson",
      "Hailee Steinfeld",
      "Mahershala Ali",
      "Liev Schreiber",
      "Brian Tyree Henry",
      "Lily Tomlin"
    ],
    director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 127,
    slug: "spider-man-across-the-spider-verse-2023",
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "Ambitious animation and a multiverse-scale coming-of-age story.",
    editorialRecommendation: "Ambitious animation and a multiverse-scale coming-of-age story.",
    cast: [
      "Shameik Moore",
      "Hailee Steinfeld",
      "Brian Tyree Henry",
      "Oscar Isaac",
      "Issa Rae",
      "Jake Johnson",
      "Daniel Kaluuya"
    ],
    director: "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5MeDfexvd91Q6qBsN_t4yhFSzzkO-50oMZ2K7FXOKg7XrIux84A1DUbs&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 128,
    slug: "the-lion-king-1994",
    title: "The Lion King",
    year: 1994,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A classic animated coming-of-age tale with unforgettable music.",
    editorialRecommendation: "A classic animated coming-of-age tale with unforgettable music.",
    cast: [
      "Matthew Broderick",
      "Jeremy Irons",
      "James Earl Jones",
      "Jonathan Taylor Thomas",
      "Moira Kelly",
      "Nathan Lane",
      "Ernie Sabella"
    ],
    director: "Roger Allers, Rob Minkoff",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREk0XldZ3z8iHtiQ90XJV59DQMZZCqTAs2EPywcKeHKw&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 129,
    slug: "spirited-away-2001",
    title: "Spirited Away",
    year: 2001,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "Japanese",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A richly imaginative fantasy from Studio Ghibli.",
    editorialRecommendation: "A richly imaginative fantasy from Studio Ghibli.",
    cast: [
      "Rumi Hiiragi",
      "Miyu Irino",
      "Mari Natsuki",
      "Takashi Naito",
      "Daveigh Chase",
      "Jason Marsden",
      "Suzanne Pleshette"
    ],
    director: "Hayao Miyazaki",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSciG_cK7NWlKJ6YQrAeZ8oz6kw0mfb0vpTxKLSwfeYYgfhyZADYA6Pmrc&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 130,
    slug: "how-to-train-your-dragon-2010",
    title: "How to Train Your Dragon",
    year: 2010,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A heartfelt adventure about trust and understanding.",
    editorialRecommendation: "A heartfelt adventure about trust and understanding.",
    cast: [
      "Jay Baruchel",
      "Gerard Butler",
      "America Ferrera",
      "Craig Ferguson",
      "Jonah Hill",
      "Kristen Wiig",
      "T.J. Miller"
    ],
    director: "Chris Sanders, Dean DeBlois",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZOtTHAk2y7VzCfrIMQD1ddAqkDDtMzAjafaw-xxDIl0-daR9r6Rpz-84&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 131,
    slug: "the-iron-giant-1999",
    title: "The Iron Giant",
    year: 1999,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A moving story about friendship and choosing who you want to be.",
    editorialRecommendation: "A moving story about friendship and choosing who you want to be.",
    cast: [
      "Jennifer Aniston",
      "Harry Connick Jr.",
      "Vin Diesel",
      "Christopher McDonald",
      "Eli Marienthal"
    ],
    director: "Brad Bird",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVmDOzvbvPkC7mr6APvhd9EiSJRGmezqurwKSvQSRCM7yEoJGKMcF63FiI&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 132,
    slug: "shrek-2001",
    title: "Shrek",
    year: 2001,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A witty fairy-tale comedy that changed mainstream animation.",
    editorialRecommendation: "A witty fairy-tale comedy that changed mainstream animation.",
    cast: [
      "Mike Myers",
      "Eddie Murphy",
      "Cameron Diaz",
      "John Lithgow"
    ],
    director: "Andrew Adamson, Vicky Jenson",
    rating: 7.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5P3Csa1dXKr1LS0zQY-SGI5r3VuFH4Ecbiz6rDm6xCS4m_UiJGI-DR8iL&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 133,
    slug: "klaus-2019",
    title: "Klaus",
    year: 2019,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A beautifully animated origin story with warmth and humour.",
    editorialRecommendation: "A beautifully animated origin story with warmth and humour.",
    cast: [
      "Jason Schwartzman",
      "J.K. Simmons",
      "Rashida Jones",
      "Will Sasso",
      "Norm Macdonald",
      "Joan Cusack"
    ],
    director: "Sergio Pablos, Carlos Martínez López",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToqWHhy-I-q1rNxX_OY-b27afqIs_76iqfCJpEMeCcd_aPW4k6HoZd2jg&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 134,
    slug: "puss-in-boots-the-last-wish-2022",
    title: "Puss in Boots: The Last Wish",
    year: 2022,
    type: "animated",
    genres: [
      "Animation"
    ],
    language: "English",
    mood: [
      "Feel-good",
      "Light-hearted"
    ],
    categories: [
      "Cartoon / Animated Films"
    ],
    plot: "A visually inventive adventure with a surprisingly thoughtful theme.",
    editorialRecommendation: "A visually inventive adventure with a surprisingly thoughtful theme.",
    cast: [
      "Antonio Banderas",
      "Salma Hayek",
      "Harvey Guillén",
      "Florence Pugh",
      "Olivia Colman",
      "Ray Winstone",
      "Wagner Moura"
    ],
    director: "Joel Crawford, Januel Mercado",
    rating: 7.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf-kfX3Ctnxrg2xUe2RPHawQ_FHTpPp4rIZt2mvnomhjPHcMXDs-aC_ml5&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 135,
    slug: "breaking-bad-2008",
    title: "Breaking Bad",
    year: 2008,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A meticulously plotted character transformation and crime drama.",
    editorialRecommendation: "A meticulously plotted character transformation and crime drama.",
    cast: [
      "Bryan Cranston",
      "Aaron Paul",
      "Anna Gunn",
      "Dean Norris",
      "Bob Odenkirk",
      "Giancarlo Esposito"
    ],
    director: "Vince Gilligan",
    rating: 9.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc6PnQtamw8VRtdhtK0RtLBoDz6sw5XIRTMCmM1bvmyA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 136,
    slug: "planet-earth-ii-2016",
    title: "Planet Earth II",
    year: 2016,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "Spectacular natural-history filmmaking.",
    editorialRecommendation: "Spectacular natural-history filmmaking.",
    cast: [
      "David Attenborough"
    ],
    director: "Mike Gunton",
    rating: 9.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1ksZwywOyH7lINQG2pacSSRI4E7_Gpr7jnA0nRzwSgoA_2XBesP2GdzXG&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 137,
    slug: "the-wire-2002",
    title: "The Wire",
    year: 2002,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A deeply detailed portrait of institutions and urban life.",
    editorialRecommendation: "A deeply detailed portrait of institutions and urban life.",
    cast: [
      "Dominic West",
      "Idris Elba",
      "Michael K. Williams",
      "Wendell Pierce",
      "Lance Reddick",
      "Sonja Sohn"
    ],
    director: "David Simon",
    rating: 9.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpf-TBmeZ4hyiakgJmzqTkB7pgGzGCYpoD_SGjCkCsn0VcGqFav0nt0-4&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 138,
    slug: "the-sopranos-1999",
    title: "The Sopranos",
    year: 1999,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A landmark character study blending family drama and crime.",
    editorialRecommendation: "A landmark character study blending family drama and crime.",
    cast: [
      "James Gandolfini",
      "Edie Falco",
      "Lorraine Bracco",
      "Michael Imperioli",
      "Steven Van Zandt",
      "Tony Sirico"
    ],
    director: "David Chase",
    rating: 9.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLdU6aLvY3wketZXTovZbF8mIvG8bLODzjckvMVU9Saw_2bZPegMa4Rvyv&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 139,
    slug: "game-of-thrones-2011",
    title: "Game of Thrones",
    year: 2011,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A sprawling fantasy series with political intrigue; later seasons divide opinion.",
    editorialRecommendation: "A sprawling fantasy series with political intrigue; later seasons divide opinion.",
    cast: [
      "Emilia Clarke",
      "Kit Harington",
      "Peter Dinklage",
      "Lena Headey",
      "Sophie Turner",
      "Maisie Williams",
      "Nikolaj Coster-Waldau"
    ],
    director: "David Benioff, D. B. Weiss",
    rating: 9.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWSSCMVqhUrBgH1XvI0bupwZ1nWUoeDICP5wcAWTwd78x2ttiBjioE2aOv&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 140,
    slug: "sherlock-2010",
    title: "Sherlock",
    year: 2010,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A stylish modern detective adaptation.",
    editorialRecommendation: "A stylish modern detective adaptation.",
    cast: [
      "Benedict Cumberbatch",
      "Martin Freeman",
      "Una Stubbs",
      "Rupert Graves",
      "Andrew Scott",
      "Mark Gatiss"
    ],
    director: "Mark Gatiss, Steven Moffat",
    rating: 9.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjRhZDdjMDYtMTg5Yy00NGI4LWI3ZDgtYjNkNDc4MzJkNDRjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 141,
    slug: "better-call-saul-2015",
    title: "Better Call Saul",
    year: 2015,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A patient, beautifully written legal and crime character drama.",
    editorialRecommendation: "A patient, beautifully written legal and crime character drama.",
    cast: [
      "Bob Odenkirk",
      "Rhea Seehorn",
      "Jonathan Banks",
      "Michael McKean",
      "Giancarlo Esposito",
      "Patrick Fabian"
    ],
    director: "Vince Gilligan, Peter Gould",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTAxOTQ0MjUzMzJeQTJeQWpwZ15BbWU4MDY0NTAxNzMx._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 142,
    slug: "chernobyl-2019",
    title: "Chernobyl",
    year: 2019,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A gripping historical miniseries about a nuclear disaster.",
    editorialRecommendation: "A gripping historical miniseries about a nuclear disaster.",
    cast: [
      "Jared Harris",
      "Stellan Skarsgård",
      "Emily Watson",
      "Jessie Buckley"
    ],
    director: "Craig Mazin, Johan Renck",
    rating: 9.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNzU0OTI4YTQtNGQ1ZS00ZjA4LTg3MTMtZjkyZWNjN2RiZDJmXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 143,
    slug: "the-office-us-2005",
    title: "The Office (US)",
    year: 2005,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A hugely influential workplace mockumentary comedy.",
    editorialRecommendation: "A hugely influential workplace mockumentary comedy.",
    cast: [
      "Steve Carell",
      "Rainn Wilson",
      "John Krasinski",
      "Jenna Fischer",
      "B. J. Novak",
      "Ed Helms"
    ],
    director: "Greg Daniels",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZjQwYzBlYzUtZjhhOS00ZDQ0LWE0NzAtYTk4MjgzZTNkZWEzXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 144,
    slug: "succession-2018",
    title: "Succession",
    year: 2018,
    type: "tv",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "TV Shows"
    ],
    plot: "A sharp family-and-business power drama.",
    editorialRecommendation: "A sharp family-and-business power drama.",
    cast: [
      "Brian Cox",
      "Jeremy Strong",
      "Sarah Snook",
      "Kieran Culkin",
      "Alan Ruck",
      "Matthew Macfadyen",
      "Nicholas Braun"
    ],
    director: "Jesse Armstrong",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BYTY4YTVkY2QtMjRmOS00YzliLWIxOWQtMTdkOTVkN2UzODNmXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 145,
    slug: "the-last-of-us-2023",
    title: "The Last of Us",
    year: 2023,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A character-driven post-apocalyptic adaptation; intense themes.",
    editorialRecommendation: "A character-driven post-apocalyptic adaptation; intense themes.",
    cast: [
      "Pedro Pascal",
      "Bella Ramsey",
      "Anna Torv",
      "Gabriel Luna",
      "Nick Offerman",
      "Melanie Lynskey"
    ],
    director: "Craig Mazin, Neil Druckmann",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjS7-Tw93qxRNfhLSxwunpAZkxo3edtrjjC_Wg_-glrEyOUnHcf9KyzZE&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 146,
    slug: "dark-2017",
    title: "Dark",
    year: 2017,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "German",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A complex German mystery about time, family and consequence.",
    editorialRecommendation: "A complex German mystery about time, family and consequence.",
    cast: [
      "Louis Hofmann",
      "Lisa Vicari",
      "Oliver Masucci",
      "Jördis Triebel",
      "Maja Schöne"
    ],
    director: "Baran bo Odar, Jantje Friese",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTUzNjQ2MTY5NV5BMl5BanBnXkFtZTgwOTAzNTQxNDM@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 147,
    slug: "stranger-things-2016",
    title: "Stranger Things",
    year: 2016,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A nostalgic science-fiction mystery with a strong ensemble.",
    editorialRecommendation: "A nostalgic science-fiction mystery with a strong ensemble.",
    cast: [
      "Millie Bobby Brown",
      "Finn Wolfhard",
      "Winona Ryder",
      "David Harbour",
      "Gaten Matarazzo",
      "Caleb McLaughlin",
      "Noah Schnapp"
    ],
    director: "Matt Duffer, Ross Duffer",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjEzMDAxOTUyMV5BMl5BanBnXkFtZTgwNzAxMzYzOTE@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 148,
    slug: "the-queens-gambit-2020",
    title: "The Queen's Gambit",
    year: 2020,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A stylish miniseries about chess, ambition and personal growth.",
    editorialRecommendation: "A stylish miniseries about chess, ambition and personal growth.",
    cast: [
      "Anya Taylor-Joy",
      "Bill Camp",
      "Marielle Heller",
      "Thomas Brodie-Sangster",
      "Harry Melling",
      "Moses Ingram"
    ],
    director: "Scott Frank, Allan Scott",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMmRlNjQxNWQtMjk1OS00N2QxLTk0YWQtMzRhYjY5YTFhNjMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 149,
    slug: "panchayat-2020",
    title: "Panchayat",
    year: 2020,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "Hindi",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A warm Indian comedy-drama about village administration and relationships.",
    editorialRecommendation: "A warm Indian comedy-drama about village administration and relationships.",
    cast: [
      "Jitendra Kumar",
      "Neena Gupta",
      "Raghubir Yadav",
      "Faisal Malik",
      "Chandan Roy",
      "Sanvikaa"
    ],
    director: "Deepak Kumar Mishra",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNjMwYWMxNjYtY2I2NC00OWE0LTg4MmQtMmI5ZGI2NzU4ODhiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 150,
    slug: "scam-1992-2020",
    title: "Scam 1992",
    year: 2020,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "Hindi",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A compelling Indian financial-crime drama based on real events.",
    editorialRecommendation: "A compelling Indian financial-crime drama based on real events.",
    cast: [
      "Pratik Gandhi",
      "Shreya Dhanwanthary",
      "Hemant Kher",
      "Anant Mahadevan",
      "Satish Kaushik"
    ],
    director: "Hansal Mehta, Jai Mehta",
    rating: 9.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNGRkOTVjODgtNTBmZS00MDQ3LWE3ZjQtM2ZiNDQ3OWJkMjM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 151,
    slug: "the-family-man-2019",
    title: "The Family Man",
    year: 2019,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "Hindi",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "An Indian spy-action series balancing work and family life.",
    editorialRecommendation: "An Indian spy-action series balancing work and family life.",
    cast: [
      "Manoj Bajpayee",
      "Priyamani",
      "Sharib Hashmi",
      "Shreya Dhanwanthary",
      "Neeraj Madhav"
    ],
    director: "Raj Nidimoru, Krishna D.K.",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZjM3YTczOWQtNjkzNi00ZTRlLThkZWEtZjgwZGVmODhkMDU3XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 152,
    slug: "fleabag-2016",
    title: "Fleabag",
    year: 2016,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A sharply written comedy-drama with a distinctive voice.",
    editorialRecommendation: "A sharply written comedy-drama with a distinctive voice.",
    cast: [
      "Phoebe Waller-Bridge",
      "Sian Clifford",
      "Olivia Colman",
      "Bill Paterson",
      "Hugh Skinner",
      "Andrew Scott"
    ],
    director: "Phoebe Waller-Bridge, Harry Bradbeer",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjA4MzU5NzQxNV5BMl5BanBnXkFtZTgwOTg3MDA5NzM@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 153,
    slug: "mindhunter-2017",
    title: "Mindhunter",
    year: 2017,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "A measured crime series about the early study of serial offenders.",
    editorialRecommendation: "A measured crime series about the early study of serial offenders.",
    cast: [
      "Jonathan Groff",
      "Holt McCallany",
      "Anna Torv",
      "Cameron Britton",
      "Hannah Gross"
    ],
    director: "Joe Penhall, David Fincher",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStmAwnuXzji3Bjmnc6R0asuRXBGnlCuf5L_xFJyMfXZIELMlwiLCJliUc&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 154,
    slug: "the-bear-2022",
    title: "The Bear",
    year: 2022,
    type: "streaming",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Suspenseful"
    ],
    categories: [
      "Streaming / Web Series"
    ],
    plot: "An intense, fast-paced workplace drama set in a restaurant.",
    editorialRecommendation: "An intense, fast-paced workplace drama set in a restaurant.",
    cast: [
      "Jeremy Allen White",
      "Ebon Moss-Bachrach",
      "Ayo Edebiri",
      "Lionel Boyce",
      "Liza Colón-Zayas",
      "Abby Elliott"
    ],
    director: "Christopher Storer",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMjk2NWI5OTctODcwYy00NGRmLWFmN2YtOTZiNzFiYjVlODBkXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 155,
    slug: "nayakan-1987",
    title: "Nayakan",
    year: 1987,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Tamil",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies"
    ],
    plot: "A landmark Tamil crime saga with a powerful central performance.",
    editorialRecommendation: "A landmark Tamil crime saga with a powerful central performance.",
    cast: [
      "Kamal Haasan",
      "Saranya",
      "Nassar",
      "Delhi Ganesh",
      "Janagaraj",
      "Karthika"
    ],
    director: "Mani Ratnam",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNDgyNDFhMTgtM2Y5YS00MTczLWJmODktNTAzZGIyYWNjYmFjXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 156,
    slug: "anbe-sivam-2003",
    title: "Anbe Sivam",
    year: 2003,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Tamil",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies"
    ],
    plot: "A philosophical road movie about compassion and humanity.",
    editorialRecommendation: "A philosophical road movie about compassion and humanity.",
    cast: [
      "Kamal Haasan",
      "R. Madhavan",
      "Kiran Rathod",
      "Nassar"
    ],
    director: "Sundar C.",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNDAxNWM0NmMtOTE0YS00M2I0LTkwNjItNWY2N2VmNzJiZTdmXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 157,
    slug: "3-idiots-2009",
    title: "3 Idiots",
    year: 2009,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Hindi",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies"
    ],
    plot: "A hugely popular comedy-drama about education and friendship.",
    editorialRecommendation: "A hugely popular comedy-drama about education and friendship.",
    cast: [
      "Aamir Khan",
      "R. Madhavan",
      "Sharman Joshi",
      "Kareena Kapoor",
      "Boman Irani",
      "Omi Vaidya"
    ],
    director: "Rajkumar Hirani",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 158,
    slug: "pather-panchali-1955",
    title: "Pather Panchali",
    year: 1955,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bengali",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies"
    ],
    plot: "A foundational work of Indian realist cinema.",
    editorialRecommendation: "A foundational work of Indian realist cinema.",
    cast: [
      "Subir Banerjee",
      "Kanu Banerjee",
      "Karuna Banerjee",
      "Uma Dasgupta",
      "Chunibala Devi"
    ],
    director: "Satyajit Ray",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWDImvxCIwCHM55cb4oLLNzQu65Du4gmaJdP_g9zE5y1RZGXoWNp-xzqma&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 159,
    slug: "manichitrathazhu-1993",
    title: "Manichitrathazhu",
    year: 1993,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies",
      "Malayalam Movies"
    ],
    plot: "A celebrated Malayalam psychological mystery.",
    editorialRecommendation: "A celebrated Malayalam psychological mystery.",
    cast: [
      "Mohanlal",
      "Shobana",
      "Suresh Gopi",
      "Nedumudi Venu",
      "Innocent",
      "Thilakan",
      "K.P.A.C. Lalitha"
    ],
    director: "Fazil",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZWU1MTgwZDItZjg4MC00NTdkLThhMzgtYTEyNWNhMzZmYTdmXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 160,
    slug: "gangs-of-wasseypur-2012",
    title: "Gangs of Wasseypur",
    year: 2012,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Hindi",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indian Movies"
    ],
    plot: "An expansive Indian crime saga; mature themes.",
    editorialRecommendation: "An expansive Indian crime saga; mature themes.",
    cast: [
      "Manoj Bajpayee",
      "Nawazuddin Siddiqui",
      "Richa Chadha",
      "Huma Qureshi",
      "Tigmanshu Dhulia",
      "Reema Sen"
    ],
    director: "Anurag Kashyap",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt4ZjLsXG0eqSCO1Hw3kSfUwOrvR0-n1SQPKKgkLmAM0QpeeOhcP7qPqoa&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 161,
    slug: "the-green-mile-1999",
    title: "The Green Mile",
    year: 1999,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Hollywood Movies"
    ],
    plot: "A thoughtful prison drama with fantasy elements.",
    editorialRecommendation: "A thoughtful prison drama with fantasy elements.",
    cast: [
      "Tom Hanks",
      "Michael Clarke Duncan",
      "David Morse",
      "Bonnie Hunt",
      "James Cromwell",
      "Michael Jeter",
      "Sam Rockwell"
    ],
    director: "Frank Darabont",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7edxAEhwFmyeOOBWWMTQUMskd1d5Aozj344f8cC6DC8xgDWbIa6iGrbU&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 162,
    slug: "saving-private-ryan-1998",
    title: "Saving Private Ryan",
    year: 1998,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "English",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Hollywood Movies"
    ],
    plot: "A serious war drama with intense battle scenes.",
    editorialRecommendation: "A serious war drama with intense battle scenes.",
    cast: [
      "Tom Hanks",
      "Matt Damon",
      "Tom Sizemore",
      "Edward Burns",
      "Barry Pepper",
      "Vin Diesel",
      "Adam Goldberg"
    ],
    director: "Steven Spielberg",
    rating: 8.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZGZhZGQ1ZWUtZTZjYS00MDJhLWFkYjctN2ZlYjE5NWYwZDM2XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 163,
    slug: "mayabazar-1957",
    title: "Mayabazar",
    year: 1957,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A beloved mythological fantasy-comedy and a landmark of Telugu cinema.",
    editorialRecommendation: "A beloved mythological fantasy-comedy and a landmark of Telugu cinema.",
    cast: [
      "N. T. Rama Rao",
      "Akkineni Nageswara Rao",
      "Savitri",
      "S. V. Ranga Rao",
      "Relangi"
    ],
    director: "K. V. Reddy",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/b/bb/Mayabazar.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 164,
    slug: "co-kancharapalem-2018",
    title: "C/o Kancharapalem",
    year: 2018,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A sensitive, interwoven portrait of love in a small town.",
    editorialRecommendation: "A sensitive, interwoven portrait of love in a small town.",
    cast: [
      "Subba Rao Vepada",
      "Radha Bessy",
      "Kesava Karri",
      "Praveena Paruchuri",
      "Mohan Bhagath"
    ],
    director: "Venkatesh Maha",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjhZq9CiE8jHpaU0fP6VytbvkEYYB1TrpIpXkwDj3CPoaERohg_yCK2i0&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 165,
    slug: "nuvvu-naaku-nachchav-2001",
    title: "Nuvvu Naaku Nachchav",
    year: 2001,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A much-loved romantic comedy with memorable writing.",
    editorialRecommendation: "A much-loved romantic comedy with memorable writing.",
    cast: [
      "Venkatesh",
      "Aarti Agarwal",
      "Prakash Raj",
      "Sunil",
      "Brahmanandam"
    ],
    director: "K. Vijaya Bhaskar",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfBkTuYvvdu2UkVxccERYUDV3DoE1wUCqhX91aL9rRBrmKOkqWadtCCtVC&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 166,
    slug: "sagara-sangamam-1983",
    title: "Sagara Sangamam",
    year: 1983,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A moving drama about art, talent and sacrifice.",
    editorialRecommendation: "A moving drama about art, talent and sacrifice.",
    cast: [
      "Kamal Haasan",
      "Jayaprada",
      "S. P. Sailaja",
      "Sarat Babu"
    ],
    director: "K. Viswanath",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMhkXCehIs0jYR2wD-2W-igy6PiaAs5S6tB_3n3kLCFhDiJ93d2tgUxBG&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 167,
    slug: "jersey-2019",
    title: "Jersey",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "An emotional sports drama about second chances.",
    editorialRecommendation: "An emotional sports drama about second chances.",
    cast: [
      "Nani",
      "Shraddha Srinath",
      "Sathyaraj",
      "Ronit Kamra"
    ],
    director: "Gowtam Tinnanuri",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/1/10/Jersey_2019_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 168,
    slug: "mahanati-2018",
    title: "Mahanati",
    year: 2018,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A biographical drama about actor Savitri.",
    editorialRecommendation: "A biographical drama about actor Savitri.",
    cast: [
      "Keerthy Suresh",
      "Dulquer Salmaan",
      "Samantha Ruth Prabhu",
      "Vijay Deverakonda",
      "Rajendra Prasad"
    ],
    director: "Nag Ashwin",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBd8jHs5cWk8Ifcd7yZXTMJ1L6ibPv5QRfGsouVfwZ2v8Fq2P5SMgxWyu6&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 169,
    slug: "agent-sai-srinivasa-athreya-2019",
    title: "Agent Sai Srinivasa Athreya",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A witty detective mystery with a strong central performance.",
    editorialRecommendation: "A witty detective mystery with a strong central performance.",
    cast: [
      "Naveen Polishetty",
      "Shruti Sharma",
      "Suhas"
    ],
    director: "Swaroop RSJ",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBtwb-XwB3Y1paXF402LuVsd7ggkUPxIJeVgl173PYqtu4z1RYKBlrxaiA&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 170,
    slug: "rangasthalam-2018",
    title: "Rangasthalam",
    year: 2018,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Telugu",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Telugu Movies"
    ],
    plot: "A period village drama with strong performances.",
    editorialRecommendation: "A period village drama with strong performances.",
    cast: [
      "Ram Charan",
      "Samantha Ruth Prabhu",
      "Jagapathi Babu",
      "Aadhi Pinisetty",
      "Anasuya Bharadwaj",
      "Prakash Raj"
    ],
    director: "Sukumar",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5gfTnJXj1062jJ_-yRsS7rG_yDuhjMDOVmdNFzdeCamV8DqFxWpGoL2Q&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 171,
    slug: "sandesham-1991",
    title: "Sandesham",
    year: 1991,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A sharp political satire that remains culturally relevant.",
    editorialRecommendation: "A sharp political satire that remains culturally relevant.",
    cast: [
      "Jayaram",
      "Sreenivasan",
      "Thilakan",
      "Siddique",
      "Kaviyoor Ponnamma",
      "Maala Aravindan"
    ],
    director: "Sathyan Anthikad",
    rating: 9.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/b/be/Sandhesam_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 172,
    slug: "kireedam-1989",
    title: "Kireedam",
    year: 1989,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A moving drama about family, expectation and circumstance.",
    editorialRecommendation: "A moving drama about family, expectation and circumstance.",
    cast: [
      "Mohanlal",
      "Thilakan",
      "Parvathy",
      "Kaviyoor Ponnamma"
    ],
    director: "Sibi Malayil",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfvCUX3vm725yBTKZfSLIeIOhGKrM8N28wluXXSZetCDVoowC9CtgUpKM&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 173,
    slug: "nadodikkattu-1987",
    title: "Nadodikkattu",
    year: 1987,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A beloved comedy about two friends chasing opportunity.",
    editorialRecommendation: "A beloved comedy about two friends chasing opportunity.",
    cast: [
      "Mohanlal",
      "Sreenivasan",
      "Shobana",
      "Thilakan",
      "Mamukkoya"
    ],
    director: "Sathyan Anthikad",
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTFjMjUxNjQtNGVkMS00YzAyLWEzN2ItMGUxMjU0M2Y4Y2VlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 174,
    slug: "devasuram-1993",
    title: "Devasuram",
    year: 1993,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A landmark character drama.",
    editorialRecommendation: "A landmark character drama.",
    cast: [
      "Mohanlal",
      "Revathi",
      "Napoleon",
      "Nedumudi Venu",
      "Innocent"
    ],
    director: "I. V. Sasi",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e9/Devasuram_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 175,
    slug: "chithram-1988",
    title: "Chithram",
    year: 1988,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A popular comedy-drama with emotional depth.",
    editorialRecommendation: "A popular comedy-drama with emotional depth.",
    cast: [
      "Mohanlal",
      "Ranjini",
      "Lissy",
      "Nedumudi Venu"
    ],
    director: "Priyadarshan",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chithram_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 176,
    slug: "kumbalangi-nights-2019",
    title: "Kumbalangi Nights",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A beautifully observed family drama.",
    editorialRecommendation: "A beautifully observed family drama.",
    cast: [
      "Soubin Shahir",
      "Shane Nigam",
      "Sreenath Bhasi",
      "Mathew Thomas",
      "Fahadh Faasil",
      "Anna Ben",
      "Grace Antony"
    ],
    director: "Madhu C. Narayanan",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_pQZwQUlqWhxLb44IATaayh-89Oy3Q-Gxi1iSjNIIpYKfiDyd3_CIXbq&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 177,
    slug: "drishyam-2-2021",
    title: "Drishyam 2",
    year: 2021,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A clever continuation that builds on its predecessor.",
    editorialRecommendation: "A clever continuation that builds on its predecessor.",
    cast: [
      "Mohanlal",
      "Meena",
      "Ansiba Hassan",
      "Esther Anil",
      "Siddique",
      "Asha Sharath",
      "Murali Gopy"
    ],
    director: "Jeethu Joseph",
    rating: 8.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BM2Q2YTczM2QtNDBkNC00M2I5LTkyMzgtOTMwNzQ0N2UyYWQ0XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 178,
    slug: "home-2021",
    title: "#Home",
    year: 2021,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Malayalam",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Malayalam Movies"
    ],
    plot: "A warm family drama about technology and connection.",
    editorialRecommendation: "A warm family drama about technology and connection.",
    cast: [
      "Indrans",
      "Sreenath Bhasi",
      "Naslen",
      "Manju Pillai",
      "Johny Antony"
    ],
    director: "Rojin Thomas",
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://thumb.wikimedia.org/wikipedia/en/thumb/3/36/Home_%282021_film%29.jpg/250px-Home_%282021_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 179,
    slug: "fight-club-2000",
    title: "Fight Club",
    year: 2000,
    type: "movie",
    genres: [
      "Drama","Thriller","Mystery", 
    ],
    language: "English",
    mood: [
      "Atmospheric", "mind-bending"
    ],
    categories: [
      "English Movies"
    ],
    plot: "A Nuts to buts adventure of tyler durden and the narrator; a cult classic",
    editorialRecommendation: "A Nuts to buts adventure of tyler durden and the narrator; a cult classic",
    cast: ["Brad Pitt","Edward Norton","Helena Bonham Carter","Meat Loaf","Jared Leto"],
    director: "David Fincher",
    rating: 9.4,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKRO3MQ-tDG4bVU0G-js9BJfyIjTVLDzrpvE1C6aSC5_DZ53RroWHfrGY&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 180,
    slug: "maddhim-2024",
    title: "Maddhim",
    year: 2024,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A mystery-oriented title with a very small IMDb vote base.",
    editorialRecommendation: "A mystery-oriented title with a very small IMDb vote base.",
    cast: [],
    director: null,
    rating: 9.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSacWRmLEWYWa9TxtOhLgt5VZ39nVCYXhF7btn95BRnLW6Y_pfiJ_sbNrcv&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 181,
    slug: "avaidh-2024",
    title: "Avaidh",
    year: 2024,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A crime drama set around the arms-making community of Munger; small vote base.",
    editorialRecommendation: "A crime drama set around the arms-making community of Munger; small vote base.",
    cast: [
      "Manish Anand",
      "Anjli Bharti",
      "Saikat Chatterjee",
      "Samarth Chaturvedi"
    ],
    director: null,
    rating: 9.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BOGE5YTNiNDQtZGY3MC00ZDlkLTk3MjYtOTVlYTEwNmUzNGY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 182,
    slug: "jai-hind-2019",
    title: "Jai Hind",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A patriotic-themed Bhojpuri title; rating is based on few votes.",
    editorialRecommendation: "A patriotic-themed Bhojpuri title; rating is based on few votes.",
    cast: [],
    director: null,
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BNDdjNGQyYzMtYjA3Ny00Y2JhLThkZWYtZmY5ZjE2MTA0NzE0XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 183,
    slug: "pyar-kiya-toh-nibhana-2021",
    title: "Pyar Kiya Toh Nibhana",
    year: 2021,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A romance that takes a turn after a relationship changes.",
    editorialRecommendation: "A romance that takes a turn after a relationship changes.",
    cast: [],
    director: null,
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BYjU0YWUzZWMtNjIyNS00YzliLWIyNjAtNGUyYzgyNjkwMDUzXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 184,
    slug: "sipahi-2017",
    title: "Sipahi",
    year: 2017,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A Bhojpuri action-drama entry; verify current rating.",
    editorialRecommendation: "A Bhojpuri action-drama entry; verify current rating.",
    cast: [],
    director: null,
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BMWRhMTAxYTctM2U1Ni00Y2FjLWI1YzctYWZhNjcyZDFmNTBlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 185,
    slug: "rani-beti-raaj-karegi-2021",
    title: "Rani Beti Raaj Karegi",
    year: 2021,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A family-centred drama; very limited rating sample.",
    editorialRecommendation: "A family-centred drama; very limited rating sample.",
    cast: [],
    director: null,
    rating: 8.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BOTJjMWM3OTMtNWUzNy00N2EwLWIwZWQtODlkZmY1Y2JjODEyXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 186,
    slug: "crack-fighters-2019",
    title: "Crack Fighters",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "An action-oriented Bhojpuri film.",
    editorialRecommendation: "An action-oriented Bhojpuri film.",
    cast: [],
    director: null,
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BNTc5NjZhMmMtNmEyZC00NWQyLWIwMjYtOGU1MWJiNTcxYTU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 187,
    slug: "aaye-hum-barati-barat-leke-2022",
    title: "Aaye Hum Barati Barat Leke",
    year: 2022,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A romantic comedy-drama with a wedding setting.",
    editorialRecommendation: "A romantic comedy-drama with a wedding setting.",
    cast: [],
    director: null,
    rating: 8.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGMFXfnzEyU65o73xs6LD40LI2ohoKamwmUycAUYOe6CdMhSM6iu3HVkE&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 188,
    slug: "damru-2018",
    title: "Damru",
    year: 2018,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Bhojpuri",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Bhojpuri Movies"
    ],
    plot: "A devotional drama centred on faith in Lord Shiva.",
    editorialRecommendation: "A devotional drama centred on faith in Lord Shiva.",
    cast: [],
    director: null,
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026, small vote count)",
    poster: "https://m.media-amazon.com/images/M/MV5BZGU3NmEzNjgtMzBhZC00NTIzLTg4NTEtNDY1OTAzNWY5NjdlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 189,
    slug: "the-intouchables-2011",
    title: "The Intouchables",
    year: 2011,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A warm friendship story with humour and heart.",
    editorialRecommendation: "A warm friendship story with humour and heart.",
    cast: [
      "François Cluzet",
      "Omar Sy",
      "Anne Le Ny",
      "Audrey Fleurot"
    ],
    director: "Olivier Nakache, Éric Toledano",
    rating: 8.5,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTYxNDA3MDQwNl5BMl5BanBnXkFtZTcwNTU4Mzc1Nw@@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 190,
    slug: "incendies-2010",
    title: "Incendies",
    year: 2010,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A powerful family mystery that traces a difficult past.",
    editorialRecommendation: "A powerful family mystery that traces a difficult past.",
    cast: [
      "Lubna Azabal",
      "Mélissa Désormeaux-Poulin",
      "Maxim Gaudette",
      "Rémy Girard"
    ],
    director: "Denis Villeneuve",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BYWFmMjdmNjctNzhhOC00ZmMzLTkwOGItMmVmZDU4MjE2MTYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 191,
    slug: "the-wages-of-fear-1953",
    title: "The Wages of Fear",
    year: 1953,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A classic suspense film built around a dangerous transport job.",
    editorialRecommendation: "A classic suspense film built around a dangerous transport job.",
    cast: [
      "Yves Montand",
      "Charles Vanel",
      "Peter van Eyck",
      "Folco Lulli"
    ],
    director: "Henri-Georges Clouzot",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNzQ1MTUyMDA1N15BMl5BanBnXkFtZTgwNjk2MTMzMjE@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 192,
    slug: "la-haine-1995",
    title: "La Haine",
    year: 1995,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A socially observant drama about a day in the lives of three friends.",
    editorialRecommendation: "A socially observant drama about a day in the lives of three friends.",
    cast: [
      "Vincent Cassel",
      "Hubert Koundé",
      "Saïd Taghmaoui"
    ],
    director: "Mathieu Kassovitz",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://upload.wikimedia.org/wikipedia/en/0/01/La_Haine_%281995_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 193,
    slug: "the-400-blows-1959",
    title: "The 400 Blows",
    year: 1959,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A defining coming-of-age film from the French New Wave.",
    editorialRecommendation: "A defining coming-of-age film from the French New Wave.",
    cast: [
      "Jean-Pierre Léaud",
      "Claire Maurier",
      "Albert Rémy",
      "Patrick Auffay"
    ],
    director: "François Truffaut",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqnuaXB-O20bIiSxMgXnSRHj5mnrB-4snwGgW9czskZV_fIzFaiYrLvrAM&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 194,
    slug: "grand-illusion-1937",
    title: "Grand Illusion",
    year: 1937,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A humanist war-and-prisoner-of-war drama.",
    editorialRecommendation: "A humanist war-and-prisoner-of-war drama.",
    cast: [
      "Jean Gabin",
      "Pierre Fresnay",
      "Erich von Stroheim",
      "Dita Parlo"
    ],
    director: "Jean Renoir",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BMTg3MTI5NTk0N15BMl5BanBnXkFtZTgwMjU1MDM5MTE@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 195,
    slug: "the-diving-bell-and-the-butterfly-2007",
    title: "The Diving Bell and the Butterfly",
    year: 2007,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A moving story of imagination and communication.",
    editorialRecommendation: "A moving story of imagination and communication.",
    cast: [
      "Mathieu Amalric",
      "Emmanuelle Seigner",
      "Marie-Josée Croze",
      "Max von Sydow"
    ],
    director: "Julian Schnabel",
    rating: 8.0,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTedWiJlzVrseIJWZyfKhbpK1uA4zZWGv5wVfcaYSI9Ou_81Uj_cFTXHpfS&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 196,
    slug: "portrait-of-a-lady-on-fire-2019",
    title: "Portrait of a Lady on Fire",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "French",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "French Movies"
    ],
    plot: "A visually elegant period romance.",
    editorialRecommendation: "A visually elegant period romance.",
    cast: [
      "Noémie Merlant",
      "Adèle Haenel",
      "Luàna Bajrami",
      "Valeria Golino"
    ],
    director: "Céline Sciamma",
    rating: 8.1,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZjJlYWJlYmMtNjMyMS00ZDgxLTlmNjAtOTJhMzBiZWM5N2VmXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 197,
    slug: "the-raid-redemption-2011",
    title: "The Raid: Redemption",
    year: 2011,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A tightly choreographed action film; intense action content.",
    editorialRecommendation: "A tightly choreographed action film; intense action content.",
    cast: [
      "Iko Uwais",
      "Joe Taslim",
      "Donny Alamsyah",
      "Yayan Ruhian",
      "Pierre Gruno",
      "Ray Sahetapy"
    ],
    director: "Gareth Evans",
    rating: 7.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BOGUxM2Q0MzItZDRmYy00ZWY1LWFiNzctNmY3Njg2ODJjZWNmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 198,
    slug: "the-night-comes-for-us-2018",
    title: "The Night Comes for Us",
    year: 2018,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A high-energy action crime film; very intense.",
    editorialRecommendation: "A high-energy action crime film; very intense.",
    cast: [
      "Joe Taslim",
      "Iko Uwais",
      "Julie Estelle",
      "Asha Kenyeri Bermudez",
      "Zack Lee",
      "Hannah Al Rashid",
      "Sunny Pang"
    ],
    director: "Timo Tjahjanto",
    rating: 6.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRZTKgQwoRVjzNdYNYeudjJ4ycKe1oRPl9WKkNkDYCWnLUWYWwjA2A64s&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 199,
    slug: "the-act-of-killing-2012",
    title: "The Act of Killing",
    year: 2012,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A challenging documentary about memory and mass violence.",
    editorialRecommendation: "A challenging documentary about memory and mass violence.",
    cast: [
      "Anwar Congo",
      "Herman Koto",
      "Syamsul Arifin"
    ],
    director: "Joshua Oppenheimer, Christine Cynn",
    rating: 8.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BZDg1NDMwMGQtMmFkZS00NTQwLTkxYjktMTlhNjI2NzNlYTQ1XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 200,
    slug: "the-look-of-silence-2014",
    title: "The Look of Silence",
    year: 2014,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A companion documentary focused on remembrance and accountability.",
    editorialRecommendation: "A companion documentary focused on remembrance and accountability.",
    cast: [
      "Adi Rukun"
    ],
    director: "Joshua Oppenheimer",
    rating: 8.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC261mJFlXzR7kPPG3mpWaAgDJ-AGo9PaDLWamJ9jWhkzgOK9F-CTMgkE&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 201,
    slug: "marlina-the-murderer-in-four-acts-2017",
    title: "Marlina the Murderer in Four Acts",
    year: 2017,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A distinctive feminist western-style drama.",
    editorialRecommendation: "A distinctive feminist western-style drama.",
    cast: [
      "Marsha Timothy",
      "Egi Fedly",
      "Yoga Pratama",
      "Dea Panendra"
    ],
    director: "Mouly Surya",
    rating: 6.9,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR3yV28ZhPf0IyE03UEJzStM4KecwWuujmz5i9qKiZyT0xW5g-kLT_y9s&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 202,
    slug: "autobiography-2022",
    title: "Autobiography",
    year: 2022,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A measured political thriller about loyalty and power.",
    editorialRecommendation: "A measured political thriller about loyalty and power.",
    cast: [
      "Kevin Ardilova",
      "Arswendy Bening Swara"
    ],
    director: "Makbul Mubarak",
    rating: 7.2,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BOGQ0NmMyNTgtMzUxOS00ZTAyLWJkZjYtM2E3MmM3NmJmNDk3XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 203,
    slug: "impetigore-2019",
    title: "Impetigore",
    year: 2019,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A folklore-inflected horror mystery.",
    editorialRecommendation: "A folklore-inflected horror mystery.",
    cast: [
      "Tara Basro",
      "Marissa Anita",
      "Ario Bayu",
      "Asmara Abigail"
    ],
    director: "Joko Anwar",
    rating: 6.7,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18555217_p_v8_aa.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 204,
    slug: "yuni-2021",
    title: "Yuni",
    year: 2021,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A coming-of-age drama about expectations and choice.",
    editorialRecommendation: "A coming-of-age drama about expectations and choice.",
    cast: [
      "Arawinda Kirana",
      "Kevin Ardilova",
      "Marissa Anita",
      "Asmara Abigail"
    ],
    director: "Kamila Andini",
    rating: 7.3,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Sj0joJafY386tPtrvVOyE4y-K9Q6u2E4m5SJvSrT6lVneu3kjypdt2I&s=10",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 205,
    slug: "satans-slaves-2017",
    title: "Satan's Slaves",
    year: 2017,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A popular Indonesian supernatural horror film.",
    editorialRecommendation: "A popular Indonesian supernatural horror film.",
    cast: [
      "Tara Basro",
      "Bront Palarae",
      "Endy Arfian",
      "Nasar Annuz",
      "Ayu Laksmi"
    ],
    director: "Joko Anwar",
    rating: 6.6,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15332361_p_v8_ac.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 206,
    slug: "like-share-2022",
    title: "Like & Share",
    year: 2022,
    type: "movie",
    genres: [
      "Drama"
    ],
    language: "Indonesian",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Indonesian Movies"
    ],
    plot: "A contemporary drama about online life and friendship.",
    editorialRecommendation: "A contemporary drama about online life and friendship.",
    cast: [
      "Aurora Ribero",
      "Arawinda Kirana",
      "Dimas Anggara"
    ],
    director: "Gina S. Noer",
    rating: 6.8,
    ratingSource: "IMDb (approximate reference snapshot, late Nov 2026)",
    poster: "https://m.media-amazon.com/images/M/MV5BNDdmYjJhMjYtMjhmYy00MjY2LTgwZjctOTA5YjU1ZDcxNmUwXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "released",
    ratingConflictNote: null
  },
  {
    id: 207,
    slug: "tokyo-taxi-2026",
    title: "Tokyo Taxi",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 29 November on India's District upcoming-movies calendar. Confirm local language, venue and showtime.",
    editorialRecommendation: "Listed for 29 November on India's District upcoming-movies calendar. Confirm local language, venue and showtime.",
    cast: [
      "Chieko Baisho",
      "Takuya Kimura",
      "Yu Aoi",
      "Lee Jun-young",
      "Takaya Sakoda",
      "Yuka"
    ],
    director: "Yoji Yamada",
    rating: null,
    ratingSource: null,
    poster: "https://m.media-amazon.com/images/M/MV5BYjkzYzA4YjItZDYwOC00NDIxLTkxYzUtYWM4YWExMjI0ZmEzXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 208,
    slug: "zero-ad-the-birth-of-christ-2026",
    title: "Zero A.D.: The Birth of Christ",
    year: 2026,
    type: "movie",
    genres: [
      "Historical"
    ],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed around 3 December in current release calendars; historical/biblical subject.",
    editorialRecommendation: "Listed around 3 December in current release calendars; historical/biblical subject.",
    cast: [
      "Deva Cassel",
      "Sam Worthington",
      "Ben Mendelsohn",
      "Gael García Bernal",
      "Jim Caviezel"
    ],
    director: "Alejandro Gómez Monteverde",
    rating: null,
    ratingSource: null,
    poster: "https://m.media-amazon.com/images/M/MV5BZTgzOGI2MjgtZDg3NC00NDI4LWIwYTAtZjc1OTNhZjk0Y2Y2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 209,
    slug: "behemoth-2026",
    title: "Behemoth!",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 2-3 December in current calendars; check the distributor's final territory schedule.",
    editorialRecommendation: "Listed for 2-3 December in current calendars; check the distributor's final territory schedule.",
    cast: [
      "Pedro Pascal",
      "Olivia Wilde",
      "Eva Victor",
      "Will Arnett",
      "Hank Azaria",
      "Alexa Swinton",
      "Kaya Ralls"
    ],
    director: "Tony Gilroy",
    rating: null,
    ratingSource: null,
    poster: "https://m.media-amazon.com/images/M/MV5BMDMzOGVkMDktZDg3Zi00MDk2LWJjN2QtZjdmMTg3NDE0YjdlXkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 210,
    slug: "the-man-with-the-bag-2026",
    title: "The Man with the Bag",
    year: 2026,
    type: "movie",
    genres: [
      "Comedy",
      "Adventure"
    ],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for early December; a seasonal comedy-adventure title.",
    editorialRecommendation: "Listed for early December; a seasonal comedy-adventure title.",
    cast: [
      "Arnold Schwarzenegger",
      "Alan Ritchson",
      "Awkwafina",
      "Ken Jeong",
      "Jane Krakowski",
      "Liza Koshy",
      "Kyle Mooney"
    ],
    director: "Adam Shankman",
    rating: null,
    ratingSource: null,
    poster: "https://m.media-amazon.com/images/M/MV5BMmEwZTE2MGMtZmFhZi00ZmJjLWI5YzYtYjg5ODk3M2RjYzhkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 211,
    slug: "the-debut-2026",
    title: "The Debut",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 3 December on India's District calendar; check final synopsis and certification.",
    editorialRecommendation: "Listed for 3 December on India's District calendar; check final synopsis and certification.",
    cast: [
      "Julianne Moore",
      "Paul Giamatti",
      "Halle Bailey",
      "Havana Rose Liu",
      "Colton Ryan",
      "Bernadette Peters"
    ],
    director: "Jesse Eisenberg",
    rating: null,
    ratingSource: null,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKj_sy13FkW9SUDCK6GL45CpSjMJpOdst-DRe2GFzwpw&s",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 212,
    slug: "mayan-chapter-1-2026",
    title: "Mayan: Chapter 1",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 3 December on India's District calendar; check final release details.",
    editorialRecommendation: "Listed for 3 December on India's District calendar; check final release details.",
    cast: [
      "Jayasurya"
    ],
    director: "Jithin K Jose",
    rating: null,
    ratingSource: null,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAS58pZe1fegxRLCHtG7Wxh2loviC2wkYIcJ0h_EtKfq-G0xK9eOLenNhb&s=10",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 213,
    slug: "padayaatra-2026",
    title: "Padayaatra",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 4 December on India's District calendar; regional-language release.",
    editorialRecommendation: "Listed for 4 December on India's District calendar; regional-language release.",
    cast: [
      "Mammootty",
      "Indrans",
      "Grace Antony",
      "Jagadish",
      "Janardhanan",
      "Sreeshma Chandran",
      "Zeenath"
    ],
    director: "Adoor Gopalakrishnan",
    rating: null,
    ratingSource: null,
    poster: "https://m.media-amazon.com/images/M/MV5BMGQxOTlmNTYtOWUzNS00OGYwLTk2NzUtNmMxZDY2MWUxMzc0XkEyXkFqcGc@._V1_.jpg",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 214,
    slug: "bokshi-2026",
    title: "Bokshi",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 4 December in Indian release calendars; check the final theatrical listing.",
    editorialRecommendation: "Listed for 4 December in Indian release calendars; check the final theatrical listing.",
    cast: [
      "Prasanna Bisht",
      "Mansi Multani",
      "Siddharth Shaw",
      "Swaroopa Ghosh",
      "Shernaz Patel"
    ],
    director: "Bhargav Saikia",
    rating: null,
    ratingSource: null,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuaj-POslapAir4EVmo-8M-E_0FrcIcY6Vhda3x76ZBpvKdslbqc_gkV1B&s=10",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 215,
    slug: "maatrubhumi-may-war-rest-in-peace-2026",
    title: "Maatrubhumi: May War Rest in Peace",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 4 December on India's District calendar; verify final release and certification.",
    editorialRecommendation: "Listed for 4 December on India's District calendar; verify final release and certification.",
    cast: [
      "Salman Khan",
      "Chitrangda Singh",
      "Ankur Bhatia"
    ],
    director: "Apoorva Lakhia",
    rating: null,
    ratingSource: null,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRimaCm84kObtBxFz4jt3ZmR-dDZQQRXqaTUQU74_Ymkg&s",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  },
  {
    id: 216,
    slug: "pabbar-2026",
    title: "Pabbar",
    year: 2026,
    type: "movie",
    genres: [],
    language: "TBA",
    mood: [
      "Atmospheric"
    ],
    categories: [
      "Theatrical Releases (28 Nov-13 Dec 2026)"
    ],
    plot: "Listed for 11 December on India's District calendar; details and rating remain subject to confirmation.",
    editorialRecommendation: "Listed for 11 December on India's District calendar; details and rating remain subject to confirmation.",
    cast: [
      "Dheeren Ramkumar",
      "Amrutha Prem"
    ],
    director: "Sandeep Sunkad",
    rating: null,
    ratingSource: null,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXd4xw01zKkTEnWCpc9yWOiBhOg26cBlU11YxI8bU7w47U8x2VL5qrS8uj&s=10",
    trailerUrl: "",
    status: "upcoming",
    ratingConflictNote: null
  }
];

const PEOPLE = [
  {
    id: 1,
    slug: "marlon-brando",
    name: "Marlon Brando",
    birthYear: 1924,
    deathYear: 2004,
    notableFilms: [
      "On the Waterfront",
      "The Godfather"
    ]
  },
  {
    id: 2,
    slug: "meryl-streep",
    name: "Meryl Streep",
    birthYear: 1949,
    deathYear: null,
    notableFilms: [
      "Sophie's Choice",
      "The Devil Wears Prada"
    ]
  },
  {
    id: 3,
    slug: "denzel-washington",
    name: "Denzel Washington",
    birthYear: 1954,
    deathYear: null,
    notableFilms: [
      "Malcolm X",
      "Training Day"
    ]
  },
  {
    id: 4,
    slug: "amitabh-bachchan",
    name: "Amitabh Bachchan",
    birthYear: 1942,
    deathYear: null,
    notableFilms: [
      "Deewaar",
      "Sholay",
      "Piku"
    ]
  },
  {
    id: 5,
    slug: "shah-rukh-khan",
    name: "Shah Rukh Khan",
    birthYear: 1965,
    deathYear: null,
    notableFilms: [
      "Swades",
      "Chak De! India"
    ]
  },
  {
    id: 6,
    slug: "kamal-haasan",
    name: "Kamal Haasan",
    birthYear: 1954,
    deathYear: null,
    notableFilms: [
      "Nayakan",
      "Anbe Sivam",
      "Hey Ram"
    ]
  },
  {
    id: 7,
    slug: "mohanlal",
    name: "Mohanlal",
    birthYear: 1960,
    deathYear: null,
    notableFilms: [
      "Drishyam",
      "Kireedam"
    ]
  },
  {
    id: 8,
    slug: "leonardo-dicaprio",
    name: "Leonardo DiCaprio",
    birthYear: 1974,
    deathYear: null,
    notableFilms: [
      "The Departed",
      "The Revenant",
      "The Wolf of Wall Street"
    ]
  },
  {
    id: 9,
    slug: "cate-blanchett",
    name: "Cate Blanchett",
    birthYear: 1969,
    deathYear: null,
    notableFilms: [
      "Blue Jasmine",
      "Tár"
    ]
  },
  {
    id: 10,
    slug: "irrfan-khan",
    name: "Irrfan Khan",
    birthYear: 1967,
    deathYear: 2020,
    notableFilms: [
      "The Lunchbox",
      "Piku",
      "The Namesake"
    ]
  }
];
/* ==========================================================================
   CINEMATRIX — script.js
   --------------------------------------------------------------------------
   Beginner-friendly JavaScript for the CINEMATRIX movie discovery site.
   This file works together with index.html and style.css:
     - HTML controls structure
     - CSS controls appearance
     - This file controls behaviour: search, filters, mood discovery,
       watchlist, ratings, reviews/comments, accounts and backend calls.

   HOW THIS FILE IS ORGANISED (search for these banners):
     1. CONFIGURATION
     2. APPLICATION STATE
     3. SMALL HELPER FUNCTIONS
     4. TOAST NOTIFICATIONS
     5. DIALOG (POP-UP) HANDLING
     6. BACKEND (API) FUNCTIONS
     7. NAVIGATION / VIEW ROUTING
     8. HOME PAGE RENDERING
     9. SEARCH
    10. FILTERS (genre, mood, language, year, type) + SORTING
    11. BROWSE PAGE RENDERING
    12. GENRES PAGE
    13. TOP 10 LISTS PAGE
    14. MOVIE DETAILS DIALOG
    15. RATINGS
    16. WATCHLIST
    17. REVIEWS AND COMMENTS
    18. REPORTING / MODERATION
    19. CAPTCHA INTEGRATION POINTS
    20. USER ACCOUNTS (signup, login, verification, reset, profile)
    21. START-UP (wires everything together)

   A note on the dataset: MOVIES and PEOPLE (defined at the top of this file,
   above this comment block) come from the supplied "Cinematrix Ultimate
   Top 10 Collection" document. Reference ratings are approximate IMDb
   snapshots from late November 2026, kept separate from Cinematrix's own
   community ratings. Genres are derived from the document's own category
   names (e.g. a title listed under "Horror Films" gets the genre
   "Horror"). Titles that only appear in non-genre categories (curated
   "best of" lists, region/language groupings, or format lists like TV
   Shows) have no stated genre in the source document, so they are tagged
   with the general-purpose genre "Drama" as an editorial default — the
   same kind of editorial judgement call the source document makes for its
   mood tags. Unreleased titles keep an empty genre list unless the
   document's own note names one. Cast and director are left unverified
   (null / empty) unless the document's own "Actors" section explicitly
   ties a person to a title.
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. CONFIGURATION
   ========================================================================== */

// Change this to point at your real backend once one exists.
// Every API_* function below builds its URL from this base.
const API_BASE_URL = '/api';

// Public site keys for a CAPTCHA provider go here (never a secret key).
// Leave empty until you have signed up with a provider such as hCaptcha,
// Google reCAPTCHA or Cloudflare Turnstile. See section 19 for how this
// is used. The matching provider script tag must also be added to
// index.html's <head> — this file never loads third-party scripts itself.
const CAPTCHA_SITE_KEY = '';

// How many movie cards to show per "page" on the Browse view before the
// user has to click "Load more titles".
const RESULTS_PAGE_SIZE = 24;

// How long a toast notification stays on screen, in milliseconds.
const TOAST_DURATION_MS = 4000;

// How long to wait after the user stops typing in a search box before
// actually running the search. This avoids re-rendering the whole grid on
// every single keystroke.
const SEARCH_DEBOUNCE_MS = 250;

// The fixed list of moods offered on the home page. Kept here (not just in
// the HTML) so filter code can validate against it.
const MOOD_LIST = [
  'feel-good', 'emotional', 'mind-bending', 'suspenseful', 'dark',
  'inspiring', 'romantic', 'adventurous', 'light-hearted', 'atmospheric'
];

// localStorage keys. Only ever used for guest/demo conveniences — never
// for passwords or session tokens (see section 20 for why).
const STORAGE_KEYS = {
  guestWatchlist: 'cinematrix_guest_watchlist',
  guestRatings: 'cinematrix_guest_ratings',
  guestReviews: 'cinematrix_guest_reviews',
  guestComments: 'cinematrix_guest_comments',
  privacySettings: 'cinematrix_privacy_settings'
};


/* ==========================================================================
   2. APPLICATION STATE
   --------------------------------------------------------------------------
   Plain variables and objects, not a framework store. Keeping all of the
   "current state of the page" in one place makes it easy to find.
   ========================================================================== */

// The signed-in user, or null when nobody is signed in. Filled in by
// apiGetMe() on start-up, and by a successful login.
// Shape (once set): { id, username, email, emailVerified, ... }
let currentUser = null;

// Becomes true the first time a backend call fails because the backend
// could not be reached at all (as opposed to the backend responding with
// an error). Used to show one honest "demo mode" notice instead of
// pretending every feature is fully working.
let demoModeNoticeShown = false;

// Movie ids (numbers) currently in the watchlist. For a guest this is
// loaded from localStorage; for a signed-in user it is loaded from the
// backend. Always treat this as the single source of truth for "is this
// title in the watchlist".
let watchlistIds = [];

// The current user's own ratings, keyed by movie id, value 2-10 (even
// numbers only — see section 15 for why). Example: { 12: 8, 45: 10 }
let myRatings = {};

// Community rating aggregates per movie id, as returned by the backend
// (or, in demo mode, approximated from locally stored guest ratings).
// Shape: { [movieId]: { average: number, count: number } }
let communityRatings = {};

// Reviews per movie id: { [movieId]: Array<{id, username, date, rating, text, spoiler}> }
let reviewsByMovie = {};

// Comments per movie id: { [movieId]: Array<{id, username, date, text}> }
let commentsByMovie = {};

// The current Browse-view filter/sort selections.
let browseState = {
  search: '',
  genre: '',
  mood: '',
  language: '',
  year: '',
  type: 'all',
  sort: 'rating-desc',
  visibleCount: RESULTS_PAGE_SIZE
};

// The currently selected Top 10 category name (see section 13).
let currentTop10Category = null;

// The id of the movie currently open in the details dialog, or null.
let currentDetailMovieId = null;

// Guards against a user double-clicking a submit button and sending the
// same request twice.
let formsCurrentlySubmitting = new Set();


/* ==========================================================================
   3. SMALL HELPER FUNCTIONS
   ========================================================================== */

// Shorthand for document.getElementById — used constantly below.
function byId(id) {
  return document.getElementById(id);
}

// Finds a movie object by its id. Returns undefined if not found, so
// callers should always check the result before using it.
function findMovieById(movieId) {
  const idAsNumber = Number(movieId);
  return MOVIES.find(function (movie) {
    return movie.id === idAsNumber;
  });
}

// Finds a person (actor) object by id.
function findPersonById(personId) {
  const idAsNumber = Number(personId);
  return PEOPLE.find(function (person) {
    return person.id === idAsNumber;
  });
}

// A simple, dependency-free debounce: returns a wrapped version of `fn`
// that only actually runs after `wait` milliseconds have passed without
// being called again. Used so search does not re-render on every keystroke.
function debounce(fn, wait) {
  let timeoutId = null;
  return function debounced() {
    const args = arguments;
    const self = this;
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(function () {
      fn.apply(self, args);
    }, wait);
  };
}

// Builds a safe, offline, copyright-free poster placeholder as an inline
// SVG data URI. We never had licensed poster art to show, so every movie
// card and the details dialog use this same fallback — this also covers
// the "missing images use fallback posters" requirement for free, because
// there is never a broken image to fall back from.
function getPosterPlaceholder(title) {
  const initial = (title && title.trim().length > 0) ? title.trim()[0].toUpperCase() : '?';
  const safeInitial = initial.replace(/[&<>"']/g, '?');
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450">' +
    '<rect width="300" height="450" fill="#191426"/>' +
    '<rect x="1" y="1" width="298" height="448" fill="none" stroke="#30283E" stroke-width="2"/>' +
    '<text x="150" y="235" font-family="sans-serif" font-size="96" fill="#A78BFA" ' +
    'text-anchor="middle" dominant-baseline="middle">' + safeInitial + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// Returns a poster URL for a movie: its own poster if one is ever set in
// the dataset, otherwise the placeholder above.
function getPosterUrl(movie) {
  if (movie.poster) {
    return movie.poster;
  }
  return getPosterPlaceholder(movie.title);
}

// Turns a content-type code (as stored on each movie) into a friendly
// label for display.
function typeLabel(type) {
  const labels = {
    movie: 'Feature Film',
    animated: 'Animated Movie',
    anime: 'Anime',
    short: 'Short Film',
    tv: 'TV Show',
    streaming: 'Streaming Series'
  };
  return labels[type] || 'Title';
}

// Formats a 2-10 rating as a friendly "x / 10" string, or a placeholder
// when there is no rating yet.
function formatRating(rating) {
  if (rating === null || rating === undefined) {
    return 'Not yet rated';
  }
  return rating.toFixed(1) + ' / 10';
}

// Reads JSON out of localStorage safely. Returns `fallback` if the key is
// missing, or if the stored value is not valid JSON (corrupted storage
// should never crash the page).
function readLocalJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Writes JSON into localStorage safely (private browsing / blocked
// storage should never crash the page).
function writeLocalJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage can be unavailable (private browsing, quota exceeded, etc).
    // This is only ever used for guest convenience data, so we simply
    // continue without saving rather than interrupting the user.
  }
}

// Clamp a number between a minimum and maximum (used for the 1-10 rating
// scale and similar bounded values).
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}


/* ==========================================================================
   4. TOAST NOTIFICATIONS
   --------------------------------------------------------------------------
   Short-lived, non-blocking status messages shown in #toast-region. Used
   instead of alert()/confirm() so the site never interrupts the user with
   a browser pop-up.
   ========================================================================== */

function showToast(message, kind) {
  const region = byId('toast-region');
  if (!region) {
    return;
  }
  const toast = document.createElement('div');
  toast.className = 'toast' + (kind ? ' toast-' + kind : '');
  toast.textContent = message;
  region.appendChild(toast);

  // Remove the toast automatically after a few seconds.
  setTimeout(function () {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, TOAST_DURATION_MS);
}


/* ==========================================================================
   5. DIALOG (POP-UP) HANDLING
   --------------------------------------------------------------------------
   All of CINEMATRIX's pop-ups are native <dialog> elements. The native
   <dialog> element already closes on the Escape key and traps focus for
   us when opened with showModal(), which is most of what "keyboard users
   can close the dialog" requires — we just need to wire up our own close
   buttons, backdrop clicks and "switch to a different dialog" links.
   ========================================================================== */

function openDialog(dialogId) {
  const dialog = byId(dialogId);
  if (!dialog || typeof dialog.showModal !== 'function') {
    return;
  }
  if (!dialog.open) {
    dialog.showModal();
  }
}

function closeDialog(dialog) {
  if (dialog && dialog.open) {
    dialog.close();
  }
}

function closeAllDialogs() {
  document.querySelectorAll('dialog[open]').forEach(function (dialog) {
    dialog.close();
  });
}

function initDialogs() {
  // Open: any element with data-open-dialog="some-dialog-id"
  document.addEventListener('click', function (event) {
    const opener = event.target.closest('[data-open-dialog]');
    if (opener) {
      event.preventDefault();
      openDialog(opener.getAttribute('data-open-dialog'));
      return;
    }

    // Close: the dialog's own close button, or any [data-close-dialog].
    const closer = event.target.closest('[data-close-dialog]');
    if (closer) {
      event.preventDefault();
      closeDialog(closer.closest('dialog'));
      return;
    }

    // Close ALL open dialogs (used by links inside a dialog that navigate
    // elsewhere on the page, e.g. the privacy policy link in the sign-up
    // form) — data-close-dialogs (plural).
    const closerAll = event.target.closest('[data-close-dialogs]');
    if (closerAll) {
      closeAllDialogs();
      // Do not preventDefault here: we want the link's own data-nav
      // handling (section 7) to still run and change the view.
    }

    // Switch from one dialog straight to another, e.g. "Forgot password?"
    const switcher = event.target.closest('[data-switch-dialog]');
    if (switcher) {
      event.preventDefault();
      closeDialog(switcher.closest('dialog'));
      openDialog(switcher.getAttribute('data-switch-dialog'));
      return;
    }

    // Clicking the dialog's backdrop (the <dialog> element itself, outside
    // its content box) closes it, same as clicking outside a typical
    // pop-up.
    if (event.target.tagName === 'DIALOG' && event.target.open) {
      event.target.close();
    }
  });
}

// Shared helper: resets a <form> element and clears any previous error or
// status messages inside it (any element with class "field-error" or
// "form-message"). Used when a dialog is opened fresh so old validation
// messages do not linger from a previous attempt.
function resetFormMessages(form) {
  if (!form) {
    return;
  }
  form.querySelectorAll('.field-error, .form-message').forEach(function (el) {
    el.textContent = '';
    if (el.hasAttribute('hidden')) {
      el.hidden = true;
    }
  });
}


/* ==========================================================================
   6. BACKEND (API) FUNCTIONS
   --------------------------------------------------------------------------
   Every function in this section talks to the backend described in the
   project brief's "integration contract" (POST /api/auth/signup, etc).
   THESE ENDPOINTS ARE NOT ASSUMED TO EXIST YET. Until a real backend is
   connected, every call below will fail to reach the network, and we
   treat that failure honestly (see apiRequest's catch block) instead of
   pretending the feature worked.

   credentials: 'include' is used on every call so that, once a real
   backend is connected, its secure HttpOnly session cookie is sent
   automatically. We never read, write or store that cookie ourselves —
   the browser and the backend handle it.
   ========================================================================== */

// Low-level fetch wrapper used by every API_* function below.
// Returns a Promise that resolves to the parsed JSON body on success.
// On failure it throws an Error whose `.isNetworkError` flag tells the
// caller whether the backend could not be reached at all (network error,
// so we are in "demo mode" for this feature) or whether the backend was
// reached but responded with an error (e.g. wrong password).
async function apiRequest(path, options) {
  const settings = options || {};
  let response;

  try {
    response = await fetch(API_BASE_URL + path, {
      method: settings.method || 'GET',
      headers: Object.assign(
        { 'Content-Type': 'application/json' },
        settings.headers || {}
      ),
      credentials: 'include', // send/receive the secure session cookie
      body: settings.body ? JSON.stringify(settings.body) : undefined
    });
  } catch (networkError) {
    // fetch() itself throws only when the request could not be sent at
    // all: no backend listening, offline, CORS blocked, etc.
    noteDemoMode();
    const error = new Error('Could not reach the CINEMATRIX server.');
    error.isNetworkError = true;
    throw error;
  }

  let body = null;
  try {
    body = await response.json();
  } catch (parseError) {
    body = null; // an empty or non-JSON response body is fine for some calls
  }

  if (!response.ok) {
    const message = (body && body.message) ? body.message : 'The server reported an error (' + response.status + ').';
    const error = new Error(message);
    error.isNetworkError = false;
    error.status = response.status;
    throw error;
  }

  return body;
}

// Shows a single, honest "no backend connected" notice the first time any
// feature discovers the backend is unreachable, instead of a separate
// alarming message for every single feature.
function noteDemoMode() {
  if (demoModeNoticeShown) {
    return;
  }
  demoModeNoticeShown = true;
  showToast(
    'Running in demo mode: no backend is connected yet, so accounts, ratings and reviews are simulated on this device only.',
    'info'
  );
}

// ---- Auth -----------------------------------------------------------------

function apiSignup(payload) {
  return apiRequest('/auth/signup', { method: 'POST', body: payload });
}

function apiLogin(payload) {
  return apiRequest('/auth/login', { method: 'POST', body: payload });
}

function apiLogout() {
  return apiRequest('/auth/logout', { method: 'POST' });
}

function apiGetMe() {
  return apiRequest('/auth/me', { method: 'GET' });
}

function apiVerifyEmail(token) {
  return apiRequest('/auth/verify-email', { method: 'POST', body: { token: token } });
}

function apiResendVerification() {
  return apiRequest('/auth/resend-verification', { method: 'POST' });
}

function apiForgotPassword(email) {
  return apiRequest('/auth/forgot-password', { method: 'POST', body: { email: email } });
}

// ---- Profile ----------------------------------------------------------------

function apiUpdateProfile(payload) {
  return apiRequest('/users/me', { method: 'PUT', body: payload });
}

// Account deletion is the natural counterpart of PUT /api/users/me from
// the brief's integration contract; it is not spelled out as its own line
// in the contract, but "Account deletion request" is an explicit
// requirement, so we call the matching REST endpoint for the same
// resource.
function apiDeleteAccount(payload) {
  return apiRequest('/users/me', { method: 'DELETE', body: payload });
}

// ---- Watchlist --------------------------------------------------------------

function apiGetWatchlist() {
  return apiRequest('/watchlist', { method: 'GET' });
}

function apiAddToWatchlist(movieId) {
  return apiRequest('/watchlist', { method: 'POST', body: { movieId: movieId } });
}

function apiRemoveFromWatchlist(movieId) {
  return apiRequest('/watchlist', { method: 'DELETE', body: { movieId: movieId } });
}

// ---- Ratings ------------------------------------------------------------

function apiGetRatings(movieId) {
  return apiRequest('/ratings?movieId=' + encodeURIComponent(movieId), { method: 'GET' });
}

function apiSubmitRating(movieId, rating) {
  return apiRequest('/ratings', { method: 'POST', body: { movieId: movieId, rating: rating } });
}

// ---- Reviews --------------------------------------------------------------

function apiGetReviews(movieId) {
  return apiRequest('/reviews?movieId=' + encodeURIComponent(movieId), { method: 'GET' });
}

function apiSubmitReview(payload) {
  return apiRequest('/reviews', { method: 'POST', body: payload });
}

function apiDeleteReview(reviewId) {
  return apiRequest('/reviews', { method: 'DELETE', body: { reviewId: reviewId } });
}

// ---- Reports (content, reviews, accounts, issues) --------------------------

function apiSubmitReport(payload) {
  return apiRequest('/reports', { method: 'POST', body: payload });
}


/* ==========================================================================
   7. NAVIGATION / VIEW ROUTING
   --------------------------------------------------------------------------
   index.html is a single page with several "view" sections
   (#view-home, #view-browse, #view-genres, #view-top10, #view-profile,
   #view-privacy, #view-terms, #view-info), each marked with a `hidden`
   attribute when it is not the active one. Links across the page use
   data-nav="home" | "browse" | "genres" | "top10" | "watchlist" |
   "profile" | "privacy" | "terms" | "info", so a single delegated click
   listener can handle every navigation link on the page, instead of
   attaching a separate listener to each one.
   ========================================================================== */

const VIEW_NAMES = ['home', 'browse', 'genres', 'top10', 'profile', 'privacy', 'terms', 'info'];

function showView(viewName) {
  VIEW_NAMES.forEach(function (name) {
    const section = document.querySelector('[data-view="' + name + '"]');
    if (section) {
      section.hidden = (name !== viewName);
    }
  });

  // Keep the header's "current page" link in sync for screen-reader users.
  document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
    const isCurrent = link.getAttribute('data-nav') === viewName;
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Send focus to the main content region so keyboard and screen-reader
  // users land at the top of the new view, and scroll it into view.
  const main = byId('main-content');
  if (main) {
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Close the mobile nav panel after following a link, if it was open.
  closeMobileNav();
}

// Reads the part of a click target that matters for navigation
// (data-nav plus any extra filter hints like data-type / data-genre /
// data-profile-tab / data-scroll) and performs the corresponding
// navigation. This single function is what every data-nav link on the
// page ultimately triggers.
// "watchlist" is not itself a <div data-view="..."> section (it is a
// shortcut straight into the Profile view's Watchlist tab), so it has to
// be allowed here as well as the real view names.
const KNOWN_NAV_VALUES = VIEW_NAMES.concat(['watchlist']);

function handleNavClick(link) {
  const viewName = link.getAttribute('data-nav');
  if (!viewName || KNOWN_NAV_VALUES.indexOf(viewName) === -1) {
    return;
  }

  if (viewName === 'watchlist') {
    // "My Watchlist" is a shortcut into the Profile view's Watchlist tab.
    showView('profile');
    setProfileTab('watchlist');
    renderProfileView();
    return;
  }

  if (viewName === 'browse') {
    const type = link.getAttribute('data-type');
    const genre = link.getAttribute('data-genre');
    if (type) {
      setBrowseType(type);
    }
    if (genre) {
      browseState.genre = genre;
    }
    showView('browse');
    syncFilterFormFromState();
    applyFilters();
    return;
  }

  if (viewName === 'profile') {
    showView('profile');
    const tab = link.getAttribute('data-profile-tab');
    if (tab) {
      setProfileTab(tab);
    }
    renderProfileView();
    return;
  }

  if (viewName === 'top10') {
    showView('top10');
    renderTop10View(currentTop10Category || MOVIE_CATEGORY_NAMES[0]);
    return;
  }

  if (viewName === 'genres') {
    showView('genres');
    renderGenreDirectory();
    return;
  }

  showView(viewName);

  // A few footer links point at an anchor within the Info view
  // (About / Contact / Content info) via data-scroll.
  const scrollTarget = link.getAttribute('data-scroll');
  if (scrollTarget) {
    const el = byId(scrollTarget);
    if (el) {
      // Let the view become visible first, then scroll to the section.
      setTimeout(function () {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  }
}

function initNavigation() {
  document.addEventListener('click', function (event) {
    const link = event.target.closest('[data-nav]');
    if (!link) {
      return;
    }
    event.preventDefault();
    handleNavClick(link);
  });

  // Mobile nav toggle button.
  const toggle = byId('nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      byId('nav-panel').classList.toggle('is-open', !isOpen);
    });
  }
}

// The signed-in "Account" menu in the header (avatar + name) opens a
// small dropdown list (My Watchlist / My Ratings / My Reviews / Account
// Settings / Logout). It is its own disclosure widget, separate from the
// mobile hamburger panel.
function initUserMenu() {
  const toggle = byId('user-menu-toggle');
  const list = byId('user-menu-list');
  if (!toggle || !list) {
    return;
  }

  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    list.hidden = isOpen;
  });

  // Clicking any link inside the menu, or anywhere outside it, closes it
  // (clicking the toggle button itself is handled separately, above).
  document.addEventListener('click', function (event) {
    if (list.hidden || toggle.contains(event.target)) {
      return;
    }
    list.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  });

  // Escape closes it too, for keyboard users.
  list.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      list.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

function closeMobileNav() {
  const toggle = byId('nav-toggle');
  const panel = byId('nav-panel');
  if (toggle && toggle.getAttribute('aria-expanded') === 'true') {
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (panel) {
    panel.classList.remove('is-open');
  }
}


/* ==========================================================================
   8. HOME PAGE RENDERING
   ========================================================================== */

// The 24 movie/TV categories, in the same order as the source document's
// table of contents. "Actors" (the document's 25th category) is handled
// on its own in the Top 10 view, since actors are not movies.
const MOVIE_CATEGORY_NAMES = [
  'Overall Greatest Movies', 'Anime', 'Horror Films', 'Science-Fiction Films',
  'Thriller Films', 'Crime Films', 'Musical Films', 'Mythological Films',
  'Romance Films', 'Biographical Films', 'Short Films', 'Marvel Films',
  'Pixar Films', 'Cartoon / Animated Films', 'TV Shows', 'Streaming / Web Series',
  'Indian Movies', 'Hollywood Movies', 'Telugu Movies', 'Malayalam Movies',
  'Bhojpuri Movies', 'French Movies', 'Indonesian Movies',
  'Theatrical Releases (28 Nov-13 Dec 2026)'
];

// Builds one movie card (a <article class="movie-card">) by cloning the
// shared <template id="movie-card-template">. Re-using one template keeps
// every card's markup consistent with index.html/style.css without this
// file having to build HTML strings by hand.
function createMovieCardElement(movie) {
  const template = byId('movie-card-template');
  const card = template.content.firstElementChild.cloneNode(true);

  card.setAttribute('data-title-id', String(movie.id));

  const poster = card.querySelector('.card-poster');
  poster.src = getPosterUrl(movie);
  poster.alt = movie.title + ' poster';

  const badge = card.querySelector('.card-badge');
  if (movie.status === 'upcoming') {
    badge.hidden = false;
    badge.textContent = 'Coming soon';
  }

  card.querySelector('.card-title').textContent = movie.title;
  card.querySelector('.card-year').textContent = String(movie.year);
  card.querySelector('.card-genre').textContent = movie.genres.length > 0 ? movie.genres[0] : typeLabel(movie.type);

  const ratingValue = card.querySelector('.card-rating-value');
  if (movie.rating === null) {
    ratingValue.textContent = 'TBA';
  } else {
    ratingValue.textContent = movie.rating.toFixed(1);
  }

  const watchlistButton = card.querySelector('[data-action="toggle-watchlist"]');
  updateWatchlistButton(watchlistButton, movie.id);

  return card;
}

// Renders a list of movies into a grid container, replacing whatever was
// there before. Used by every grid on the site (featured, upcoming,
// browse results, mood results, watchlist). Shows `emptyMessage` text
// instead of cards when the list is empty, so an empty dataset never
// leaves a blank, confusing hole in the page.
function renderMovieGrid(container, movieList, emptyMessage) {
  if (!container) {
    return;
  }
  container.textContent = '';

  if (!movieList || movieList.length === 0) {
    if (emptyMessage) {
      const p = document.createElement('p');
      p.className = 'empty-inline';
      p.textContent = emptyMessage;
      container.appendChild(p);
    }
    return;
  }

  const fragment = document.createDocumentFragment();
  movieList.forEach(function (movie) {
    fragment.appendChild(createMovieCardElement(movie));
  });
  container.appendChild(fragment);
}

function renderFeatured() {
  const released = MOVIES.filter(function (m) { return m.status === 'released'; });
  const topRated = released.slice().sort(function (a, b) { return b.rating - a.rating; });
  renderMovieGrid(byId('featured-grid'), topRated.slice(0, 10), 'No featured titles available right now.');
}

function renderUpcoming() {
  const upcoming = MOVIES.filter(function (m) { return m.status === 'upcoming'; });
  renderMovieGrid(byId('upcoming-grid'), upcoming, 'No upcoming releases are listed for this window yet.');
}

function renderTop10Preview() {
  const grid = byId('top10-preview-grid');
  if (!grid) {
    return;
  }
  grid.textContent = '';

  // A short preview: the first 8 categories, each linking into the full
  // Top 10 view (which offers every category via its own tabs).
  const preview = MOVIE_CATEGORY_NAMES.slice(0, 8);
  const fragment = document.createDocumentFragment();

  preview.forEach(function (categoryName) {
    const topTitle = MOVIES.find(function (m) { return m.categories.indexOf(categoryName) !== -1; });

    const a = document.createElement('a');
    a.className = 'category-card';
    a.href = '#top10';
    a.setAttribute('data-nav', 'top10');
    a.setAttribute('data-category', categoryName);

    const name = document.createElement('span');
    name.className = 'category-name';
    name.textContent = categoryName;

    const desc = document.createElement('span');
    desc.className = 'category-desc';
    desc.textContent = topTitle ? ('#1: ' + topTitle.title) : 'View this list';

    a.appendChild(name);
    a.appendChild(desc);
    fragment.appendChild(a);
  });

  grid.appendChild(fragment);
}

// "Discover Something New": picks one random released title and shows a
// small preview card in #hero-spotlight with a button that opens its full
// details dialog.
function discoverRandomMovie() {
  const spotlight = byId('hero-spotlight');
  if (!spotlight) {
    return;
  }
  const released = MOVIES.filter(function (m) { return m.status === 'released'; });
  if (released.length === 0) {
    return;
  }
  const pick = released[Math.floor(Math.random() * released.length)];

  spotlight.textContent = '';
  const card = document.createElement('div');
  card.className = 'spotlight-card';

  const heading = document.createElement('p');
  heading.className = 'spotlight-label';
  heading.textContent = 'Why not try…';

  const title = document.createElement('p');
  title.className = 'spotlight-title';
  title.textContent = pick.title + ' (' + pick.year + ')';

  const blurb = document.createElement('p');
  blurb.className = 'spotlight-blurb';
  blurb.textContent = pick.plot;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn-outline btn-small';
  button.textContent = 'View details';
  button.addEventListener('click', function () {
    openMovieDetails(pick.id);
  });

  card.appendChild(heading);
  card.appendChild(title);
  card.appendChild(blurb);
  card.appendChild(button);
  spotlight.appendChild(card);
}

function renderHomeView() {
  renderFeatured();
  renderTop10Preview();
  renderUpcoming();
}


/* ==========================================================================
   9. SEARCH
   --------------------------------------------------------------------------
   One search box feeds both the header and the hero section. Both submit
   into the Browse view with the typed text applied as a search filter.
   A title/actor/genre/language/year match is considered a hit — see
   matchesSearchQuery().
   ========================================================================== */

function matchesSearchQuery(movie, query) {
  const needle = query.trim().toLowerCase();
  if (needle === '') {
    return true;
  }
  if (movie.title.toLowerCase().indexOf(needle) !== -1) {
    return true;
  }
  if (movie.cast.some(function (name) { return name.toLowerCase().indexOf(needle) !== -1; })) {
    return true;
  }
  if (movie.genres.some(function (genre) { return genre.toLowerCase().indexOf(needle) !== -1; })) {
    return true;
  }
  if (movie.language.toLowerCase().indexOf(needle) !== -1) {
    return true;
  }
  if (String(movie.year).indexOf(needle) !== -1) {
    return true;
  }
  return false;
}

function performSearch(query) {
  browseState.search = query;
  browseState.visibleCount = RESULTS_PAGE_SIZE;
  showView('browse');
  syncFilterFormFromState();
  applyFilters();
}

function initSearch() {
  const headerForm = byId('header-search-form');
  const headerInput = byId('header-search-input');
  if (headerForm) {
    headerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      performSearch(headerInput.value);
    });
  }

  const heroForm = byId('hero-search-form');
  const heroInput = byId('hero-search-input');
  if (heroForm) {
    heroForm.addEventListener('submit', function (event) {
      event.preventDefault();
      performSearch(heroInput.value);
    });
  }

  // Live search as you type in the Browse view's own search field,
  // debounced so we do not re-render the grid on every keystroke.
  const filterSearchInput = byId('filter-search');
  if (filterSearchInput) {
    filterSearchInput.addEventListener('input', debounce(function () {
      browseState.search = filterSearchInput.value;
      browseState.visibleCount = RESULTS_PAGE_SIZE;
      applyFilters();
    }, SEARCH_DEBOUNCE_MS));
  }
}


/* ==========================================================================
   10. FILTERS (genre, mood, language, year, type) + SORTING
   --------------------------------------------------------------------------
   All filters live together in `browseState` (section 2) so that search,
   the type tabs, the filter form and the quick genre chips can all be
   combined — applyFilters() always re-reads the whole state and
   re-computes the result list from scratch, rather than each control
   trying to patch the grid individually.
   ========================================================================== */

// Collects the distinct, sorted values used to populate the genre,
// language and year <select> elements and the quick genre chips.
function getDistinctGenres() {
  const set = new Set();
  MOVIES.forEach(function (m) { m.genres.forEach(function (g) { set.add(g); }); });
  return Array.from(set).sort();
}

function getDistinctLanguages() {
  const set = new Set();
  MOVIES.forEach(function (m) {
    if (m.language && m.language !== 'TBA') {
      set.add(m.language);
    }
  });
  return Array.from(set).sort();
}

function getDistinctYears() {
  const set = new Set();
  MOVIES.forEach(function (m) { set.add(m.year); });
  return Array.from(set).sort(function (a, b) { return b - a; });
}

// Fills in the <option> elements for the Browse filter <select>s, and the
// quick genre filter chips. Called once on start-up — the dataset never
// changes while the page is open, so these never need rebuilding.
function populateFilterOptions() {
  const genreSelect = byId('filter-genre');
  getDistinctGenres().forEach(function (genre) {
    const option = document.createElement('option');
    option.value = genre;
    option.textContent = genre;
    genreSelect.appendChild(option);
  });

  const moodSelect = byId('filter-mood');
  MOOD_LIST.forEach(function (mood) {
    const option = document.createElement('option');
    option.value = mood;
    option.textContent = moodDisplayLabel(mood);
    moodSelect.appendChild(option);
  });

  const languageSelect = byId('filter-language');
  getDistinctLanguages().forEach(function (language) {
    const option = document.createElement('option');
    option.value = language;
    option.textContent = language;
    languageSelect.appendChild(option);
  });

  const yearSelect = byId('filter-year');
  getDistinctYears().forEach(function (year) {
    const option = document.createElement('option');
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.appendChild(option);
  });

  // Quick genre chips mirror the genre <select>, as an alternative, faster
  // way to pick a genre.
  const genreChips = byId('genre-chips');
  if (genreChips) {
    getDistinctGenres().forEach(function (genre) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.setAttribute('data-genre-chip', genre);
      chip.setAttribute('aria-pressed', 'false');
      chip.textContent = genre;
      genreChips.appendChild(chip);
    });
  }
}

// Mood values are stored in kebab-case (e.g. "mind-bending") to match the
// data-mood attributes already in index.html; this turns one back into
// its friendly label (e.g. "Mind-bending") for <option> text.
function moodDisplayLabel(mood) {
  return mood.split('-').map(function (word, index) {
    if (index === 0) {
      return word[0].toUpperCase() + word.slice(1);
    }
    return word;
  }).join('-');
}

// A single movie matches the current browse filters only if it passes
// every active filter — this is what lets filters "combine".
function movieMatchesBrowseState(movie) {
  if (!matchesSearchQuery(movie, browseState.search)) {
    return false;
  }
  if (browseState.type !== 'all' && movie.type !== browseState.type) {
    return false;
  }
  if (browseState.genre && movie.genres.indexOf(browseState.genre) === -1) {
    return false;
  }
  if (browseState.mood && movie.mood.indexOf(moodDisplayLabel(browseState.mood)) === -1) {
    return false;
  }
  if (browseState.language && movie.language !== browseState.language) {
    return false;
  }
  if (browseState.year && String(movie.year) !== browseState.year) {
    return false;
  }
  return true;
}

function sortMovies(movieList, sortKey) {
  const list = movieList.slice();
  switch (sortKey) {
    case 'rating-asc':
      return list.sort(function (a, b) { return ratingForSort(a) - ratingForSort(b); });
    case 'year-desc':
      return list.sort(function (a, b) { return b.year - a.year; });
    case 'year-asc':
      return list.sort(function (a, b) { return a.year - b.year; });
    case 'title-asc':
      return list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    case 'title-desc':
      return list.sort(function (a, b) { return b.title.localeCompare(a.title); });
    case 'rating-desc':
    default:
      return list.sort(function (a, b) { return ratingForSort(b) - ratingForSort(a); });
  }
}

// Upcoming titles have no reference rating yet; treat that as "lowest"
// for rating sorts so they settle to the end rather than the start.
function ratingForSort(movie) {
  return movie.rating === null ? -1 : movie.rating;
}

// Re-reads browseState, filters + sorts the full MOVIES list, and renders
// the first "page" of results into #movie-grid. This is the single
// function every filter control calls after changing browseState.
function applyFilters() {
  const grid = byId('movie-grid');
  const resultsCount = byId('results-count');
  const emptyState = byId('empty-results');
  const loadMoreButton = byId('btn-load-more');

  grid.setAttribute('aria-busy', 'true');

  const matched = MOVIES.filter(movieMatchesBrowseState);
  const sorted = sortMovies(matched, browseState.sort);
  const visible = sorted.slice(0, browseState.visibleCount);

  if (sorted.length === 0) {
    grid.textContent = '';
    emptyState.hidden = false;
    resultsCount.textContent = 'No titles match your filters.';
    loadMoreButton.hidden = true;
  } else {
    emptyState.hidden = true;
    renderMovieGrid(grid, visible, '');
    resultsCount.textContent = 'Showing ' + visible.length + ' of ' + sorted.length + ' title' + (sorted.length === 1 ? '' : 's');
    loadMoreButton.hidden = visible.length >= sorted.length;
  }

  byId('browse-summary').textContent = describeActiveFilters();

  grid.setAttribute('aria-busy', 'false');
}

// Builds the short "Showing all titles" / "Showing: Horror, 2016" summary
// line, and reflects active filters as classes/attributes on their
// controls, per the requirement that "selected filters should be visibly
// reflected in the HTML through suitable classes or attributes".
function describeActiveFilters() {
  const parts = [];
  if (browseState.search) { parts.push('"' + browseState.search + '"'); }
  if (browseState.type !== 'all') { parts.push(typeLabel(browseState.type)); }
  if (browseState.genre) { parts.push(browseState.genre); }
  if (browseState.mood) { parts.push(moodDisplayLabel(browseState.mood) + ' mood'); }
  if (browseState.language) { parts.push(browseState.language); }
  if (browseState.year) { parts.push(browseState.year); }

  // Reflect filter state onto the controls themselves.
  document.querySelectorAll('#type-tabs .chip').forEach(function (chip) {
    const isActive = chip.getAttribute('data-type') === browseState.type;
    chip.classList.toggle('is-active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });
  document.querySelectorAll('#genre-chips .chip').forEach(function (chip) {
    const isActive = chip.getAttribute('data-genre-chip') === browseState.genre;
    chip.classList.toggle('is-active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });
  const movieSection = byId('movies');
  if (movieSection) {
    movieSection.setAttribute('data-active-type', browseState.type);
    movieSection.setAttribute('data-active-genre', browseState.genre || '');
  }

  return parts.length === 0 ? 'Showing all titles' : 'Showing: ' + parts.join(', ');
}

function setBrowseType(type) {
  browseState.type = type;
  byId('filter-type').value = type;
}

// Keeps the filter <select>/<input> controls visibly in sync with
// browseState, e.g. after a category-card link on the home page jumps
// straight into Browse with a filter already applied.
function syncFilterFormFromState() {
  byId('filter-search').value = browseState.search;
  byId('filter-genre').value = browseState.genre;
  byId('filter-mood').value = browseState.mood;
  byId('filter-language').value = browseState.language;
  byId('filter-year').value = browseState.year;
  byId('filter-type').value = browseState.type;
  byId('sort-by').value = browseState.sort;
}

function clearAllFilters() {
  browseState = {
    search: '',
    genre: '',
    mood: '',
    language: '',
    year: '',
    type: 'all',
    sort: 'rating-desc',
    visibleCount: RESULTS_PAGE_SIZE
  };
  syncFilterFormFromState();
  applyFilters();
}

function initFilters() {
  populateFilterOptions();

  byId('type-tabs').addEventListener('click', function (event) {
    const chip = event.target.closest('.chip');
    if (!chip) { return; }
    setBrowseType(chip.getAttribute('data-type'));
    browseState.visibleCount = RESULTS_PAGE_SIZE;
    applyFilters();
  });

  byId('genre-chips').addEventListener('click', function (event) {
    const chip = event.target.closest('.chip');
    if (!chip) { return; }
    const genre = chip.getAttribute('data-genre-chip');
    // Clicking the already-selected chip clears the genre filter.
    browseState.genre = (browseState.genre === genre) ? '' : genre;
    byId('filter-genre').value = browseState.genre;
    browseState.visibleCount = RESULTS_PAGE_SIZE;
    applyFilters();
  });

  const filterForm = byId('filter-form');
  filterForm.addEventListener('change', function (event) {
    const field = event.target;
    if (field.id === 'filter-genre') { browseState.genre = field.value; }
    else if (field.id === 'filter-mood') { browseState.mood = field.value; }
    else if (field.id === 'filter-language') { browseState.language = field.value; }
    else if (field.id === 'filter-year') { browseState.year = field.value; }
    else if (field.id === 'filter-type') { setBrowseType(field.value); }
    else if (field.id === 'sort-by') { browseState.sort = field.value; }
    else { return; }
    browseState.visibleCount = RESULTS_PAGE_SIZE;
    applyFilters();
  });
  // Prevent accidental full-page form submission (e.g. pressing Enter in
  // the search field inside this form).
  filterForm.addEventListener('submit', function (event) { event.preventDefault(); });

  byId('btn-clear-filters').addEventListener('click', clearAllFilters);
  byId('btn-empty-reset').addEventListener('click', clearAllFilters);

  byId('btn-load-more').addEventListener('click', function () {
    browseState.visibleCount += RESULTS_PAGE_SIZE;
    applyFilters();
  });
}


/* ==========================================================================
   11. MOOD DISCOVERY (home page)
   ========================================================================== */

function initMoodDiscovery() {
  const moodList = byId('mood-list');
  if (!moodList) {
    return;
  }
  moodList.addEventListener('click', function (event) {
    const button = event.target.closest('.mood-card');
    if (!button) { return; }

    const mood = button.getAttribute('data-mood');
    const alreadyActive = button.classList.contains('is-active');

    // Clear any other active mood button, then toggle this one (clicking
    // the active mood again clears the selection entirely).
    moodList.querySelectorAll('.mood-card').forEach(function (b) {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });

    const resultsContainer = byId('mood-results');
    if (alreadyActive) {
      renderMovieGrid(resultsContainer, [], '');
      return;
    }

    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');

    const moodLabel = moodDisplayLabel(mood);
    const matches = MOVIES.filter(function (m) { return m.mood.indexOf(moodLabel) !== -1; });
    renderMovieGrid(resultsContainer, matches, 'Nothing tagged "' + moodLabel + '" yet — try another mood.');
  });
}


/* ==========================================================================
   12. GENRES PAGE
   ========================================================================== */

function renderGenreDirectory() {
  const directory = byId('genre-directory');
  if (!directory) {
    return;
  }
  directory.textContent = '';

  const fragment = document.createDocumentFragment();
  getDistinctGenres().forEach(function (genre) {
    const count = MOVIES.filter(function (m) { return m.genres.indexOf(genre) !== -1; }).length;

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'category-card';
    a.href = '#movies';
    a.setAttribute('data-nav', 'browse');
    a.setAttribute('data-genre', genre);

    const name = document.createElement('span');
    name.className = 'category-name';
    name.textContent = genre;

    const desc = document.createElement('span');
    desc.className = 'category-desc';
    desc.textContent = count + ' title' + (count === 1 ? '' : 's');

    a.appendChild(name);
    a.appendChild(desc);
    li.appendChild(a);
    fragment.appendChild(li);
  });
  directory.appendChild(fragment);
}


/* ==========================================================================
   13. TOP 10 LISTS PAGE
   --------------------------------------------------------------------------
   One tab per category (24 movie/TV categories plus "Actors"). Selecting a
   tab renders that category's ranked list of (up to) 10 entries using the
   shared <template id="top10-entry-template">.
   ========================================================================== */

function initTop10Tabs() {
  const tabsContainer = byId('top10-tabs');
  if (!tabsContainer) {
    return;
  }
  tabsContainer.textContent = '';

  const allTabNames = MOVIE_CATEGORY_NAMES.concat(['Actors']);
  allTabNames.forEach(function (categoryName) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.setAttribute('data-category-tab', categoryName);
    chip.setAttribute('aria-pressed', 'false');
    chip.textContent = categoryName;
    tabsContainer.appendChild(chip);
  });

  tabsContainer.addEventListener('click', function (event) {
    const chip = event.target.closest('.chip');
    if (!chip) { return; }
    renderTop10View(chip.getAttribute('data-category-tab'));
  });
}

function renderTop10View(categoryName) {
  currentTop10Category = categoryName;

  document.querySelectorAll('#top10-tabs .chip').forEach(function (chip) {
    const isActive = chip.getAttribute('data-category-tab') === categoryName;
    chip.classList.toggle('is-active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });

  byId('top10-list-title').textContent = categoryName;

  const list = byId('top10-list');
  list.textContent = '';
  const template = byId('top10-entry-template');
  const fragment = document.createDocumentFragment();

  if (categoryName === 'Actors') {
    byId('top10-list-desc').textContent = 'Ten influential performers named in the source collection, not a measurable ranking.';
    PEOPLE.forEach(function (person) {
      const li = template.content.firstElementChild.cloneNode(true);
      li.setAttribute('data-title-id', '');
      li.querySelector('.ranked-open').removeAttribute('data-action');
      li.querySelector('.ranked-open').disabled = true;
      const years = person.deathYear ? (person.birthYear + '-' + person.deathYear) : (person.birthYear + '-present');
      li.querySelector('.ranked-title').textContent = person.name + ' (' + years + ')';
      li.querySelector('.ranked-meta').textContent = 'Notable films: ' + person.notableFilms.join(', ');
      fragment.appendChild(li);
    });
  } else {
    let note = 'Curated order — reputation, audience response, influence and watchability, not a single objective ranking.';
    if (categoryName === 'Bhojpuri Movies') {
      note += ' Ratings for this category are based on very small IMDb vote counts and are especially volatile.';
    }
    if (categoryName === 'Theatrical Releases (28 Nov-13 Dec 2026)') {
      note = 'Announced/listed releases for this window — not a ranking. Dates can shift, so confirm with your local cinema-booking app.';
    }
    byId('top10-list-desc').textContent = note;

    const entries = MOVIES.filter(function (m) { return m.categories.indexOf(categoryName) !== -1; });
    entries.forEach(function (movie) {
      const li = template.content.firstElementChild.cloneNode(true);
      li.setAttribute('data-title-id', String(movie.id));
      li.querySelector('.ranked-title').textContent = movie.title + ' (' + movie.year + ')';
      li.querySelector('.ranked-meta').textContent = movie.rating === null ? 'TBA' : (movie.rating.toFixed(1) + ' / 10');
      fragment.appendChild(li);
    });
  }

  list.appendChild(fragment);
}

function initTop10Delegation() {
  // One delegated listener opens movie details from any ranked-list entry
  // on the page (works for both the Top 10 view and any future reuse).
  document.addEventListener('click', function (event) {
    const opener = event.target.closest('[data-action="open-details"]');
    if (!opener) { return; }
    const card = opener.closest('[data-title-id]');
    if (!card) { return; }
    const titleId = card.getAttribute('data-title-id');
    if (titleId) {
      openMovieDetails(titleId);
    }
  });
}


/* ==========================================================================
   14. MOVIE DETAILS DIALOG
   ========================================================================== */

// Opens #movie-dialog filled in with everything we know about one movie.
// Also kicks off the (async) loading of its reviews and fresh rating
// data, so the dialog opens immediately with what we already have and
// fills in the rest as it arrives.
function openMovieDetails(movieId) {
  const movie = findMovieById(movieId);
  if (!movie) {
    showToast('That title could not be found.', 'error');
    return;
  }
  currentDetailMovieId = movie.id;

  byId('detail-title').textContent = movie.title;
  byId('detail-body').setAttribute('data-title-id', String(movie.id));

  const poster = byId('detail-poster');
  poster.src = getPosterUrl(movie);
  poster.alt = movie.title + ' poster';

  byId('detail-year').textContent = String(movie.year);
  byId('detail-type').textContent = typeLabel(movie.type);
  byId('detail-runtime').textContent = ''; // not supplied by the source document

  const genreList = byId('detail-genres');
  genreList.textContent = '';
  if (movie.genres.length === 0) {
    const li = document.createElement('li');
    li.className = 'tag';
    li.textContent = movie.status === 'upcoming' ? 'Genre not announced yet' : 'Unclassified';
    genreList.appendChild(li);
  } else {
    movie.genres.forEach(function (genre) {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = genre;
      genreList.appendChild(li);
    });
  }

  byId('detail-plot').textContent = movie.plot || 'A plot summary is not available yet.';

  byId('detail-cast').textContent = movie.cast.length > 0
    ? movie.cast.join(', ')
    : 'Cast information not yet verified.';
  byId('detail-director').textContent = movie.director
    ? movie.director
    : 'Director information not yet verified.';

  byId('detail-reference-rating').textContent = formatRating(movie.rating);
  byId('detail-reference-source').textContent = movie.ratingSource || '';

  renderCommunityRatingDisplay(movie.id);
  renderTrailer(movie);
  renderUserRatingControl(movie.id);

  const addButton = byId('btn-watchlist-add');
  const removeButton = byId('btn-watchlist-remove');
  updateWatchlistButton(addButton, movie.id);
  updateWatchlistButton(removeButton, movie.id);

  loadReviewsForMovie(movie.id);
  loadRatingsForMovie(movie.id);

  openDialog('movie-dialog');
}

function renderTrailer(movie) {
  const container = byId('trailer-container');
  const empty = byId('trailer-empty');
  container.textContent = '';

  // Only ever embed a trailer URL that is clearly an official YouTube
  // link (no other host, and never a direct video/file link), and only
  // when the dataset actually has one verified. The supplied document
  // did not include verified trailer links, so this currently always
  // falls back to the "not available yet" message — but the embedding
  // logic is ready for when a verified, authorized trailer URL is added.
  const embedUrl = getYouTubeEmbedUrl(movie.trailerUrl);
  if (embedUrl) {
    empty.hidden = true;
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = movie.title + ' official trailer';
    iframe.width = '100%';
    iframe.height = '315';
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('loading', 'lazy');
    container.appendChild(iframe);
  } else {
    empty.hidden = false;
  }
}

// Converts a YouTube watch/share URL into an embeddable URL, but ONLY if
// the host is really youtube.com or youtu.be — this keeps us from ever
// embedding (or trusting) an arbitrary, possibly pirated, video link.
function getYouTubeEmbedUrl(url) {
  if (!url) {
    return null;
  }
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      return 'https://www.youtube.com/embed' + parsed.pathname;
    }
    if (parsed.hostname === 'www.youtube.com' || parsed.hostname === 'youtube.com') {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return 'https://www.youtube.com/embed/' + videoId;
      }
    }
  } catch (error) {
    return null;
  }
  return null;
}


/* ==========================================================================
   15. RATINGS
   --------------------------------------------------------------------------
   IMPORTANT DESIGN NOTE: the project brief asks for a 1-10 rating scale,
   but the supplied movie-details dialog only has five star radio inputs
   (#rate-1 .. #rate-5, values 1-5) — we build on the real HTML rather
   than inventing new controls for it. So each star is worth 2 points: a
   3-star pick saves as a 6/10, a 5-star pick saves as 10/10. This keeps
   the actual control in index.html while still reporting on the 1-10
   scale everywhere a rating is displayed.

   The separate #review-form rating <select> (1-5, "Excellent" ... "Poor")
   is the rating a user attaches to their written review, shown next to
   that review — it is intentionally kept separate from the single
   overall "Cinematrix community rating" figure so the two numbers are
   never confused with each other.
   ========================================================================== */

function starsToTenPointScale(stars) {
  return clamp(stars * 2, 2, 10);
}

function tenPointScaleToStars(rating) {
  return clamp(Math.round(rating / 2), 1, 5);
}

// Fills in the star radios to reflect the signed-in user's own existing
// rating for this movie (if any), and shows/hides the login note.
function renderUserRatingControl(movieId) {
  const form = byId('rating-form');
  form.reset();
  resetFormMessages(form);

  const existingRating = myRatings[movieId];
  if (existingRating) {
    const stars = tenPointScaleToStars(existingRating);
    const radio = byId('rate-' + stars);
    if (radio) {
      radio.checked = true;
    }
  }
}

function renderCommunityRatingDisplay(movieId) {
  const stats = communityRatings[movieId];
  if (stats && stats.count > 0) {
    byId('detail-community-rating').textContent = formatRating(stats.average);
    byId('detail-rating-count').textContent = String(stats.count);
  } else {
    byId('detail-community-rating').textContent = demoModeNoticeShown
      ? 'Not available in this demo'
      : 'No community ratings yet';
    byId('detail-rating-count').textContent = '0';
  }
}

// Asks the backend for this movie's up-to-date community rating. In demo
// mode (no backend) this silently fails and we simply keep showing
// whatever renderCommunityRatingDisplay already rendered — we never
// invent a fake average.
async function loadRatingsForMovie(movieId) {
  try {
    const data = await apiGetRatings(movieId);
    if (data) {
      communityRatings[movieId] = { average: data.average, count: data.count };
      if (currentDetailMovieId === movieId) {
        renderCommunityRatingDisplay(movieId);
      }
    }
  } catch (error) {
    // Network/demo-mode failure already surfaced a toast elsewhere; for
    // ratings specifically we just quietly keep the "not available" state.
  }
}

async function submitUserRating(movieId, stars) {
  const message = byId('rating-message');
  const submitButton = byId('btn-submit-rating');
  const tenPointRating = starsToTenPointScale(stars);

  submitButton.disabled = true;
  submitButton.textContent = 'Saving…';
  message.textContent = '';

  // Prevent the exact same account from being counted twice: we always
  // store (and send) ONE rating per movie per user, so a resubmission
  // overwrites the previous value instead of adding a new vote.
  myRatings[movieId] = tenPointRating;

  try {
    const result = await apiSubmitRating(movieId, tenPointRating);
    if (result && typeof result.average === 'number') {
      communityRatings[movieId] = { average: result.average, count: result.count };
    }
    message.textContent = 'Your rating was saved.';
    showToast('Rating saved — thanks!', 'success');
  } catch (error) {
    if (error.isNetworkError) {
      // Demo mode: keep the rating on this device only, and say so.
      saveGuestRating(movieId, tenPointRating);
      message.textContent = 'Saved locally for this demo (no backend connected yet).';
    } else {
      message.textContent = error.message;
      showToast(error.message, 'error');
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Save rating';
    renderCommunityRatingDisplay(movieId);
  }
}

function saveGuestRating(movieId, rating) {
  const guestRatings = readLocalJson(STORAGE_KEYS.guestRatings, {});
  guestRatings[movieId] = rating;
  writeLocalJson(STORAGE_KEYS.guestRatings, guestRatings);
}

function initRatingForm() {
  const form = byId('rating-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('rating-form')) {
      return; // guard against double-clicks sending two requests
    }
    const checked = form.querySelector('input[name="user-rating"]:checked');
    if (!checked) {
      byId('rating-message').textContent = 'Pick a star rating first.';
      return;
    }
    if (!currentUser) {
      byId('rating-message').textContent = 'Log in to save your rating to your account (it will still be kept locally for this demo).';
    }
    formsCurrentlySubmitting.add('rating-form');
    submitUserRating(currentDetailMovieId, Number(checked.value)).finally(function () {
      formsCurrentlySubmitting.delete('rating-form');
    });
  });
}


/* ==========================================================================
   16. WATCHLIST
   ========================================================================== */

function isInWatchlist(movieId) {
  return watchlistIds.indexOf(Number(movieId)) !== -1;
}

function updateWatchlistButton(button, movieId) {
  if (!button) {
    return;
  }
  const inList = isInWatchlist(movieId);
  if (button.id === 'btn-watchlist-remove') {
    button.hidden = !inList;
  } else if (button.id === 'btn-watchlist-add') {
    button.hidden = inList;
  } else {
    // Card buttons: a single toggle button showing the current state.
    button.textContent = inList ? 'Remove from Watchlist' : 'Add to Watchlist';
    button.setAttribute('aria-pressed', String(inList));
    button.classList.toggle('is-active', inList);
  }
}

function updateWatchlistCounter() {
  const counter = byId('watchlist-counter');
  if (counter && counter.firstChild) {
    // The counter badge's markup is: "0<span class="visually-hidden">...".
    // We only ever replace that leading text node, so the hidden label
    // for screen readers is always preserved.
    counter.firstChild.textContent = String(watchlistIds.length);
  }
  const profileCount = byId('profile-watchlist-count');
  if (profileCount) {
    profileCount.textContent = String(watchlistIds.length);
  }
}

function getGuestWatchlist() {
  return readLocalJson(STORAGE_KEYS.guestWatchlist, []);
}

function setGuestWatchlist(ids) {
  writeLocalJson(STORAGE_KEYS.guestWatchlist, ids);
}

async function toggleWatchlist(movieId) {
  const id = Number(movieId);
  const currentlyIn = isInWatchlist(id);

  // Update local state optimistically so the UI feels instant…
  if (currentlyIn) {
    watchlistIds = watchlistIds.filter(function (existingId) { return existingId !== id; });
  } else {
    watchlistIds.push(id);
  }
  refreshAllWatchlistButtons();
  updateWatchlistCounter();

  // …then sync it to wherever it belongs: the backend for a signed-in
  // user, or localStorage for a guest.
  if (currentUser) {
    try {
      if (currentlyIn) {
        await apiRemoveFromWatchlist(id);
      } else {
        await apiAddToWatchlist(id);
      }
    } catch (error) {
      if (!error.isNetworkError) {
        showToast(error.message, 'error');
      }
      // Whether it's a network failure (demo mode) or a server error, we
      // still keep the change locally for this session rather than
      // snapping the UI back, since there's nowhere reliable to re-sync
      // from yet.
    }
  } else {
    setGuestWatchlist(watchlistIds);
  }

  showToast(currentlyIn ? 'Removed from your watchlist.' : 'Added to your watchlist.', 'success');

  if (byId('view-profile') && !byId('view-profile').hidden) {
    renderProfileView();
  }
}

function refreshAllWatchlistButtons() {
  document.querySelectorAll('[data-action="toggle-watchlist"]').forEach(function (button) {
    const card = button.closest('[data-title-id]');
    if (card) {
      updateWatchlistButton(button, card.getAttribute('data-title-id'));
    }
  });
  if (currentDetailMovieId !== null) {
    updateWatchlistButton(byId('btn-watchlist-add'), currentDetailMovieId);
    updateWatchlistButton(byId('btn-watchlist-remove'), currentDetailMovieId);
  }
}

// Loads the watchlist appropriate to who's signed in. Called on start-up
// and right after a successful login.
async function loadWatchlist() {
  if (currentUser) {
    try {
      const data = await apiGetWatchlist();
      watchlistIds = (data && data.movieIds) ? data.movieIds.map(Number) : [];
    } catch (error) {
      // Demo mode / server error: fall back to whatever this device has
      // stored as a guest, so the demo still shows something sensible.
      watchlistIds = getGuestWatchlist();
    }
  } else {
    watchlistIds = getGuestWatchlist();
  }
  refreshAllWatchlistButtons();
  updateWatchlistCounter();
}

// Offers to fold a guest's locally-stored watchlist into their account
// right after they log in, rather than silently losing it.
async function mergeGuestWatchlistIntoAccount() {
  const guestIds = getGuestWatchlist();
  if (guestIds.length === 0) {
    return;
  }
  try {
    for (const movieId of guestIds) {
      if (watchlistIds.indexOf(movieId) === -1) {
        await apiAddToWatchlist(movieId);
        watchlistIds.push(movieId);
      }
    }
    setGuestWatchlist([]); // the guest list has now been merged in
    refreshAllWatchlistButtons();
    updateWatchlistCounter();
    showToast('Your guest watchlist was added to your account.', 'success');
  } catch (error) {
    // If the backend is not reachable this simply does nothing further —
    // the guest watchlist is left in place so nothing is lost.
  }
}

function initWatchlistButtons() {
  document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-action="toggle-watchlist"]');
    if (button) {
      const card = button.closest('[data-title-id]');
      if (card) {
        toggleWatchlist(card.getAttribute('data-title-id'));
      }
      return;
    }
    if (event.target.id === 'btn-watchlist-add' || event.target.id === 'btn-watchlist-remove') {
      if (currentDetailMovieId !== null) {
        toggleWatchlist(currentDetailMovieId);
      }
    }
  });
}


/* ==========================================================================
   17. REVIEWS AND COMMENTS
   --------------------------------------------------------------------------
   SECURITY NOTE: every piece of user-written text below is inserted with
   textContent (or an equivalent safe DOM property), never innerHTML or
   any other form of raw HTML injection — so a review or comment can never
   run script in another visitor's browser.
   ========================================================================== */

function loadReviewsForMovie(movieId) {
  const list = byId('review-list');
  const empty = byId('reviews-empty');
  byId('reviews-moderation-message').textContent =
    'Reviews are shown right away and may be removed later if a report against them is confirmed.';

  // Show whatever we already have locally first (instant), then try to
  // refresh from the backend.
  renderReviewList(movieId);

  apiGetReviews(movieId).then(function (data) {
    if (data && Array.isArray(data.reviews)) {
      reviewsByMovie[movieId] = data.reviews;
      if (currentDetailMovieId === movieId) {
        renderReviewList(movieId);
      }
    }
  }).catch(function () {
    // Demo mode / server error: keep showing local/guest reviews only.
  });

  // Gate the review form on sign-in (and, where the backend tells us so,
  // on email verification) per the brief's account-security requirements.
  const loginNote = byId('review-form-login-note');
  const submitButton = byId('btn-submit-review');
  if (!currentUser) {
    loginNote.hidden = false;
    loginNote.textContent = 'You need to log in to write a review.';
    submitButton.disabled = true;
  } else if (currentUser.emailVerified === false) {
    loginNote.hidden = false;
    loginNote.textContent = 'Please verify your email address before publishing a review.';
    submitButton.disabled = true;
  } else {
    loginNote.hidden = true;
    submitButton.disabled = false;
  }

  byId('review-form').reset();
  resetFormMessages(byId('review-form'));
  renderCommentList(movieId);
  byId('comment-form').reset();
}

function getAllReviewsForMovie(movieId) {
  const fromServer = reviewsByMovie[movieId] || [];
  const guestReviews = readLocalJson(STORAGE_KEYS.guestReviews, {});
  const fromGuest = guestReviews[movieId] || [];
  return fromServer.concat(fromGuest);
}

function renderReviewList(movieId) {
  const list = byId('review-list');
  const empty = byId('reviews-empty');
  const template = byId('review-template');
  list.textContent = '';

  const reviews = getAllReviewsForMovie(movieId);
  empty.hidden = reviews.length > 0;
  if (reviews.length === 0) {
    return;
  }

  const fragment = document.createDocumentFragment();
  reviews.forEach(function (review) {
    const li = template.content.firstElementChild.cloneNode(true);
    li.setAttribute('data-review-id', String(review.id));
    li.querySelector('.review-user').textContent = review.username;
    const timeEl = li.querySelector('.review-date');
    timeEl.setAttribute('datetime', review.date);
    timeEl.textContent = new Date(review.date).toLocaleDateString();
    li.querySelector('.review-rating').textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    li.querySelector('.review-text').textContent = (review.spoiler ? '[Contains spoilers] ' : '') + review.text;

    const reportButton = li.querySelector('[data-action="report-review"]');
    reportButton.setAttribute('data-target-id', String(review.id));

    fragment.appendChild(li);
  });
  list.appendChild(fragment);
}

function initReviewForm() {
  const form = byId('review-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('review-form')) {
      return; // guard against double submission
    }

    const ratingField = byId('review-rating');
    const textField = byId('review-text');
    const ratingError = byId('review-rating-error');
    const textError = byId('review-text-error');
    ratingError.textContent = '';
    textError.textContent = '';

    const text = textField.value.trim();
    let hasError = false;
    if (!ratingField.value) {
      ratingError.textContent = 'Choose a rating from 1 to 5.';
      hasError = true;
    }
    if (text.length < 20) {
      textError.textContent = 'Reviews need at least 20 characters.';
      hasError = true;
    } else if (text.length > 2000) {
      textError.textContent = 'Reviews can be at most 2000 characters.';
      hasError = true;
    }
    if (hasError) {
      return;
    }

    const payload = {
      movieId: currentDetailMovieId,
      rating: Number(ratingField.value),
      text: text,
      spoiler: byId('review-spoiler').checked
    };

    formsCurrentlySubmitting.add('review-form');
    const submitButton = byId('btn-submit-review');
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting…';

    submitReview(payload).finally(function () {
      formsCurrentlySubmitting.delete('review-form');
      submitButton.disabled = false;
      submitButton.textContent = 'Submit review';
    });
  });
}

async function submitReview(payload) {
  try {
    const result = await apiSubmitReview(payload);
    const movieId = payload.movieId;
    if (!reviewsByMovie[movieId]) { reviewsByMovie[movieId] = []; }
    reviewsByMovie[movieId].unshift(result && result.review ? result.review : Object.assign({
      id: 'server-' + Date.now(),
      username: currentUser ? currentUser.username : 'You',
      date: new Date().toISOString()
    }, payload));
    showToast('Your review was published.', 'success');
  } catch (error) {
    if (error.isNetworkError) {
      saveGuestReview(payload);
      showToast('Saved locally for this demo (no backend connected yet) — it will only be visible on this device.', 'info');
    } else {
      showToast(error.message, 'error');
    }
  }
  byId('review-form').reset();
  renderReviewList(payload.movieId);
}

function saveGuestReview(payload) {
  const guestReviews = readLocalJson(STORAGE_KEYS.guestReviews, {});
  if (!guestReviews[payload.movieId]) { guestReviews[payload.movieId] = []; }
  guestReviews[payload.movieId].unshift({
    id: 'guest-' + Date.now(),
    username: currentUser ? currentUser.username : 'Guest (this device)',
    date: new Date().toISOString(),
    rating: payload.rating,
    text: payload.text,
    spoiler: payload.spoiler
  });
  writeLocalJson(STORAGE_KEYS.guestReviews, guestReviews);
}

// ---- Comments (lighter-weight than reviews: text only, no rating) --------

function getAllCommentsForMovie(movieId) {
  const guestComments = readLocalJson(STORAGE_KEYS.guestComments, {});
  return commentsByMovie[movieId] || guestComments[movieId] || [];
}

function renderCommentList(movieId) {
  const list = byId('comment-list');
  list.textContent = '';
  const comments = getAllCommentsForMovie(movieId);

  comments.forEach(function (comment) {
    const li = document.createElement('li');
    li.className = 'comment-item';

    const header = document.createElement('strong');
    header.textContent = comment.username;

    const time = document.createElement('time');
    time.setAttribute('datetime', comment.date);
    time.textContent = ' ' + new Date(comment.date).toLocaleDateString() + ' ';

    const text = document.createElement('p');
    text.textContent = comment.text;

    li.appendChild(header);
    li.appendChild(time);
    li.appendChild(text);
    list.appendChild(li);
  });
}

function initCommentForm() {
  const form = byId('comment-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('comment-form')) {
      return;
    }
    const textField = byId('comment-text');
    const errorField = byId('comment-text-error');
    const text = textField.value.trim();
    errorField.textContent = '';

    if (text.length === 0) {
      errorField.textContent = 'Write something before posting.';
      return;
    }
    if (!currentUser) {
      errorField.textContent = 'Log in to post a comment.';
      return;
    }

    formsCurrentlySubmitting.add('comment-form');
    const movieId = currentDetailMovieId;
    const comment = {
      id: 'local-' + Date.now(),
      username: currentUser.username,
      date: new Date().toISOString(),
      text: text
    };
    if (!commentsByMovie[movieId]) { commentsByMovie[movieId] = []; }
    commentsByMovie[movieId].push(comment);

    const guestComments = readLocalJson(STORAGE_KEYS.guestComments, {});
    if (!guestComments[movieId]) { guestComments[movieId] = []; }
    guestComments[movieId].push(comment);
    writeLocalJson(STORAGE_KEYS.guestComments, guestComments);

    renderCommentList(movieId);
    form.reset();
    formsCurrentlySubmitting.delete('comment-form');
  });
}


/* ==========================================================================
   18. REPORTING / MODERATION
   --------------------------------------------------------------------------
   One shared dialog (#report-dialog) handles every "report" button on the
   site: a review, a piece of content (a movie), an account, or a general
   site issue. Submitted reports go into a moderation queue on the
   backend — this file never treats a report as proven abuse on its own.
   ========================================================================== */

function openReportDialog(kind, targetId, label) {
  byId('report-kind').value = kind;
  byId('report-target-id').value = targetId || '';
  byId('report-target-label').textContent = label || '';
  resetFormMessages(byId('report-form'));
  byId('report-form').reset();
  byId('report-kind').value = kind; // form.reset() above would clear this hidden field too
  byId('report-target-id').value = targetId || '';
  openDialog('report-dialog');
}

function initReporting() {
  document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-report-type]');
    if (!button) {
      return;
    }
    const kind = button.getAttribute('data-report-type');
    if (kind === 'content') {
      const movie = findMovieById(currentDetailMovieId);
      openReportDialog('content', currentDetailMovieId, movie ? ('Reporting: ' + movie.title) : '');
    } else if (kind === 'review') {
      const reviewItem = button.closest('[data-review-id]');
      const reviewId = reviewItem ? reviewItem.getAttribute('data-review-id') : '';
      openReportDialog('review', reviewId, 'Reporting a review');
    } else if (kind === 'account') {
      openReportDialog('account', currentUser ? currentUser.id : '', 'Reporting an account');
    } else {
      openReportDialog('issue', '', 'Reporting a site issue');
    }
  });

  byId('report-form').addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('report-form')) {
      return;
    }
    const reasonField = byId('report-reason');
    const detailsField = byId('report-details');
    const reasonError = byId('report-reason-error');
    const detailsError = byId('report-details-error');
    const message = byId('report-message');
    reasonError.textContent = '';
    detailsError.textContent = '';

    let hasError = false;
    if (!reasonField.value) {
      reasonError.textContent = 'Choose a reason.';
      hasError = true;
    }
    if (detailsField.value.trim().length === 0) {
      detailsError.textContent = 'Please add a few details.';
      hasError = true;
    }
    if (hasError) {
      return;
    }

    const payload = {
      kind: byId('report-kind').value,
      targetId: byId('report-target-id').value,
      reason: reasonField.value,
      details: detailsField.value.trim()
    };

    formsCurrentlySubmitting.add('report-form');
    const submitButton = event.target.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    message.textContent = '';

    apiSubmitReport(payload).then(function () {
      message.textContent = 'Thank you — your report has been sent for review.';
    }).catch(function (error) {
      if (error.isNetworkError) {
        message.textContent = 'No backend is connected in this demo, so the report could not actually be sent.';
      } else {
        message.textContent = error.message;
      }
    }).finally(function () {
      formsCurrentlySubmitting.delete('report-form');
      submitButton.disabled = false;
      submitButton.textContent = 'Send report';
    });
  });
}


/* ==========================================================================
   19. CAPTCHA INTEGRATION POINTS
   --------------------------------------------------------------------------
   This file never includes a CAPTCHA secret key (that belongs only on the
   backend, which must independently verify every token). It also never
   loads a CAPTCHA provider's script itself — that script tag belongs in
   index.html's <head>, configured with CAPTCHA_SITE_KEY (section 1).
   What this file DOES do is: display the provider's widget if one is
   present, read back whatever challenge token it produced, and hand that
   token to the signup/login request so the backend can verify it.
   ========================================================================== */

// Renders a CAPTCHA widget into a container (e.g. #signup-captcha) if a
// supported provider's script has been loaded on the page. If none has,
// this leaves the placeholder hint text that is already in index.html and
// lets the rest of the form keep working for demo/testing purposes — the
// backend is always the one that must actually enforce CAPTCHA.
function renderCaptchaIfConfigured(container) {
  if (!container || !CAPTCHA_SITE_KEY) {
    return;
  }
  if (window.hcaptcha) {
    container.innerHTML = ''; // safe: only ever clearing, not inserting user text
    window.hcaptcha.render(container, { sitekey: CAPTCHA_SITE_KEY });
  } else if (window.grecaptcha) {
    container.innerHTML = '';
    window.grecaptcha.render(container, { sitekey: CAPTCHA_SITE_KEY });
  } else if (window.turnstile) {
    container.innerHTML = '';
    window.turnstile.render(container, { sitekey: CAPTCHA_SITE_KEY });
  }
  // If none of these are present, nothing changes: the container keeps
  // its original "CAPTCHA will load here" hint text from index.html.
}

// Reads back whatever token the rendered widget produced. Returns null
// (meaning "no token available") when no supported provider is loaded —
// this file never fabricates a token or pretends verification happened;
// only the backend, using the provider's secret key, can do that.
function getCaptchaToken() {
  try {
    if (window.hcaptcha) { return window.hcaptcha.getResponse(); }
    if (window.grecaptcha) { return window.grecaptcha.getResponse(); }
    if (window.turnstile) { return window.turnstile.getResponse(); }
  } catch (error) {
    return null;
  }
  return null;
}

function initCaptchaWidgets() {
  renderCaptchaIfConfigured(byId('signup-captcha'));
  renderCaptchaIfConfigured(byId('login-captcha'));
}


/* ==========================================================================
   20. USER ACCOUNTS
   --------------------------------------------------------------------------
   CRITICAL SECURITY NOTE: this file never stores a password or an
   authentication token anywhere (no localStorage, no sessionStorage, no
   plain variable kept around after a request, no cookie read/written by
   JavaScript). Passwords are sent straight to the backend over HTTPS
   inside the fetch body and then dropped; who-is-logged-in is remembered
   using a secure, HttpOnly cookie that the BACKEND sets — this file
   cannot read that cookie and does not need to, because the browser
   attaches it automatically (that's what credentials: 'include' is for).
   ========================================================================== */

// How many times the login form has been submitted and failed in this
// visit — after the first failed attempt we reveal the CAPTCHA field, in
// case the backend now requires one (a common anti-brute-force pattern).
let loginFailedAttempts = 0;

function setCurrentUser(user) {
  currentUser = user;
  const guestBlock = byId('auth-guest');
  const userMenu = byId('user-menu');

  if (user) {
    guestBlock.hidden = true;
    userMenu.hidden = false;
    byId('user-menu-name').textContent = user.username;
    byId('user-menu-avatar').textContent = user.username.trim()[0].toUpperCase();
  } else {
    guestBlock.hidden = false;
    userMenu.hidden = true;
  }
  renderProfileView();
}

// Tries to restore a session using the backend's secure cookie (if the
// browser already has one from a previous visit). This never touches
// localStorage — only the backend knows who (if anyone) is signed in.
async function restoreSession() {
  try {
    const data = await apiGetMe();
    if (data && data.user) {
      setCurrentUser(data.user);
    }
  } catch (error) {
    // No session (or no backend yet) — stay logged out. This is normal
    // and not shown as an error.
  }
}

// ---- Sign up ----------------------------------------------------------------

function initSignupForm() {
  const form = byId('signup-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('signup-form')) {
      return;
    }

    const username = byId('signup-username').value.trim();
    const email = byId('signup-email').value.trim();
    const password = byId('signup-password').value;
    const confirmPassword = byId('signup-confirm').value;
    const privacyAccepted = byId('signup-privacy').checked;

    resetFormMessages(form);
    let hasError = false;

    if (username.length < 3) {
      byId('signup-username-error').textContent = 'Username needs at least 3 characters.';
      hasError = true;
    }
    if (!email) {
      byId('signup-email-error').textContent = 'An email address is required.';
      hasError = true;
    }
    if (password.length < 8) {
      byId('signup-password-error').textContent = 'Use at least 8 characters.';
      hasError = true;
    }
    if (password !== confirmPassword) {
      byId('signup-confirm-error').textContent = 'Passwords do not match.';
      hasError = true;
    }
    if (!privacyAccepted) {
      byId('signup-privacy-error').textContent = 'You must agree to the Privacy Policy and Terms and Conditions.';
      hasError = true;
    }
    if (hasError) {
      return;
    }

    const captchaToken = getCaptchaToken();
    if (CAPTCHA_SITE_KEY && !captchaToken) {
      byId('signup-captcha-error').textContent = 'Please complete the CAPTCHA.';
      return;
    }

    formsCurrentlySubmitting.add('signup-form');
    const submitButton = byId('btn-create-account');
    submitButton.disabled = true;
    submitButton.textContent = 'Creating account…';

    apiSignup({ username: username, email: email, password: password, captchaToken: captchaToken })
      .then(function (data) {
        setCurrentUser(data && data.user ? data.user : null);
        closeDialog(form.closest('dialog'));
        form.reset();
        showToast('Account created. Welcome to CINEMATRIX!', 'success');
        return loadWatchlist().then(mergeGuestWatchlistIntoAccount);
      })
      .catch(function (error) {
        if (error.isNetworkError) {
          byId('signup-form-error').textContent =
            'Can’t reach the CINEMATRIX server right now, so this demo can’t create a real account. You can keep browsing as a guest — your watchlist will stay on this device.';
        } else {
          byId('signup-form-error').textContent = error.message;
        }
      })
      .finally(function () {
        formsCurrentlySubmitting.delete('signup-form');
        submitButton.disabled = false;
        submitButton.textContent = 'Create Account';
      });

    });
}

// ---- Login ------------------------------------------------------------------

function initLoginForm() {
  const form = byId('login-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('login-form')) {
      return;
    }
    resetFormMessages(form);

    const email = byId('login-email').value.trim();
    const password = byId('login-password').value;
    let hasError = false;
    if (!email) {
      byId('login-email-error').textContent = 'An email address is required.';
      hasError = true;
    }
    if (!password) {
      byId('login-password-error').textContent = 'A password is required.';
      hasError = true;
    }
    if (hasError) {
      return;
    }

    const captchaToken = getCaptchaToken();

    formsCurrentlySubmitting.add('login-form');
    const submitButton = byId('btn-login-submit');
    submitButton.disabled = true;
    submitButton.textContent = 'Logging in…';

    apiLogin({ email: email, password: password, captchaToken: captchaToken })
      .then(function (data) {
        loginFailedAttempts = 0;
        setCurrentUser(data && data.user ? data.user : null);
        closeDialog(form.closest('dialog'));
        showToast('Welcome back!', 'success');
        return loadWatchlist().then(mergeGuestWatchlistIntoAccount);
      })
      .catch(function (error) {
        loginFailedAttempts += 1;
        if (loginFailedAttempts >= 1) {
          byId('login-captcha').hidden = false;
          renderCaptchaIfConfigured(byId('login-captcha'));
        }
        if (error.isNetworkError) {
          byId('login-form-error').textContent =
            'Can’t reach the CINEMATRIX server right now, so this demo can’t log you in. You can keep browsing as a guest.';
        } else {
          byId('login-form-error').textContent = error.message;
        }
      })
      .finally(function () {
        formsCurrentlySubmitting.delete('login-form');
        submitButton.disabled = false;
        submitButton.textContent = 'Login';
      });
  });
}

function initLogout() {
  function doLogout() {
    apiLogout().catch(function () { /* log out locally regardless */ });
    setCurrentUser(null);
    watchlistIds = [];
    myRatings = {};
    refreshAllWatchlistButtons();
    updateWatchlistCounter();
    showView('home');
    showToast('You have been logged out.', 'info');
  }
  const button1 = byId('btn-logout');
  const button2 = byId('btn-logout-menu');
  if (button1) { button1.addEventListener('click', doLogout); }
  if (button2) { button2.addEventListener('click', doLogout); }
}

// ---- Email verification -------------------------------------------------

function initEmailVerification() {
  byId('btn-resend-verification').addEventListener('click', function () {
    const message = byId('verify-resend-message');
    message.textContent = 'Sending…';
    apiResendVerification()
      .then(function () { message.textContent = 'Verification email sent again.'; })
      .catch(function (error) {
        message.textContent = error.isNetworkError
          ? 'No backend is connected in this demo, so no email could actually be sent.'
          : error.message;
      });
  });

  // If the page was opened from a verification link (e.g.
  // cinematrix.example/?verifyToken=abc123), complete verification
  // automatically on start-up.
  const params = new URLSearchParams(window.location.search);
  const token = params.get('verifyToken');
  if (token) {
    apiVerifyEmail(token)
      .then(function () {
        byId('verify-pending').hidden = true;
        byId('verify-success').hidden = false;
        byId('verify-error').textContent = '';
        openDialog('verify-dialog');
        if (currentUser) { currentUser.emailVerified = true; }
      })
      .catch(function (error) {
        byId('verify-error').textContent = error.isNetworkError
          ? 'No backend is connected in this demo, so this link could not actually be verified.'
          : error.message;
        openDialog('verify-dialog');
      });
  }
}

// ---- Password reset -----------------------------------------------------

function initResetForm() {
  const form = byId('reset-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('reset-form')) {
      return;
    }
    resetFormMessages(form);
    const email = byId('reset-email').value.trim();
    if (!email) {
      byId('reset-email-error').textContent = 'An email address is required.';
      return;
    }

    formsCurrentlySubmitting.add('reset-form');
    apiForgotPassword(email)
      .then(function () {
        byId('reset-success').hidden = false;
      })
      .catch(function (error) {
        if (error.isNetworkError) {
          byId('reset-error').textContent = 'No backend is connected in this demo, so no reset email could actually be sent.';
        } else {
          // Deliberately generic, so this never confirms whether an
          // account exists for the given email address.
          byId('reset-success').hidden = false;
        }
      })
      .finally(function () {
        formsCurrentlySubmitting.delete('reset-form');
      });
  });
}

// ---- Profile view -------------------------------------------------------

function setProfileTab(tabName) {
  const tabs = ['watchlist', 'ratings', 'reviews', 'settings'];
  tabs.forEach(function (name) {
    const tabButton = byId('tab-' + name);
    const panel = byId('panel-' + name);
    const isActive = name === tabName;
    tabButton.classList.toggle('is-active', isActive);
    tabButton.setAttribute('aria-selected', String(isActive));
    tabButton.setAttribute('tabindex', isActive ? '0' : '-1');
    panel.hidden = !isActive;
  });
}

function initProfileTabs() {
  document.querySelectorAll('.tabs [role="tab"][data-profile-tab]').forEach(function (tabButton) {
    tabButton.addEventListener('click', function () {
      setProfileTab(tabButton.getAttribute('data-profile-tab'));
    });
  });
}

function renderProfileView() {
  const loggedOut = byId('profile-logged-out');
  const content = byId('profile-content');
  if (!loggedOut || !content) {
    return;
  }

  if (!currentUser) {
    loggedOut.hidden = false;
    content.hidden = true;
    return;
  }
  loggedOut.hidden = true;
  content.hidden = false;

  byId('profile-avatar').textContent = currentUser.username.trim()[0].toUpperCase();
  byId('profile-username').textContent = currentUser.username;
  byId('profile-email').textContent = currentUser.email;
  byId('profile-verification').innerHTML = ''; // safe: we build the badge with createElement below, no user text via innerHTML
  const badge = document.createElement('span');
  badge.className = 'status-badge';
  badge.textContent = currentUser.emailVerified ? 'Verified' : 'Not verified';
  byId('profile-verification').appendChild(badge);

  byId('edit-username').value = currentUser.username;
  byId('edit-email').value = currentUser.email;

  const settings = readLocalJson(STORAGE_KEYS.privacySettings, {
    publicProfile: false, publicWatchlist: false, emailUpdates: true
  });
  byId('setting-public-profile').checked = !!settings.publicProfile;
  byId('setting-public-watchlist').checked = !!settings.publicWatchlist;
  byId('setting-email-updates').checked = !!settings.emailUpdates;

  renderWatchlistPanel();
  renderMyRatingsPanel();
  renderMyReviewsPanel();
}

function renderWatchlistPanel() {
  const grid = byId('watchlist-grid');
  const empty = byId('watchlist-empty');
  const movies = watchlistIds.map(findMovieById).filter(Boolean);
  empty.hidden = movies.length > 0;
  renderMovieGrid(grid, movies, '');
  updateWatchlistCounter();
}

function renderMyRatingsPanel() {
  const list = byId('my-ratings-list');
  const empty = byId('my-ratings-empty');
  list.textContent = '';
  const entries = Object.keys(myRatings);
  empty.hidden = entries.length > 0;

  entries.forEach(function (movieId) {
    const movie = findMovieById(movieId);
    if (!movie) { return; }
    const li = document.createElement('li');
    li.textContent = movie.title + ' (' + movie.year + ') — your rating: ' + formatRating(myRatings[movieId]);
    list.appendChild(li);
  });
}

function renderMyReviewsPanel() {
  const list = byId('my-reviews-list');
  const empty = byId('my-reviews-empty');
  list.textContent = '';

  const mine = [];
  Object.keys(reviewsByMovie).forEach(function (movieId) {
    reviewsByMovie[movieId].forEach(function (review) {
      if (currentUser && review.username === currentUser.username) {
        mine.push({ movieId: movieId, review: review });
      }
    });
  });
  const guestReviews = readLocalJson(STORAGE_KEYS.guestReviews, {});
  Object.keys(guestReviews).forEach(function (movieId) {
    guestReviews[movieId].forEach(function (review) {
      if (currentUser && review.username === currentUser.username) {
        mine.push({ movieId: movieId, review: review });
      }
    });
  });

  empty.hidden = mine.length > 0;
  mine.forEach(function (entry) {
    const movie = findMovieById(entry.movieId);
    const li = document.createElement('li');
    li.textContent = (movie ? movie.title : 'A title') + ': ' + entry.review.text;
    list.appendChild(li);
  });
}

function initEditProfileForm() {
  const form = byId('edit-profile-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('edit-profile-form')) {
      return;
    }
    resetFormMessages(form);
    const username = byId('edit-username').value.trim();
    const email = byId('edit-email').value.trim();
    const message = byId('edit-profile-message');

    if (username.length < 3) {
      byId('edit-username-error').textContent = 'Username needs at least 3 characters.';
      return;
    }
    if (!email) {
      byId('edit-email-error').textContent = 'An email address is required.';
      return;
    }

    formsCurrentlySubmitting.add('edit-profile-form');
    apiUpdateProfile({ username: username, email: email })
      .then(function () {
        currentUser.username = username;
        currentUser.email = email;
        message.textContent = 'Profile updated.';
        setCurrentUser(currentUser);
      })
      .catch(function (error) {
        message.textContent = error.isNetworkError
          ? 'No backend is connected in this demo, so profile changes are kept locally only for this session.'
          : error.message;
        if (error.isNetworkError) {
          currentUser.username = username;
          currentUser.email = email;
          setCurrentUser(currentUser);
        }
      })
      .finally(function () {
        formsCurrentlySubmitting.delete('edit-profile-form');
      });
  });
}

function initPrivacySettingsForm() {
  const form = byId('privacy-settings-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const settings = {
      publicProfile: byId('setting-public-profile').checked,
      publicWatchlist: byId('setting-public-watchlist').checked,
      emailUpdates: byId('setting-email-updates').checked
    };
    writeLocalJson(STORAGE_KEYS.privacySettings, settings);
    const message = byId('privacy-settings-message');

    apiUpdateProfile({ privacy: settings })
      .then(function () { message.textContent = 'Privacy settings saved.'; })
      .catch(function (error) {
        message.textContent = error.isNetworkError
          ? 'Privacy settings are only saved locally in this demo (no backend connected yet).'
          : error.message;
      });
  });
}

function initDeleteAccountForm() {
  const form = byId('delete-form');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (formsCurrentlySubmitting.has('delete-form')) {
      return;
    }
    resetFormMessages(form);
    const password = byId('delete-password').value;
    if (!password) {
      byId('delete-error').textContent = 'Enter your password to confirm.';
      return;
    }

    formsCurrentlySubmitting.add('delete-form');
    const submitButton = byId('btn-confirm-delete');
    submitButton.disabled = true;
    submitButton.textContent = 'Deleting…';

    apiDeleteAccount({ password: password })
      .then(function () {
        closeDialog(form.closest('dialog'));
        setCurrentUser(null);
        watchlistIds = [];
        myRatings = {};
        showView('home');
        showToast('Your account has been deleted.', 'info');
      })
      .catch(function (error) {
        byId('delete-error').textContent = error.isNetworkError
          ? 'No backend is connected in this demo, so the account cannot actually be deleted.'
          : error.message;
      })
      .finally(function () {
        formsCurrentlySubmitting.delete('delete-form');
        submitButton.disabled = false;
        submitButton.textContent = 'Delete my account';
      });
  });
}


/* ==========================================================================
   21. START-UP
   --------------------------------------------------------------------------
   Everything above this point only *defines* functions — nothing runs
   until this section wires real event listeners to real elements and
   kicks off the first render. Every listener here is attached exactly
   once, when the page first loads (most of them using event delegation
   on a stable parent element), which is what keeps "event listeners are
   not repeatedly attached" true even as cards, reviews and list items are
   re-rendered many times afterwards.
   ========================================================================== */

function initMiscellaneous() {
  // Keep the footer's copyright year accurate without editing HTML yearly.
  const yearEl = byId('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // "Discover Something New" button on the hero section.
  const discoverButton = byId('btn-discover-random');
  if (discoverButton) {
    discoverButton.addEventListener('click', discoverRandomMovie);
  }

  // A defensive guard: if the dataset ever ends up empty for some reason
  // (e.g. a future edit to this file removes it by mistake), make sure
  // the page still explains itself instead of silently looking broken.
  if (!Array.isArray(MOVIES) || MOVIES.length === 0) {
    showToast('No movie data is currently loaded.', 'error');
  }
}

function init() {
  initMiscellaneous();
  initDialogs();
  initNavigation();
  initUserMenu();
  initSearch();
  initFilters();
  initMoodDiscovery();
  initTop10Tabs();
  initTop10Delegation();
  initWatchlistButtons();
  initRatingForm();
  initReviewForm();
  initCommentForm();
  initReporting();
  initCaptchaWidgets();
  initSignupForm();
  initLoginForm();
  initLogout();
  initEmailVerification();
  initResetForm();
  initProfileTabs();
  initEditProfileForm();
  initPrivacySettingsForm();
  initDeleteAccountForm();

  // Render whatever can be shown immediately, using only local data...
  renderHomeView();
  watchlistIds = getGuestWatchlist();
  refreshAllWatchlistButtons();
  updateWatchlistCounter();

  // ...then ask the backend who (if anyone) is signed in, and load the
  // watchlist that belongs to them. Both quietly fall back to guest/demo
  // behaviour if no backend answers.
  restoreSession()
    .then(loadWatchlist)
    .then(function () {
      renderMyRatingsPanel();
      renderMyReviewsPanel();
    });
}

// Wait for the HTML to finish loading before touching the DOM. Using
// DOMContentLoaded (rather than, say, putting this script tag at the very
// end of <body>) means index.html can safely load script.js from <head>
// too.
document.addEventListener('DOMContentLoaded', init);

/* ==========================================================================
   END OF FILE
   ========================================================================== */