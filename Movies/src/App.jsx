import { useEffect, useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMovies(query = "") {
    setLoading(true);
    setError("");

    if (!API_KEY) {
      setError("TMDB API key is missing. Add VITE_API_KEY to Movies/.env.");
      setMovies([]);
      setLoading(false);
      return;
    }

    const endpoint = query.trim() ? "/search/movie" : "/movie/popular";
    const params = new URLSearchParams({
      api_key: API_KEY,
      language: "en-US",
      page: "1",
    });

    if (query.trim()) {
      params.set("query", query.trim());
    }

    try {
      const response = await fetch(`${BASE_URL}${endpoint}?${params}`);
      if (!response.ok) {
        throw new Error("Unable to fetch movies. Check your API key.");
      }

      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fetchMovies();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    setSelectedMovie(null);
    fetchMovies(search);
  }

  function handlePopular() {
    setSearch("");
    setSelectedMovie(null);
    fetchMovies();
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Movie Explorer</h1>
        <p>Discover Amazing Movies from Around the World</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for a Movie..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <button className="popular-button" onClick={handlePopular}>
          Popular Movies
        </button>
      </header>

      <main>
        <h2>Explore Movies</h2>
        {loading && <p>Loading Movies...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && movies.length === 0 && <p>No Movies Found</p>}
        {!loading && !error && (
          <div className="container">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                {movie.poster_path ? (
                  <img
                    src={`${IMAGE_URL}${movie.poster_path}`}
                    alt={movie.title}
                  />
                ) : (
                  <div className="no-poster">No Poster Available</div>
                )}
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>
                    {typeof movie.vote_average === "number"
                      ? movie.vote_average.toFixed(1)
                      : "Not rated"}
                  </p>
                  <p>{movie.release_date || "Unknown Release Date"}</p>
                  <button onClick={() => setSelectedMovie(movie)}>
                    View details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMovie.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedMovie(null)}
              aria-label="Close movie details"
            >
              X
            </button>
            <h2>{selectedMovie.title}</h2>
            <p>
              {typeof selectedMovie.vote_average === "number"
                ? selectedMovie.vote_average.toFixed(1)
                : "Not rated"}
            </p>
            <p>{selectedMovie.release_date || "Unknown Release Date"}</p>
            <p>{selectedMovie.overview || "Unknown Description"}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
