const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function fetchNews({ country, category, query }) {
  const newsUrl = new URL(`${API_BASE_URL}/api/news`);

  if (country) {
    newsUrl.searchParams.set("country", country);
  }

  if (category && category !== "Home") {
    const categoryValue =
      category === "Economy" ? "business" : category.toLowerCase();

    newsUrl.searchParams.set("category", categoryValue);
  }

  if (query) {
    newsUrl.searchParams.set("q", query);
  }

  const response = await fetch(newsUrl);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch news");
  }

  return data.results || [];
}
