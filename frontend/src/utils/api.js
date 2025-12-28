const API_URL = "http://localhost:3000";

const fetchGames = async (search = "") => {
  try {
    // Validate search term on frontend before sending
    if (search && (search.length > 50 || !/^[\w\s\-\.]+$/.test(search))) {
      console.warn("Invalid search term, skipping request");
      return [];
    }

    const res = await fetch(
      `${API_URL}/list${search ? `?search=${encodeURIComponent(search)}` : ""}`
    );

    if (!res.ok) {
      if (res.status === 422) {
        console.warn("Search term rejected by server");
        return []; // Return empty array instead of throwing
      }
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const result = await res.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching games:", error);
    return []; // Return empty array on any error
  }
};

export default fetchGames;
