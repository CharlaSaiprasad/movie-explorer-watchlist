const { useState, useEffect } = React;

const MOVIES = [
  { id: 1, title: "Avengers: Doomsday", language: "English, Telugu", genre: "Action", rating: "9.1/10", votes: "1.5M+ Interested", poster: "posters/avengers.jpg" },
  { id: 2, title: "Dune: Part Three", language: "English, Telugu", genre: "Sci-Fi", rating: "8.9/10", votes: "320K+ Votes", poster: "posters/dune3.jpg" },
  { id: 3, title: "Vrushakarma", language: "Telugu", genre: "Action", rating: "8.4/10", votes: "45K+ Votes", poster: "posters/vrushakarma.jpg" },
  { id: 4, title: "Idupu Kayitham", language: "Telugu", genre: "Drama", rating: "9.4/10", votes: "13.5K+ Votes", poster: "posters/idupu-kayitham.webp" },
  { id: 5, title: "Aakasamlo Oka Tara", language: "Telugu", genre: "Drama", rating: "8.6/10", votes: "62K+ Votes", poster: "posters/aakasamlo-oka-tara.jpg" },
  { id: 6, title: "Ramayana", language: "Hindi, Telugu", genre: "Drama", rating: "9.0/10", votes: "890K+ Votes", poster: "posters/ramayana.jpg" },
  { id: 7, title: "Eetha", language: "Hindi", genre: "Drama", rating: "8.9/10", votes: "54K+ Votes", poster: "posters/eetha.jpg" },
  { id: 8, title: "MaatruBhumi", language: "Telugu", genre: "Action", rating: "8.1/10", votes: "21K+ Votes", poster: "posters/maatrubhumi.jpg" }
];

function MovieCard({ movie, isSaved, onToggleWatchlist }) {
  return (
    <div className="movie-card">
      <div>
        <div className="poster-wrap">
          <img src={movie.poster} alt={`${movie.title} poster`} className="poster-img" />
          <div className="rating-bar">
            <span className="rating-score"><span className="star">★</span> {movie.rating}</span>
            <span className="votes-text">{movie.votes}</span>
          </div>
        </div>
        <div className="movie-body">
          <div className="movie-title">{movie.title}</div>
          <div className="movie-meta">{movie.genre} • {movie.language}</div>
        </div>
      </div>
      <div className="card-actions">
        <button
          type="button"
          onClick={() => onToggleWatchlist(movie)}
          className={`watchlist-btn ${isSaved ? "saved" : ""}`}
        >
          {isSaved ? "Remove from Watchlist" : "+ Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [activeTab, setActiveTab] = useState("browse");
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("bms_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bms_watchlist", JSON.stringify(watchlist));
    } catch {
      // Ignore storage errors
    }
  }, [watchlist]);

  const genres = ["All", "Action", "Sci-Fi", "Drama"];

  function toggleWatchlist(movie) {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      return exists ? prev.filter((item) => item.id !== movie.id) : [...prev, movie];
    });
  }

  const sourceList = activeTab === "browse" ? MOVIES : watchlist;
  const filteredMovies = sourceList.filter((movie) => {
    const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
    const matchesSearch = movie.title.toLowerCase().includes(searchText.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <div>
      <header>
        <div className="header-inner">
          <div>
            <h1>Movie Explorer</h1>
            <div className="subtitle">Now Showing in Hyderabad</div>
          </div>
          <div className="tab-group">
            <button
              type="button"
              onClick={() => setActiveTab("browse")}
              className={`tab-btn ${activeTab === "browse" ? "active-browse" : ""}`}
            >
              Now Showing ({MOVIES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("watchlist")}
              className={`tab-btn ${activeTab === "watchlist" ? "active-watchlist" : ""}`}
            >
              Watchlist ({watchlist.length})
            </button>
          </div>
        </div>
      </header>

      <main>
        <div className="controls">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search movies..."
            className="search-input"
          />
          <div className="genre-group">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`genre-btn ${selectedGenre === genre ? "active" : ""}`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="empty-box">
            {activeTab === "watchlist" && watchlist.length === 0
              ? "Your watchlist is empty. Add movies from Now Showing!"
              : "No movies match your search."}
          </div>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isSaved={watchlist.some((item) => item.id === movie.id)}
                onToggleWatchlist={toggleWatchlist}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
