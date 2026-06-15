// cat > /home/claude/custom-tmdb.ts << 'ENDOFFILE'
// src/api/custom-tmdb.ts
// ─── Drop-in replacement untuk tmdb-ts ────────────────────────
// Meniru SEMUA method yang dipakai di codebase ini persis sama
// strukturnya dengan tmdb-ts@2.0.2 — tanpa ubah satu pun syntax
// di file lain.
//
// Method yang dicover:
//   movies.details(id, appendToResponse?)
//   movies.popular / nowPlaying / upcoming / topRated
//   tvShows.details(id, appendToResponse?)
//   tvShows.popular / onTheAir / topRated
//   tvShows.season(id, seasonNumber)
//   trending.trending(mediaType, window, options?)
//   discover.movie / discover.tvShow
//   search.movies / search.tvShows
//   genres.movies / genres.tvShows
// ─────────────────────────────────────────────────────────────

import type {
  Movie,
  MovieDetails,
  MoviesPlayingNow,
  PopularMovies,
  TopRatedMovies,
  UpcomingMovies,
  MovieDiscoverResult,
  PopularTvShows,
  PopularTvShowResult,
  OnTheAir,
  OnTheAirResult,
  TopRatedTvShows,
  TopRatedTvShowResult,
  TvShowDiscoverResult,
  MovieWithMediaType,
  TVWithMediaType,
  TrendingResults,
  TrendingMediaType,
  Dates,
  TvShowDetails,
  SeasonDetails,
  Episode,
  Credits,
  Cast,
  Crew,
  Genre,
  AppendToResponse,
  AppendToResponseMovieKey,
  AppendToResponseTvKey,
} from "tmdb-ts";


type TvShowsDetailWithPremium = TvShowDetails & { is_dubbed: boolean } & { adult: boolean}
type MovieDetailsWithPremium = MovieDetails & { is_dubbed: boolean }

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — Movies
// ─────────────────────────────────────────────────────────────
type MovieCategory = "trending_day" | "trending_week" | "popular" | "now_playing" | "upcoming" | "top_rated";
type MovieWithPremium = Movie & { is_dubbed: boolean; categories: MovieCategory[] }

const DUMMY_MOVIES: MovieWithPremium[] = [
  {
    id: 550,
    title: "Fight Club",
    adult: true,
    categories: ["trending_day", "popular"],
    backdrop_path: "/hZkgoQYus5vegHoetLkCJzC6L9K.jpg",
    poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    release_date: "1999-10-15",
    vote_average: 8.4,
    vote_count: 28000,
    popularity: 95.3,
    overview: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
    genre_ids: [18, 53],
    original_language: "en",
    original_title: "Fight Club",
    video: false,
    is_dubbed: true,  // ← tambah ini
    mainSource: "SJ9JqVjAxnY",
    // subSource: "https://www.youtube.com/watch?v=SJ9JqVjAxnY"
  },
  {
    id: 680,
    title: "Pulp Fiction",
    categories: ["trending_week", "popular", "top_rated"],
    adult: false,
    backdrop_path: "/6X7Tqa2EoPMjIABEcSMEMhbU2b.jpg",
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    release_date: "1994-09-23",
    vote_average: 8.5,
    vote_count: 27000,
    popularity: 88.7,
    overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper.",
    genre_ids: [53, 80],
    original_language: "en",
    original_title: "Pulp Fiction",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 238,
    title: "The Godfather",
    categories: ["trending_week", "top_rated"],
    adult: false,
    backdrop_path: "/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg",
    poster_path: "/3bhkrj58Vtu7enYsLMdL73riFse.jpg",
    release_date: "1972-03-24",
    vote_average: 9.2,
    vote_count: 19000,
    popularity: 110.4,
    overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.",
    genre_ids: [18, 80],
    original_language: "en",
    original_title: "The Godfather",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 603,
    title: "The Matrix",
    categories: ["now_playing", "popular"],
    adult: true,
    backdrop_path: "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
    poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    release_date: "1999-03-31",
    vote_average: 8.7,
    vote_count: 25000,
    popularity: 105.2,
    overview: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    genre_ids: [28, 878],
    original_language: "en",
    original_title: "The Matrix",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 120,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    categories: ["trending_day", "now_playing", "top_rated"],
    adult: false,
    backdrop_path: "/pIgZio2HSS6CkLIqnSBObiWRNEV.jpg",
    poster_path: "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    release_date: "2001-12-19",
    vote_average: 8.9,
    vote_count: 23000,
    popularity: 120.5,
    overview: "Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator.",
    genre_ids: [12, 14, 28],
    original_language: "en",
    original_title: "The Lord of the Rings: The Fellowship of the Ring",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: false,  // ← tambah ini
  },
  {
    id: 278,
    title: "The Shawshank Redemption",
    categories: ["upcoming", "top_rated"],
    adult: false,
    backdrop_path: "/j9XKiZrVeViAixVRzCta7h1VU9W.jpg",
    poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    release_date: "1994-09-23",
    vote_average: 9.3,
    vote_count: 26000,
    popularity: 130.1,
    overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison.",
    genre_ids: [18, 80],
    original_language: "en",
    original_title: "The Shawshank Redemption",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 157336,
    title: "Interstellar",
    categories: ["trending_day", "now_playing", "upcoming"],
    adult: false,
    backdrop_path: "/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    vote_count: 35000,
    popularity: 140.3,
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
    genre_ids: [12, 18, 878],
    original_language: "en",
    original_title: "Interstellar",
    video: false,
    mainSource: "SJ9JqVjAxnY",
    is_dubbed: true,  // ← tambah ini
  },
];

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — TV Shows
// ─────────────────────────────────────────────────────────────
type TvCategory = "trending_day" | "trending_week" | "popular" | "on_the_air" | "top_rated";
type TvShowsWithPremium = PopularTvShowResult & { is_dubbed: boolean; adult: boolean; categories: TvCategory[] }
const DUMMY_TV_SHOWS: TvShowsWithPremium[] = [
  {
    id: 1396,
    name: "Breaking Bad",
    categories: ["trending_day", "popular", "top_rated"],
    adult: true,
    backdrop_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    first_air_date: "2008-01-20",
    vote_average: 9.5,
    vote_count: 13000,
    popularity: 200.4,
    overview: "When Walter White, a chemistry teacher, is diagnosed with cancer, he decides to partner with his former student, Jesse Pinkman, to manufacture and sell meth.",
    genre_ids: [18, 80],
    original_language: "en",
    original_name: "Breaking Bad",
    origin_country: ["US"],
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 1399,
    name: "Game of Thrones",
    categories: ["trending_day", "popular"],
    adult: false,
    backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
    poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg",
    first_air_date: "2011-04-17",
    vote_average: 8.4,
    vote_count: 22000,
    popularity: 310.5,
    overview: "Seven noble families fight for control of the mythical land of Westeros.",
    genre_ids: [10765, 18, 10759],
    original_language: "en",
    original_name: "Game of Thrones",
    origin_country: ["US"],
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 1668,
    name: "Friends",
    categories: ["trending_week", "on_the_air", "top_rated"],
    adult: false,
    backdrop_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg",
    poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    first_air_date: "1994-09-22",
    vote_average: 8.9,
    vote_count: 9000,
    popularity: 175.2,
    overview: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
    genre_ids: [35],
    original_language: "en",
    original_name: "Friends",
    origin_country: ["US"],
    is_dubbed: true,  // ← tambah ini
  },
  {
    id: 94997,
    name: "House of the Dragon",
    categories: ["trending_week", "on_the_air"],
    adult: false,
    backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
    poster_path: "/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg",
    first_air_date: "2022-08-21",
    vote_average: 8.4,
    vote_count: 5500,
    popularity: 220.8,
    overview: "The prequel series finds the Targaryen dynasty at the absolute apex of its power, with more than 15 dragons under their yoke.",
    genre_ids: [10765, 18, 10759],
    original_language: "en",
    original_name: "House of the Dragon",
    origin_country: ["US"],
    is_dubbed: false,  // ← tambah ini
  },
];


// ─── Trailer keys per Movie ───────────────────────────────────
const MOVIE_TRAILER_KEYS: Record<number, string> = {
  550:    "SUXWAEX2jlg", // Fight Club
  680:    "s7EdQ4FqbhY", // Pulp Fiction
  238:    "sY1S34973zA", // The Godfather
  603:    "vKQi3bBA1Uw", // The Matrix
  120:    "V75dMMIW2B4", // Lord of the Rings
  278:    "6hB3S9bIaco", // Shawshank Redemption
  157336: "zSWdZVtXT7E", // Interstellar
};

// ─── Trailer keys per TV Show ─────────────────────────────────
const TV_TRAILER_KEYS: Record<number, string> = {
  1396:  "HhesaQXLuRY", // Breaking Bad
  1399:  "KPLWWIOCOOQ", // Game of Thrones
  1668:  "jdaaBwGvFf4", // Friends
  94997: "DotnJ7tTA34", // House of the Dragon
};

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — MovieDetails (untuk movies.details)
// Harus punya semua field MovieDetails + append_to_response fields
// ─────────────────────────────────────────────────────────────

const DUMMY_CREDITS: Credits = {
  id: 550,
  cast: [
    {
      id: 819,
      name: "Edward Norton",
      original_name: "Edward Norton",
      character: "The Narrator",
      credit_id: "52fe4250c3a36847f80149f3",
      order: 0,
      cast_id: 4,
      adult: false,
      gender: 2,
      known_for_department: "Acting",
      popularity: 26.99,
      profile_path: "/eIkFHjjTSzbMGpFyBhkK4EEZW9R.jpg",
    },
    {
      id: 287,
      name: "Brad Pitt",
      original_name: "Brad Pitt",
      character: "Tyler Durden",
      credit_id: "52fe4250c3a36847f80149f7",
      order: 1,
      cast_id: 5,
      adult: false,
      gender: 2,
      known_for_department: "Acting",
      popularity: 38.55,
      profile_path: "/cckcYc2v0yh1tc9QjRelptcOBko.jpg",
    },
    {
      id: 1283,
      name: "Helena Bonham Carter",
      original_name: "Helena Bonham Carter",
      character: "Marla Singer",
      credit_id: "52fe4250c3a36847f80149fb",
      order: 2,
      cast_id: 6,
      adult: false,
      gender: 1,
      known_for_department: "Acting",
      popularity: 22.13,
      profile_path: "/mF7xPpMDFGdXFd5TRVkR2VmpJZ.jpg",
    },
  ] as Cast[],
  crew: [
    {
      id: 7467,
      name: "David Fincher",
      original_name: "David Fincher",
      department: "Directing",
      job: "Director",
      credit_id: "52fe4250c3a36847f8014a05",
      adult: false,
      gender: 2,
      known_for_department: "Directing",
      popularity: 12.43,
      profile_path: "/tpEczFclQZeKAiCeKZZ0adRvtfz.jpg",
    },
  ] as Crew[],
};

// Shared append fields yang selalu disertakan di details()
// const APPEND_FIELDS = {
//   credits: DUMMY_CREDITS,
//   images: {
//     backdrops: [
//       { file_path: "/hZkgoQYus5vegHoetLkCJzC6L9K.jpg", width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.4, vote_count: 10, iso_639_1: null },
//       { file_path: "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg", width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.2, vote_count: 8, iso_639_1: null },
//       { file_path: "/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg", width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.1, vote_count: 6, iso_639_1: null },
//       { file_path: "/pIgZio2HSS6CkLIqnSBObiWRNEV.jpg", width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.0, vote_count: 4, iso_639_1: null },
//       { file_path: "/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg", width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 4.9, vote_count: 3, iso_639_1: null },
//     ],
//     posters: [],
//     logos: [
//       { file_path: "/aJCtkxL3GQ4UGjEBkgcMJPz3PDo.png", width: 500, height: 200, aspect_ratio: 2.5, vote_average: 5.3, vote_count: 5, iso_639_1: "en" },
//     ],
//   },
//   videos: {
//     results: [
//       { id: "533ec654c3a368544800016e", key: "SUXWAEX2jlg", name: "Fight Club - Trailer", site: "YouTube", type: "Trailer", official: true, published_at: "2014-09-30T20:18:00.000Z", iso_639_1: "en", iso_3166_1: "US", size: 1080 },
//     ],
//   },
//   keywords: { keywords: [{ id: 825, name: "support group" }, { id: 851, name: "dual identity" }] },
//   recommendations: {
//     page: 1, total_pages: 1, total_results: 2,
//     results: DUMMY_MOVIES.slice(0, 2),
//   },
//   similar: {
//     page: 1, total_pages: 1, total_results: 2,
//     results: DUMMY_MOVIES.slice(2, 4),
//   },
//   reviews: { id: 550, page: 1, total_pages: 1, total_results: 1, results: [] },
//   "watch/providers": { id: 550, results: {} },
// };


// Base MovieDetails (tanpa append fields)

const makeMovieDetails = (movie: Movie): MovieDetailsWithPremium => ({
  ...movie,
  imdb_id: `tt00${movie.id}`,
  tagline: "Dummy tagline for " + movie.title,
  status: "Released",
  runtime: 139,
  budget: 63000000,
  revenue: 100000000,
  homepage: "",
  belongs_to_collection: null,
  genres: [{ id: 18, name: "Drama" }, { id: 53, name: "Thriller" }],
  production_companies: [{ id: 508, name: "Regency Enterprises", logo_path: null, origin_country: "US" }],
  production_countries: [{ iso_3166_1: "US", name: "United States of America" }],
  spoken_languages: [{ english_name: "English", iso_639_1: "en", name: "English" }],
  vote_average: movie.vote_average,
  vote_count: movie.vote_count,
  popularity: movie.popularity,
  video: false,
  adult: movie.adult,
});

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — TvShowDetails (untuk tvShows.details)
// ─────────────────────────────────────────────────────────────

// ─── Cast data per Movie ─────────────────────────────────────
const MOVIE_CREDITS_DATA: Record<number, { cast: Cast[]; crew: Crew[] }> = {
  550: { // Fight Club
    cast: [
      { id: 819, name: "Edward Norton", original_name: "Edward Norton", character: "The Narrator", credit_id: "52fe4250c3a36847f80149f3", order: 0, cast_id: 4, adult: false, gender: 2, known_for_department: "Acting", popularity: 26.99, profile_path: "/eIkFHjjTSzbMGpFyBhkK4EEZW9R.jpg" },
      { id: 287, name: "Brad Pitt", original_name: "Brad Pitt", character: "Tyler Durden", credit_id: "52fe4250c3a36847f80149f7", order: 1, cast_id: 5, adult: false, gender: 2, known_for_department: "Acting", popularity: 38.55, profile_path: "/cckcYc2v0yh1tc9QjRelptcOBko.jpg" },
      { id: 1283, name: "Helena Bonham Carter", original_name: "Helena Bonham Carter", character: "Marla Singer", credit_id: "52fe4250c3a36847f80149fb", order: 2, cast_id: 6, adult: false, gender: 1, known_for_department: "Acting", popularity: 22.13, profile_path: "/mF7xPpMDFGdXFd5TRVkR2VmpJZ.jpg" },
    ] as Cast[],
    crew: [
      { id: 7467, name: "David Fincher", original_name: "David Fincher", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014a05", adult: false, gender: 2, known_for_department: "Directing", popularity: 12.43, profile_path: "/tpEczFclQZeKAiCeKZZ0adRvtfz.jpg" },
    ] as Crew[],
  },
  680: { // Pulp Fiction
    cast: [
      { id: 8891, name: "John Travolta", original_name: "John Travolta", character: "Vincent Vega", credit_id: "52fe4250c3a36847f8014b01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 30.12, profile_path: "/spCbCrfqBfhkgGHZcZJHqhHMbGY.jpg" },
      { id: 2231, name: "Samuel L. Jackson", original_name: "Samuel L. Jackson", character: "Jules Winnfield", credit_id: "52fe4250c3a36847f8014b05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 42.30, profile_path: "/nCJJ3NVgsZS3oBKCEDFKGDpWQFn.jpg" },
      { id: 139, name: "Uma Thurman", original_name: "Uma Thurman", character: "Mia Wallace", credit_id: "52fe4250c3a36847f8014b09", order: 2, cast_id: 3, adult: false, gender: 1, known_for_department: "Acting", popularity: 18.75, profile_path: "/8bGTRNKlYrCFpAFbKgdV9tQRNmL.jpg" },
    ] as Cast[],
    crew: [
      { id: 138, name: "Quentin Tarantino", original_name: "Quentin Tarantino", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014b0d", adult: false, gender: 2, known_for_department: "Directing", popularity: 20.11, profile_path: "/1gjcpAa99FAEJFNoBv9CZUHbCqY.jpg" },
    ] as Crew[],
  },
  238: { // The Godfather
    cast: [
      { id: 1158, name: "Marlon Brando", original_name: "Marlon Brando", character: "Don Vito Corleone", credit_id: "52fe4250c3a36847f8014c01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 15.44, profile_path: "/fuTEPMsBtV1zE98ujPOda6DOTKt.jpg" },
      { id: 1150, name: "Al Pacino", original_name: "Al Pacino", character: "Michael Corleone", credit_id: "52fe4250c3a36847f8014c05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 22.88, profile_path: "/2p0h9SnKCbFBMHOjn8jJ4AW9bWs.jpg" },
      { id: 3130, name: "James Caan", original_name: "James Caan", character: "Sonny Corleone", credit_id: "52fe4250c3a36847f8014c09", order: 2, cast_id: 3, adult: false, gender: 2, known_for_department: "Acting", popularity: 10.22, profile_path: "/mDAtvRTEFW2OVhVbEHFdDzWMjqb.jpg" },
    ] as Cast[],
    crew: [
      { id: 1776, name: "Francis Ford Coppola", original_name: "Francis Ford Coppola", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014c0d", adult: false, gender: 2, known_for_department: "Directing", popularity: 9.87, profile_path: "/tRsGcRpUmDQ1N3HWRhcmWADhgGL.jpg" },
    ] as Crew[],
  },
  603: { // The Matrix
    cast: [
      { id: 6384, name: "Keanu Reeves", original_name: "Keanu Reeves", character: "Neo", credit_id: "52fe4250c3a36847f8014d01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 45.60, profile_path: "/4D0PpNI0kmP58hgrwGC3wCjxhnm.jpg" },
      { id: 2975, name: "Laurence Fishburne", original_name: "Laurence Fishburne", character: "Morpheus", credit_id: "52fe4250c3a36847f8014d05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 20.14, profile_path: "/8suOhUmPbfKqDQ17jQ1Gy0mI3P4.jpg" },
      { id: 1910, name: "Carrie-Anne Moss", original_name: "Carrie-Anne Moss", character: "Trinity", credit_id: "52fe4250c3a36847f8014d09", order: 2, cast_id: 3, adult: false, gender: 1, known_for_department: "Acting", popularity: 16.33, profile_path: "/8iATAc5z5XOuk4AgIZgeFwlGhkT.jpg" },
    ] as Cast[],
    crew: [
      { id: 9340, name: "Lana Wachowski", original_name: "Lana Wachowski", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014d0d", adult: false, gender: 1, known_for_department: "Directing", popularity: 8.44, profile_path: "/ziVgORpNvtEKMCFCMcABo4GwNTa.jpg" },
    ] as Crew[],
  },
  120: { // Lord of the Rings
    cast: [
      { id: 655, name: "Elijah Wood", original_name: "Elijah Wood", character: "Frodo Baggins", credit_id: "52fe4250c3a36847f8014e01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 18.90, profile_path: "/b4jjhFSMV1BRmLLbhWOCpJPsode.jpg" },
      { id: 109, name: "Ian McKellen", original_name: "Ian McKellen", character: "Gandalf", credit_id: "52fe4250c3a36847f8014e05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 22.77, profile_path: "/i4NLuySlRiB1tFWvPMBwRRDwPpM.jpg" },
      { id: 9691, name: "Viggo Mortensen", original_name: "Viggo Mortensen", character: "Aragorn", credit_id: "52fe4250c3a36847f8014e09", order: 2, cast_id: 3, adult: false, gender: 2, known_for_department: "Acting", popularity: 14.55, profile_path: "/vH5gVSpHAMhDaFWfh0Q7BG61O1y.jpg" },
    ] as Cast[],
    crew: [
      { id: 108, name: "Peter Jackson", original_name: "Peter Jackson", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014e0d", adult: false, gender: 2, known_for_department: "Directing", popularity: 11.20, profile_path: "/iQbHB1raFaYD9MoIhvGcBRdJbPB.jpg" },
    ] as Crew[],
  },
  278: { // Shawshank Redemption
    cast: [
      { id: 504, name: "Tim Robbins", original_name: "Tim Robbins", character: "Andy Dufresne", credit_id: "52fe4250c3a36847f8014f01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 16.40, profile_path: "/hsCu1JUzQQ4pl4fDxDMHxX8bFQy.jpg" },
      { id: 192, name: "Morgan Freeman", original_name: "Morgan Freeman", character: "Ellis Boyd 'Red' Redding", credit_id: "52fe4250c3a36847f8014f05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 28.63, profile_path: "/oIciQWr8VwKoR8TmAw1owaiZFyb.jpg" },
    ] as Cast[],
    crew: [
      { id: 7623, name: "Frank Darabont", original_name: "Frank Darabont", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f8014f09", adult: false, gender: 2, known_for_department: "Directing", popularity: 7.33, profile_path: "/5Vs1RKJqKTXBiPHMAlBFkIYP6G4.jpg" },
    ] as Crew[],
  },
  157336: { // Interstellar
    cast: [
      { id: 10297, name: "Matthew McConaughey", original_name: "Matthew McConaughey", character: "Cooper", credit_id: "52fe4250c3a36847f8015001", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 32.10, profile_path: "/kI1OluWhLJk3pnR3uf0176JsHpb.jpg" },
      { id: 1813, name: "Anne Hathaway", original_name: "Anne Hathaway", character: "Brand", credit_id: "52fe4250c3a36847f8015005", order: 1, cast_id: 2, adult: false, gender: 1, known_for_department: "Acting", popularity: 24.88, profile_path: "/tLelKoPNiyJCSEtQTz1FGv4TLGc.jpg" },
      { id: 3234, name: "Jessica Chastain", original_name: "Jessica Chastain", character: "Murph", credit_id: "52fe4250c3a36847f8015009", order: 2, cast_id: 3, adult: false, gender: 1, known_for_department: "Acting", popularity: 19.45, profile_path: "/sGJsEQZoMtf7fTGkWkMOIThrExB.jpg" },
    ] as Cast[],
    crew: [
      { id: 525, name: "Christopher Nolan", original_name: "Christopher Nolan", department: "Directing", job: "Director", credit_id: "52fe4250c3a36847f801500d", adult: false, gender: 2, known_for_department: "Directing", popularity: 25.77, profile_path: "/xuAIuYSmsUzKlUMBFGVZaWsY3DZ.jpg" },
    ] as Crew[],
  },
};

// ─── Video/Stream URL per Movie ───────────────────────────────
export const MOVIE_STREAM_URLS: Record<number, string> = {
  550:    "https://www.youtube.com/watch?v=SUXWAEX2jlg", // Fight Club
  680:    "https://www.youtube.com/watch?v=s7EdQ4FqbhY", // Pulp Fiction
  238:    "https://www.youtube.com/watch?v=sY1S34973zA", // The Godfather
  603:    "https://www.youtube.com/watch?v=vKQi3bBA1Uw", // The Matrix
  120:    "https://www.youtube.com/watch?v=V75dMMIW2B4", // LOTR
  278:    "https://www.youtube.com/watch?v=6hB3S9bIaco", // Shawshank
  157336: "https://www.youtube.com/watch?v=zSWdZVtXT7E", // Interstellar
};

// GANTI dengan fungsi:
function makeAppendFields(movie: Movie) {

// Recommendations: minimal 1 genre sama (lebih longgar)
  const recommended = DUMMY_MOVIES
    .filter(m => m.id !== Number(movie.id))
    .filter(m => m.genre_ids.some(g => movie.genre_ids.includes(g)));

  // Similar: minimal 2 genre sama (lebih ketat)
  const similars = DUMMY_MOVIES
    .filter(m => m.id !== Number(movie.id))
    .filter(m => m.genre_ids.filter(g => movie.genre_ids.includes(g)).length >= 2);

  // Fallback jika hasil kosong
  const fallback = DUMMY_MOVIES.filter(m => m.id !== Number(movie.id));

    const credits = MOVIE_CREDITS_DATA[Number(movie.id)] ?? {
    cast: DUMMY_CREDITS.cast, // fallback ke Fight Club cast
    crew: DUMMY_CREDITS.crew,
  };

  return {
    credits: {
      id: Number(movie.id),
      cast: credits.cast,
      crew: credits.crew,
    },
    images: {
      backdrops: [
        { file_path: movie.backdrop_path, width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.4, vote_count: 10, iso_639_1: null },
      ],
      posters: [],
      logos: [
        { file_path: "/aJCtkxL3GQ4UGjEBkgcMJPz3PDo.png", width: 500, height: 200, aspect_ratio: 2.5, vote_average: 5.3, vote_count: 5, iso_639_1: "en" },
      ],
    },
    videos: {
      results: [
        { 
          id: `trailer-${movie.id}`, 
          key: MOVIE_TRAILER_KEYS[Number(movie.id)] ?? "SUXWAEX2jlg", // ← per film
          name: `${movie.title} - Trailer`, 
          site: "YouTube", type: "Trailer", official: true, 
          published_at: "2014-09-30T20:18:00.000Z", 
          iso_639_1: "en", iso_3166_1: "US", size: 1080 
        },
      ],
    },
    keywords: { keywords: [{ id: 825, name: "support group" }] },
    recommendations: {
      page: 1, total_pages: 1, total_results: 2,
      results: (recommended.length > 0 ? recommended : fallback).slice(0, 4),
    },
    similar: {
      page: 1, total_pages: 1, total_results: 2,
      results: (similars.length > 0 ? similars : fallback).slice(0, 4),
    },
    reviews: { id: movie.id, page: 1, total_pages: 1, total_results: 0, results: [] },
    "watch/providers": { id: movie.id, results: {} },
  };
}


// const TV_APPEND_FIELDS = {
//   ...APPEND_FIELDS,
//   // override recommendations & similar dengan TV results
//   recommendations: {
//     page: 1, total_pages: 1, total_results: 2,
//     results: DUMMY_TV_SHOWS.slice(0, 2),
//   },
//   similar: {
//     page: 1, total_pages: 1, total_results: 2,
//     results: DUMMY_TV_SHOWS.slice(2, 4),
//   },
// };

export const TV_STREAM_URLS: Record<number, string> = {
  1396:  "https://www.youtube.com/watch?v=HhesaQXLuRY", // Breaking Bad
  1399:  "https://www.youtube.com/watch?v=KPLWWIOCOOQ", // Game of Thrones
  1668:  "https://www.youtube.com/watch?v=jdaaBwGvFf4", // Friends
  94997: "https://www.youtube.com/watch?v=DotnJ7tTA34", // House of the Dragon
};

// HAPUS TV_APPEND_FIELDS global, ganti dengan fungsi:
function makeTvAppendFields(tv: PopularTvShowResult) {
  const tvAppend = makeAppendFields(tv as unknown as Movie);

  // Recommendations: minimal 1 genre sama (lebih longgar)
  const recommended = DUMMY_TV_SHOWS
    .filter(m => m.id !== Number(tv.id))
    .filter(m => m.genre_ids.some(g => tv.genre_ids.includes(g)));

  // Similar: minimal 2 genre sama (lebih ketat)
  const similars = DUMMY_TV_SHOWS
    .filter(m => m.id !== Number(tv.id))
    .filter(m => m.genre_ids.filter(g => tv.genre_ids.includes(g)).length >= 2);

  // Fallback jika hasil kosong
  const fallback = DUMMY_TV_SHOWS.filter(m => m.id !== Number(tv.id));

  const credits = TV_CREDITS_DATA[Number(tv.id)] ?? { cast: [], crew: [] };

  return {
    ...tvAppend,
    credits: {
      id: Number(tv.id),
      cast: credits.cast,
      crew: credits.crew,
    },
    images: {
      ...tvAppend.images,
      backdrops: [
        { file_path: tv.backdrop_path, width: 1920, height: 1080, aspect_ratio: 1.78, vote_average: 5.4, vote_count: 10, iso_639_1: null },
      ],
    },
    videos: {
      results: [
        { 
          id: `trailer-tv-${tv.id}`, 
          key: TV_TRAILER_KEYS[Number(tv.id)] ?? "SUXWAEX2jlg", // ← per TV show
          name: `${tv.name} - Trailer`, 
          site: "YouTube", type: "Trailer", official: true, 
          published_at: "2014-09-30T20:18:00.000Z", 
          iso_639_1: "en", iso_3166_1: "US", size: 1080 
        },
      ],
    },
    recommendations: {
      page: 1, total_pages: 1, total_results: 2,
      results: (recommended.length > 0 ? recommended : fallback).slice(0, 4),
      // results: DUMMY_TV_SHOWS.filter(t => t.id !== tv.id).slice(0, 4),
    },
    similar: {
      page: 1, total_pages: 1, total_results: 2,
      results: (similars.length > 0 ? similars : fallback).slice(0, 4),
      // results: DUMMY_TV_SHOWS.filter(t => t.id !== tv.id).slice(0, 4),
    },
  };
}

// const makeTvShowDetails = (tv: PopularTvShowResult): TvShowsDetailWithPremium => ({

// });

const makeTvShowDetails = (tv: PopularTvShowResult): TvShowsDetailWithPremium => {
  const meta = TV_SEASON_META[tv.id];
  const dubbed = DUMMY_TV_SHOWS.find(t => t.id === Number(tv.id))?.is_dubbed ?? false; // ← tambah
  return {
    is_dubbed: dubbed, 
    // ... semua field yang sudah ada ...
    number_of_seasons: meta?.seasons ?? 2,
    number_of_episodes: meta?.episodes ?? 10,
    seasons: meta?.seasonList ?? [],
    // sisa field tetap sama
    id: tv.id,
    name: tv.name,
    original_name: tv.original_name,
    overview: tv.overview,
    backdrop_path: tv.backdrop_path,
    poster_path: tv.poster_path,
    first_air_date: tv.first_air_date,
    last_air_date: "2013-09-29",
    vote_average: tv.vote_average,
    vote_count: tv.vote_count,
    popularity: tv.popularity,
    adult: tv.adult,
    original_language: tv.original_language,
    origin_country: tv.origin_country,
    genre_ids: tv.genre_ids,
    genres: [{ id: 18, name: "Drama" }, { id: 80, name: "Crime" }],
    status: "Ended",
    tagline: "Dummy tagline",
    type: "Scripted",
    homepage: "",
    in_production: false,
    languages: ["en"],
    // number_of_episodes: 62,
    // number_of_seasons: 5,
    networks: [{ id: 174, name: "AMC", logo_path: "/alqLicR1ZMHMaZGP3xRQxn9sq7p.png", origin_country: "US" }],
    production_companies: [],
    production_countries: [{ iso_3166_1: "US", name: "United States of America" }],
    spoken_languages: [{ english_name: "English", iso_639_1: "en", name: "English" }],
    created_by: [],
    episode_run_time: [47],
    last_episode_to_air: null,
    next_episode_to_air: null,
    // seasons: [
    //   { id: 3572, name: "Season 1", season_number: 1, episode_count: 7, air_date: "2008-01-20", overview: "", poster_path: "/1BP4xYv9ZG4ZVHkL7ocOziBbSYH.jpg", vote_average: 8.2 },
    //   { id: 3573, name: "Season 2", season_number: 2, episode_count: 13, air_date: "2009-03-08", overview: "", poster_path: "/e8GJgkSD4eB4qtR2TBPSmQB3s0Q.jpg", vote_average: 8.5 },
    // ],
  };
};

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — SeasonDetails (untuk tvShows.season)
// ─────────────────────────────────────────────────────────────
type EpisodeWithPremium = Episode & { is_dubbed: boolean }

// const DUMMY_EPISODES: EpisodeWithPremium[] = [
//   {
//     id: 62085,
//     name: "Pilot",
//     overview: "Walter White, a struggling high school chemistry teacher, is diagnosed with inoperable lung cancer.",
//     episode_number: 1,
//     season_number: 1,
//     air_date: "2008-01-20",
//     still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
//     vote_average: 7.7,
//     vote_count: 1234,
//     runtime: 58,
//     show_id: 1396,
//     crew: [],
//     guest_stars: [],
//     production_code: "",
//     is_dubbed: false,
//   },
//   {
//     id: 62086,
//     name: "Cat's in the Bag",
//     overview: "Walt and Jesse attempt to tie up loose ends.",
//     episode_number: 2,
//     season_number: 1,
//     air_date: "2008-01-27",
//     still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
//     vote_average: 7.9,
//     vote_count: 1100,
//     runtime: 48,
//     show_id: 1396,
//     crew: [],
//     guest_stars: [],
//     production_code: "",
//     is_dubbed: true,
//   },
//   {
//     id: 62087,
//     name: "And the Bag's in the River",
//     overview: "Walter fights with his new partner.",
//     episode_number: 3,
//     season_number: 1,
//     air_date: "2008-02-10",
//     still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
//     vote_average: 8.2,
//     vote_count: 1050,
//     runtime: 48,
//     show_id: 1396,
//     crew: [],
//     guest_stars: [],
//     production_code: "",
//     is_dubbed: true,
//   },
//   {
//     id: 6208,
//     name: "Cat's in the Bag",
//     overview: "End To Be King.",
//     episode_number: 1,
//     season_number: 2,
//     air_date: "2008-01-27",
//     still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
//     vote_average: 7.9,
//     vote_count: 1100,
//     runtime: 48,
//     show_id: 1396,
//     crew: [],
//     guest_stars: [],
//     production_code: "",
//     is_dubbed: false,
//   },
//   {
//     id: 6287,
//     name: "You In The Rain",
//     overview: "Walter fights with his new partner.",
//     episode_number: 1,
//     season_number: 2,
//     air_date: "2008-02-10",
//     still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
//     vote_average: 8.2,
//     vote_count: 1050,
//     runtime: 48,
//     show_id: 1396,
//     crew: [],
//     guest_stars: [],
//     production_code: "",
//     is_dubbed: true,
//   },
// ];

// const makeSeason = (id: number, seasonNumber: number): SeasonDetails => ({
//   _id: `season-${id}-${seasonNumber}`,
//   id: 3572 + seasonNumber,
//   name: `Season ${seasonNumber}`,
//   overview: `Season ${seasonNumber} of this show.`,
//   poster_path: "/1BP4xYv9ZG4ZVHkL7ocOziBbSYH.jpg",
//   season_number: seasonNumber,
//   air_date: "2008-01-20",
//   vote_average: 8.4,
//   episodes: DUMMY_EPISODES.map((ep) => ({ ...ep, season_number: seasonNumber })),
// });

// ─── Episode data per TV show ────────────────────────────────
const TV_EPISODES_DATA: Record<number, Record<number, EpisodeWithPremium[]>> = {
  // Breaking Bad (id: 1396)
  1396: {
    1: [
      { id: 62085, name: "Pilot", overview: "Walter White, a struggling chemistry teacher, is diagnosed with cancer.", episode_number: 1, season_number: 1, air_date: "2008-01-20", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 7.7, vote_count: 1234, runtime: 58, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 62086, name: "Cat's in the Bag", overview: "Walt and Jesse attempt to tie up loose ends.", episode_number: 2, season_number: 1, air_date: "2008-01-27", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 7.9, vote_count: 1100, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
      { id: 62087, name: "And the Bag's in the River", overview: "Walter fights with his new partner.", episode_number: 3, season_number: 1, air_date: "2008-02-10", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 8.2, vote_count: 1050, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
      { id: 62088, name: "Cancer Man", overview: "Walt tells his family about his cancer diagnosis.", episode_number: 4, season_number: 1, air_date: "2008-02-17", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 7.8, vote_count: 980, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
    ],
    2: [
      { id: 62100, name: "Seven Thirty-Seven", overview: "Walt and Jesse must deal with the consequences of their actions.", episode_number: 1, season_number: 2, air_date: "2009-03-08", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 8.1, vote_count: 1200, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 62101, name: "Grilled", overview: "Walt and Jesse are held captive by Tuco.", episode_number: 2, season_number: 2, air_date: "2009-03-15", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 8.8, vote_count: 1400, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
      { id: 62102, name: "Bit by a Dead Bee", overview: "Walt hatches an escape plan while Jesse recovers.", episode_number: 3, season_number: 2, air_date: "2009-03-22", still_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", vote_average: 8.0, vote_count: 1050, runtime: 48, show_id: 1396, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
  },

  // Game of Thrones (id: 1399)
  1399: {
    1: [
      { id: 63056, name: "Winter Is Coming", overview: "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon asks Lord Eddard Stark to be the new Hand.", episode_number: 1, season_number: 1, air_date: "2011-04-17", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 9.0, vote_count: 5000, runtime: 62, show_id: 1399, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 63057, name: "The Kingsroad", overview: "The royal party travels south. Ned must make a decision about his daughters.", episode_number: 2, season_number: 1, air_date: "2011-04-24", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.8, vote_count: 4200, runtime: 56, show_id: 1399, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
      { id: 63058, name: "Lord Snow", overview: "Ned gets used to his new role in King's Landing.", episode_number: 3, season_number: 1, air_date: "2011-05-01", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.7, vote_count: 3900, runtime: 58, show_id: 1399, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
    2: [
      { id: 63100, name: "The North Remembers", overview: "The War of the Five Kings begins.", episode_number: 1, season_number: 2, air_date: "2012-04-01", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.9, vote_count: 4500, runtime: 60, show_id: 1399, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 63101, name: "The Night Lands", overview: "Stannis plots an assault. Jon Snow faces a harsh reality.", episode_number: 2, season_number: 2, air_date: "2012-04-08", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.5, vote_count: 3800, runtime: 54, show_id: 1399, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
  },

  // Friends (id: 1668)
  1668: {
    1: [
      { id: 70286, name: "The One Where Monica Gets a Roommate", overview: "Monica's old friend Rachel moves in after leaving her fiancé at the altar.", episode_number: 1, season_number: 1, air_date: "1994-09-22", still_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg", vote_average: 8.3, vote_count: 2000, runtime: 22, show_id: 1668, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 70287, name: "The One with the Sonogram at the End", overview: "Ross learns that his ex-wife is pregnant. Monica panics when her parents come to dinner.", episode_number: 2, season_number: 1, air_date: "1994-09-29", still_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg", vote_average: 8.1, vote_count: 1800, runtime: 22, show_id: 1668, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 70288, name: "The One with the Thumb", overview: "Monica dates a man everyone likes except her. Chandler starts smoking again.", episode_number: 3, season_number: 1, air_date: "1994-10-06", still_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg", vote_average: 7.9, vote_count: 1500, runtime: 22, show_id: 1668, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
    2: [
      { id: 70350, name: "The One with Ross's New Girlfriend", overview: "Ross comes back from China with a new girlfriend.", episode_number: 1, season_number: 2, air_date: "1995-09-21", still_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg", vote_average: 8.4, vote_count: 1700, runtime: 22, show_id: 1668, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 70351, name: "The One with the Breast Milk", overview: "Carol breast-feeds at a restaurant. Julie and Rachel compete for Ross.", episode_number: 2, season_number: 2, air_date: "1995-09-28", still_path: "/b4payKMrCdJiRivMBlMBpLKFOhD.jpg", vote_average: 8.0, vote_count: 1400, runtime: 22, show_id: 1668, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
  },

  // House of the Dragon (id: 94997)
  94997: {
    1: [
      { id: 181806, name: "The Heirs of the Dragon", overview: "King Viserys hosts a tournament to celebrate the birth of his heir.", episode_number: 1, season_number: 1, air_date: "2022-08-21", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.7, vote_count: 3500, runtime: 66, show_id: 94997, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 181807, name: "The Rogue Prince", overview: "Princess Rhaenyra tries to find a match. A Targaryen rogue returns.", episode_number: 2, season_number: 1, air_date: "2022-08-28", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.5, vote_count: 3100, runtime: 60, show_id: 94997, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
      { id: 181808, name: "Second of His Name", overview: "Daemon and the Sea Snake fight for the Stepstones. Viserys faces pressure.", episode_number: 3, season_number: 1, air_date: "2022-09-04", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.8, vote_count: 3200, runtime: 64, show_id: 94997, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
    2: [
      { id: 181900, name: "A Son for a Son", overview: "Daemon and Rhaenyra deal with the fallout of their son's death.", episode_number: 1, season_number: 2, air_date: "2024-06-16", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.9, vote_count: 2800, runtime: 58, show_id: 94997, crew: [], guest_stars: [], production_code: "", is_dubbed: false },
      { id: 181901, name: "Rhaenyra the Cruel", overview: "Rhaenyra struggles to respond to the assassination.", episode_number: 2, season_number: 2, air_date: "2024-06-23", still_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg", vote_average: 8.6, vote_count: 2500, runtime: 55, show_id: 94997, crew: [], guest_stars: [], production_code: "", is_dubbed: true },
    ],
  },
};

const TV_SEASON_META: Record<number, { seasons: number; episodes: number; seasonList: { id: number; name: string; season_number: number; episode_count: number; air_date: string; overview: string; poster_path: string; vote_average: number }[] }> = {
  1396: { // Breaking Bad
    seasons: 2, episodes: 7,
    seasonList: [
      { id: 3572, name: "Season 1", season_number: 1, episode_count: 4, air_date: "2008-01-20", overview: "Walt's journey begins.", poster_path: "/1BP4xYv9ZG4ZVHkL7ocOziBbSYH.jpg", vote_average: 8.2 },
      { id: 3573, name: "Season 2", season_number: 2, episode_count: 3, air_date: "2009-03-08", overview: "Consequences escalate.", poster_path: "/e8GJgkSD4eB4qtR2TBPSmQB3s0Q.jpg", vote_average: 8.5 },
    ]
  },
  1399: { // Game of Thrones
    seasons: 2, episodes: 5,
    seasonList: [
      { id: 3624, name: "Season 1", season_number: 1, episode_count: 3, air_date: "2011-04-17", overview: "Winter is coming.", poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg", vote_average: 8.9 },
      { id: 3625, name: "Season 2", season_number: 2, episode_count: 2, air_date: "2012-04-01", overview: "War of Five Kings.", poster_path: "/u3bZgnGQ9T01sKnFLRpnxXRrFT2.jpg", vote_average: 8.6 },
    ]
  },
  1668: { // Friends
    seasons: 2, episodes: 5,
    seasonList: [
      { id: 3700, name: "Season 1", season_number: 1, episode_count: 3, air_date: "1994-09-22", overview: "Six friends navigate life in NYC.", poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg", vote_average: 8.3 },
      { id: 3701, name: "Season 2", season_number: 2, episode_count: 2, air_date: "1995-09-21", overview: "Ross and Rachel's relationship grows complicated.", poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg", vote_average: 8.4 },
    ]
  },
  94997: { // House of the Dragon
    seasons: 2, episodes: 5,
    seasonList: [
      { id: 4100, name: "Season 1", season_number: 1, episode_count: 3, air_date: "2022-08-21", overview: "The Targaryen civil war begins.", poster_path: "/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg", vote_average: 8.7 },
      { id: 4101, name: "Season 2", season_number: 2, episode_count: 2, air_date: "2024-06-16", overview: "The Dance of the Dragons.", poster_path: "/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg", vote_average: 8.8 },
    ]
  },
};


// ─── Cast data per TV Show ────────────────────────────────────
const TV_CREDITS_DATA: Record<number, { cast: Cast[]; crew: Crew[] }> = {
  1396: { // Breaking Bad
    cast: [
      { id: 17419, name: "Bryan Cranston", original_name: "Bryan Cranston", character: "Walter White", credit_id: "52fe4628c3a36847f8072abc", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 35.44, profile_path: "/7Jahy5LZX2Fo8fGJltMreAI49hC.jpg" },
      { id: 84497, name: "Aaron Paul", original_name: "Aaron Paul", character: "Jesse Pinkman", credit_id: "52fe4628c3a36847f8072ac0", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 22.10, profile_path: "/9OGXdHjGzBdyEFExFHRDMhjiTXI.jpg" },
      { id: 1217739, name: "Anna Gunn", original_name: "Anna Gunn", character: "Skyler White", credit_id: "52fe4628c3a36847f8072ac4", order: 2, cast_id: 3, adult: false, gender: 1, known_for_department: "Acting", popularity: 10.33, profile_path: "/adppyeu3aBye6QySKbRwBFiSGRAd.jpg" },
    ] as Cast[],
    crew: [] as Crew[],
  },
  1399: { // Game of Thrones
    cast: [
      { id: 239019, name: "Emilia Clarke", original_name: "Emilia Clarke", character: "Daenerys Targaryen", credit_id: "52fe4628c3a36847f8072b01", order: 0, cast_id: 1, adult: false, gender: 1, known_for_department: "Acting", popularity: 40.22, profile_path: "/kJmgDkQhMkQkFELpvvDaFjlaLdE.jpg" },
      { id: 1223786, name: "Kit Harington", original_name: "Kit Harington", character: "Jon Snow", credit_id: "52fe4628c3a36847f8072b05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 28.77, profile_path: "/dwRmvQUkddIFkpoKOdIcpGMECpC.jpg" },
      { id: 1606911, name: "Peter Dinklage", original_name: "Peter Dinklage", character: "Tyrion Lannister", credit_id: "52fe4628c3a36847f8072b09", order: 2, cast_id: 3, adult: false, gender: 2, known_for_department: "Acting", popularity: 32.55, profile_path: "/9b47DjMsWDAnFOQ9HBbOfV1iCRB.jpg" },
    ] as Cast[],
    crew: [] as Crew[],
  },
  1668: { // Friends
    cast: [
      { id: 2386, name: "Jennifer Aniston", original_name: "Jennifer Aniston", character: "Rachel Green", credit_id: "52fe4628c3a36847f8072c01", order: 0, cast_id: 1, adult: false, gender: 1, known_for_department: "Acting", popularity: 38.90, profile_path: "/1gFEkd5Dd8RcHJYPkFhxBVqkHhH.jpg" },
      { id: 20679, name: "Courteney Cox", original_name: "Courteney Cox", character: "Monica Geller", credit_id: "52fe4628c3a36847f8072c05", order: 1, cast_id: 2, adult: false, gender: 1, known_for_department: "Acting", popularity: 20.11, profile_path: "/aSVFCzpVDmLqdPBiDEBwIoXmHHu.jpg" },
      { id: 10483, name: "Matt LeBlanc", original_name: "Matt LeBlanc", character: "Joey Tribbiani", credit_id: "52fe4628c3a36847f8072c09", order: 2, cast_id: 3, adult: false, gender: 2, known_for_department: "Acting", popularity: 14.66, profile_path: "/yS6yf2zMCVUPNIhXJDZH5UGcmhv.jpg" },
    ] as Cast[],
    crew: [] as Crew[],
  },
  94997: { // House of the Dragon
    cast: [
      { id: 1649989, name: "Paddy Considine", original_name: "Paddy Considine", character: "King Viserys I Targaryen", credit_id: "52fe4628c3a36847f8072d01", order: 0, cast_id: 1, adult: false, gender: 2, known_for_department: "Acting", popularity: 18.33, profile_path: "/7Bde5Ym4HHvGFPZYfPiWFU9PVBR.jpg" },
      { id: 1340975, name: "Matt Smith", original_name: "Matt Smith", character: "Prince Daemon Targaryen", credit_id: "52fe4628c3a36847f8072d05", order: 1, cast_id: 2, adult: false, gender: 2, known_for_department: "Acting", popularity: 24.77, profile_path: "/b8MnRsORzkL4tUPUkMJJNVhFZBh.jpg" },
      { id: 1373737, name: "Olivia Cooke", original_name: "Olivia Cooke", character: "Alicent Hightower", credit_id: "52fe4628c3a36847f8072d09", order: 2, cast_id: 3, adult: false, gender: 1, known_for_department: "Acting", popularity: 20.44, profile_path: "/tauvDHzGkdpxRKwXAcqa3aRBhEl.jpg" },
    ] as Cast[],
    crew: [] as Crew[],
  },
};



// Helper untuk ambil episodes berdasarkan show id + season
function getEpisodesForSeason(showId: number | string, seasonNumber: number): EpisodeWithPremium[] {
  return TV_EPISODES_DATA[Number(showId)]?.[seasonNumber] ?? [];
}

// GANTI makeSeason lama dengan ini:
function makeSeason(showId: number, seasonNumber: number): SeasonDetails {
  const episodes = getEpisodesForSeason(showId, seasonNumber);
  return {
    _id: `season-${showId}-${seasonNumber}`,
    id: 3572 + seasonNumber,
    name: `Season ${seasonNumber}`,
    overview: `Season ${seasonNumber} of this show.`,
    poster_path: "/1BP4xYv9ZG4ZVHkL7ocOziBbSYH.jpg",
    season_number: seasonNumber,
    air_date: episodes[0]?.air_date ?? "2020-01-01",
    vote_average: 8.4,
    episodes: episodes,
  };
}


// ─────────────────────────────────────────────────────────────
// DUMMY DATA — Search results
// ─────────────────────────────────────────────────────────────

const DUMMY_GENRES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

const DUMMY_TV_GENRES: Genre[] = [
  { id: 10759, name: "Action & Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 10762, name: "Kids" },
  { id: 9648, name: "Mystery" },
  { id: 10763, name: "News" },
  { id: 10764, name: "Reality" },
  { id: 10765, name: "Sci-Fi & Fantasy" },
  { id: 10766, name: "Soap" },
  { id: 10767, name: "Talk" },
  { id: 10768, name: "War & Politics" },
  { id: 37, name: "Western" },
];

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────

const DATES_NOW_PLAYING: Dates = { maximum: "2025-07-10", minimum: "2025-06-12" };
const DATES_UPCOMING: Dates = { maximum: "2025-08-07", minimum: "2025-07-11" };
const DATES_ON_AIR: Dates = { maximum: "2025-07-10", minimum: "2025-06-12" };

function makePage<T>(allResults: T[], page = 1, pageSize = 20) {
  const total = allResults.length;
  const totalPages = Math.ceil(total / pageSize) || 1;
  const start = (page - 1) * pageSize;
  const results = allResults.slice(start, start + pageSize); // ← slice per page
  return { page, results, total_results: total, total_pages: totalPages };
}

//helper filter berdasarkan kategori di home
function moviesByCategory(category: MovieCategory) {
  return DUMMY_MOVIES.filter(m => m.categories.includes(category));
}

function tvByCategory(category: TvCategory) {
  return DUMMY_TV_SHOWS.filter(t => t.categories.includes(category));
}


// Cari movie by id, fallback ke movie pertama
function findMovie(id: number | string): Movie {
  return DUMMY_MOVIES.find((m) => m.id === Number(id)) ?? DUMMY_MOVIES[0];
}

// Cari TV by id, fallback ke TV pertama
function findTv(id: number | string): PopularTvShowResult {
  return DUMMY_TV_SHOWS.find((t) => t.id === Number(id)) ?? DUMMY_TV_SHOWS[0];
}

// Filter berdasarkan search query (case-insensitive)
function filterMovies(query: string): Movie[] {
  if (!query) return DUMMY_MOVIES;
  return DUMMY_MOVIES.filter((m) =>
    m.title.toLowerCase().includes(query.toLowerCase()) ||
    m.original_title.toLowerCase().includes(query.toLowerCase())
  );
}

function filterTvShows(query: string): PopularTvShowResult[] {
  if (!query) return DUMMY_TV_SHOWS;
  return DUMMY_TV_SHOWS.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase()) ||
    t.original_name.toLowerCase().includes(query.toLowerCase())
  );
}

const TRENDING_MOVIES: MovieWithMediaType[] = DUMMY_MOVIES.map((m) => ({ ...m, media_type: "movie" as const }));
const TRENDING_TV: TVWithMediaType[] = DUMMY_TV_SHOWS.map((t) => ({ ...t, media_type: "tv" as const }));

// ─────────────────────────────────────────────────────────────
// MOCK CLIENT — drop-in untuk `new TMDB(token)`
// ─────────────────────────────────────────────────────────────

export const mockTmdb = {
  stream: {
    movieUrl: (id: number | string): string => {
      return MOVIE_STREAM_URLS[Number(id)] ?? "https://www.youtube.com/watch?v=SUXWAEX2jlg";
    },
  },
  // ── movies ───────────────────────────────────────────────────
  movies: {
    // tmdb.movies.details(id) → MovieDetails
    // tmdb.movies.details(id, ['credits','images',...]) → AppendToResponse<MovieDetails, ...>
    // details: async <T extends AppendToResponseMovieKey[]>(
    //   id: number,
    //   _appendToResponse?: T
    // ): Promise<AppendToResponse<MovieDetailsWithPremium, T, "movie">> => {
    //   const base = makeMovieDetails(findMovie(id));
    //   return { ...base, ...APPEND_FIELDS } as unknown as AppendToResponse<MovieDetailsWithPremium, T, "movie">;
    // },
    details: async <T extends AppendToResponseMovieKey[]>(
      id: number,
      _appendToResponse?: T
    ): Promise<AppendToResponse<MovieDetailsWithPremium, T, "movie">> => {
        
        const movie = findMovie(id);
        const base = makeMovieDetails(movie);
        const appendFields = makeAppendFields(movie); // ← pakai fungsi, bukan konstanta
        
        return { ...base, ...appendFields } as unknown as AppendToResponse<MovieDetailsWithPremium, T, "movie">;
      },
      
    // stream: {
    //   movieUrl: (id: number | string): string => {
    //     return MOVIE_STREAM_URLS[Number(id)] ?? "https://www.youtube.com/watch?v=SUXWAEX2jlg";
    // },

    popular:    async ({ page = 1 } = {}) => makePage(moviesByCategory("popular"), page),
    nowPlaying: async ({ page = 1 } = {}) => ({ ...makePage(moviesByCategory("now_playing"), page), dates: DATES_NOW_PLAYING }),
    upcoming:   async ({ page = 1 } = {}) => ({ ...makePage(moviesByCategory("upcoming"), page), dates: DATES_UPCOMING }),
    topRated:   async ({ page = 1 } = {}) => makePage(moviesByCategory("top_rated"), page),
  },
  

  // ── tvShows ──────────────────────────────────────────────────
  tvShows: {
    // tmdb.tvShows.details(id) → TvShowsDetailWithPremium
    // tmdb.tvShows.details(id, ['credits','images',...]) → AppendToResponse<TvShowsDetailWithPremium, ...>
    details: async <T extends AppendToResponseTvKey[]>(
      id: number,
      _appendToResponse?: T
    ): Promise<AppendToResponse<TvShowsDetailWithPremium, T, "tvShow">> => {
      const tv = findTv(id);
      const base = makeTvShowDetails(tv);
      const appendFields = makeTvAppendFields(tv); // ← per TV show
      
      return { ...base, ...appendFields } as unknown as AppendToResponse<TvShowsDetailWithPremium, T, "tvShow">;
    },

    // tmdb.tvShows.season(id, seasonNumber) → SeasonDetails
    // season: async (id: number, seasonNumber: number): Promise<SeasonDetails> =>
    //   makeSeason(id, seasonNumber),
    season: async (id: number, seasonNumber: number): Promise<SeasonDetails> =>
      makeSeason(id, seasonNumber), // id sekarang diteruskan dengan benar

    popular:  async ({ page = 1 } = {}) => makePage(tvByCategory("popular"), page),
    onTheAir: async ({ page = 1 } = {}) => ({ ...makePage(tvByCategory("on_the_air"), page), dates: DATES_ON_AIR }),
    topRated: async ({ page = 1 } = {}) => makePage(tvByCategory("top_rated"), page),
  },

  // ── trending ─────────────────────────────────────────────────
  trending: {
    trending: async (mediaType, _timeWindow, { page = 1 } = {}) => {
      if (mediaType === "movie") {
        const cat = _timeWindow === "day" ? "trending_day" : "trending_week";
        return makePage(moviesByCategory(cat).map(m => ({ ...m, media_type: "movie" as const })), page);
      }
      if (mediaType === "tv") {
        const cat = _timeWindow === "day" ? "trending_day" : "trending_week";
        return makePage(tvByCategory(cat).map(t => ({ ...t, media_type: "tv" as const })), page);
      }
      return makePage([...TRENDING_MOVIES, ...TRENDING_TV], page);
    },
  },

  // ── discover ─────────────────────────────────────────────────
  discover: {
    movie: async ({ page = 1, with_genres }: { page?: number; with_genres?: string } = {}): Promise<{
      page: number; results: MovieDiscoverResult[]; total_results: number; total_pages: number;
    }> => {
      let results = DUMMY_MOVIES as unknown as MovieDiscoverResult[];
      if (with_genres) {
        const ids = with_genres.split(",").map(Number);
        results = results.filter((m: any) => m.genre_ids?.some((g: number) => ids.includes(g)));
      }
      return makePage(results, page);
    },

    tvShow: async ({ page = 1, with_genres }: { page?: number; with_genres?: string } = {}): Promise<{
      page: number; results: TvShowDiscoverResult[]; total_results: number; total_pages: number;
    }> => {
      let results = DUMMY_TV_SHOWS as unknown as TvShowDiscoverResult[];
      if (with_genres) {
        const ids = with_genres.split(",").map(Number);
        results = results.filter((t: any) => t.genre_ids?.some((g: number) => ids.includes(g)));
      }
      return makePage(results, page);
    },
  },

  // ── search ───────────────────────────────────────────────────
  search: {
    movies: async ({ query, page = 1 }: { query: string; page?: number }) => ({
      ...makePage(filterMovies(query), page),
    }),

    tvShows: async ({ query, page = 1 }: { query: string; page?: number }) => ({
      ...makePage(filterTvShows(query) as any[], page),
    }),
  },

  // ── genres ───────────────────────────────────────────────────
  genres: {
    movies: async (): Promise<{ genres: Genre[] }> => ({ genres: DUMMY_GENRES }),
    tvShows: async (): Promise<{ genres: Genre[] }> => ({ genres: DUMMY_TV_GENRES }),
  },
};
// ENDOFFILE
// echo "Done"