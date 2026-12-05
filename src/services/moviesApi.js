import axios from "axios";
const API_KEY = "f2a2e17687bd84d204c94d953bd9d56d";
const API = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const fetchTrending = async () => {
  const { data } = await API.get("/trending/movie/day", {
    params: {
      api_key: API_KEY
    },
  });

  return data.results;
};


export const fetchMovies = async (query) => {
  const { data } = await API.get("/search/movie", {
    params: {
      api_key: API_KEY,
      query,
    },
  });

  return data.results;
};

// Movie details
export const fetchMovieById = async (movieId) => {
  const { data } = await API.get(`/movie/${movieId}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return data;
};

// Cast
export const fetchMovieCast = async (movieId) => {
  const { data } = await API.get(`/movie/${movieId}/credits`, {
    params: {
      api_key: API_KEY,
    },
  });

  return data.cast;
};

// Reviews
export const fetchMovieReviews = async (movieId) => {
  const { data } = await API.get(`/movie/${movieId}/reviews`, {
    params: {
      api_key: API_KEY,
    },
  });

  return data.results;
};
