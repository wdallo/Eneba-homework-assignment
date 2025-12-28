import { useEffect, useState } from "react";
import "./App.css";
import fetchGames from "./utils/api";
import GameCard from "./components/GameCard";
import Layout from "./layout/Layout";

// Debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const App = () => {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Debounce search term with 500ms delay
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await fetchGames(debouncedSearch);
        setGames(result);
      } catch (error) {
        console.error("Failed to fetch games:", error);
        setGames([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedSearch]);

  return (
    <Layout search={search} setSearch={setSearch}>
      <div className="results-section">
        <p className="results-info">
          {loading ? "Searching..." : `Results found: ${games.length}`}
        </p>
      </div>
      <div className="product-grid">
        {loading ? (
          <div className="results-info">Loading...</div>
        ) : games.length === 0 ? (
          <div className="results-info win-size">
            <hr />
            <h2 className="no-data-title">GAME NOT FOUND</h2>
            Try searching for a different game or check your spelling
          </div>
        ) : (
          games.map((game) => <GameCard key={game.id} game={game} />)
        )}
      </div>
    </Layout>
  );
};

export default App;
