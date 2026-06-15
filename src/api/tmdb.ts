// src/api/tmdb.ts
import { IS_DEVELOPMENT } from "@/utils/constants";
import { mockTmdb, MOVIE_STREAM_URLS, TV_STREAM_URLS } from "./custom-tmdb";
// import { TMDB } from "tmdb-ts";

// const realTmdb = new TMDB(token);

// export const tmdb = IS_DEVELOPMENT ? customTmdb : real
// ;
export const tmdb = mockTmdb;
export { MOVIE_STREAM_URLS, TV_STREAM_URLS };