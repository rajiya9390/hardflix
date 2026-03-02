const API_KEY = 'a9beba0f';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovies = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
    const data = await response.json();
    return data.Search || [];
  } catch (error) {
    console.error(`Error fetching movies for ${query}:`, error);
    return [];
  }
};

export const fetchMovieDetail = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching movie detail for ${id}:`, error);
    return null;
  }
};

// Predetermined categories for Netflix look
export const CATEGORIES = [
  { title: "Trending Now", query: "Action" },
  { title: "Netflix Originals", query: "Marvel" },
  { title: "Top Rated", query: "Bestseller" },
  { title: "Sci-Fi Hits", query: "Space" },
  { title: "Comedy Classics", query: "Comedy" },
  { title: "Documentaries", query: "Nature" }
];
