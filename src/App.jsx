import { useEffect, useState } from "react";

import {
  Globe,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Menu,
  Radio,
  TrendingUp,
  Clock,
  ArrowUpRight,
  X,
} from "lucide-react";

import { getData } from "country-list";

import { fetchNews } from "./services/newsApi";

import "./index.css";

// Get all countries and sort them alphabetically
const countries = getData().sort((a, b) => a.name.localeCompare(b.name));

// Convert a country code into a flag emoji
function getCountryFlag(countryCode) {
  if (!countryCode) return "🌍";

  return countryCode
    .toUpperCase()
    .replace(/./g, (character) =>
      String.fromCodePoint(127397 + character.charCodeAt(0)),
    );
}

// Format the article publication date
function formatDate(dateString) {
  if (!dateString) return "Recently published";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function ArticleImage({ src, alt, iconSize = 32, loading }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  if (!src || imageFailed) {
    return (
      <div className="image-fallback">
        <Radio size={iconSize} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setImageFailed(true)}
    />
  );
}

function App() {
  // Country selection
  const [countryCode, setCountryCode] = useState("ug");

  // Category selection
  const [selectedCategory, setSelectedCategory] = useState("Home");

  // Search input
  const [searchQuery, setSearchQuery] = useState("");

  // Search query that has actually been submitted
  const [submittedQuery, setSubmittedQuery] = useState("");

  // News articles received from our backend
  const [articles, setArticles] = useState([]);

  // Loading and error states
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Theme and mobile navigation
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Find the selected country's name
  const selectedCountry =
    countries.find((country) => country.code.toLowerCase() === countryCode)
      ?.name || "Uganda";

  // Load news whenever country, category, or submitted search changes
  useEffect(() => {
    let ignore = false;

    async function loadNews() {
      setIsLoading(true);
      setError("");

      try {
        const results = await fetchNews({
          country: countryCode,
          category: selectedCategory,
          query: submittedQuery,
        });

        // Convert NewsData articles into the format used by our UI
        const formattedArticles = results.map((article, index) => ({
          // NewsData.io v2 uses "id"; v1 used "article_id".
          id: article.id || article.article_id || index,

          category: article.category?.[0] || selectedCategory,

          title: article.title || "Untitled article",

          summary:
            article.meta_description ||
            article.description ||
            article.content ||
            "No article summary available.",

          // In v2 the image is nested inside media.image_url.
          // Keep the v1 field as a fallback for compatibility.
          image: article.media?.image_url || article.image_url || "",

          time: article.published_at || article.pubDate || "",

          source:
            article.source?.name ||
            article.source_name ||
            article.source_id ||
            "News source",

          link: article.url || article.link || "",
        }));

        if (!ignore) {
          setArticles(formattedArticles);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong while loading news.");

          setArticles([]);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadNews();

    // Prevent an older request from updating the page
    // after the user changes country or category
    return () => {
      ignore = true;
    };
  }, [countryCode, selectedCategory, submittedQuery, reloadKey]);

  // The backend has already filtered news by country,
  // category, and search query.
  const featuredArticle = articles[0];

  const trendingArticles = articles.slice(1, 4);

  const topStories = articles.slice(1);

  // Submit the search form
  function handleSearch(event) {
    event.preventDefault();

    setSubmittedQuery(searchQuery.trim());
  }

  // Clear the current search
  function handleClearSearch() {
    setSearchQuery("");
    setSubmittedQuery("");
  }

  // Categories shown in the navigation
  const categories = [
    "Home",
    "World",
    "Politics",
    "Business",
    "Economy",
    "Technology",
    "Sports",
    "Entertainment",
    "Health",
    "Education",
  ];

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      {/* HEADER */}
      <header className="header">
        <div className="header-top">
          {/* Logo */}
          <a href="/" className="logo">
            <Radio size={28} />

            <span>
              Daily<span className="logo-highlight">Pulse</span>
            </span>
          </a>

          {/* Country selector */}
          <div className="country-selector">
            <Globe size={18} />

            <select
              value={countryCode}
              onChange={(event) => setCountryCode(event.target.value)}
              aria-label="Select country"
            >
              {countries.map((country) => (
                <option key={country.code} value={country.code.toLowerCase()}>
                  {getCountryFlag(country.code)} {country.name}
                </option>
              ))}
            </select>

            <ChevronDown size={16} />
          </div>

          {/* Search */}
          <form className="search-form" onSubmit={handleSearch}>
            <Search size={18} />

            <input
              type="search"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search news"
            />

            {searchQuery && (
              <button
                type="button"
                className="clear-search"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}

            <button type="submit" className="search-button">
              Search
            </button>
          </form>

          {/* Theme toggle */}
          <button
            className="theme-toggle"
            onClick={() => setDarkMode((previous) => !previous)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* CATEGORY NAVIGATION */}
        <nav className={`category-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "category-active" : ""}
              onClick={() => {
                setSelectedCategory(category);
                setMobileMenuOpen(false);
              }}
            >
              {category}
            </button>
          ))}
        </nav>
      </header>

      {/* BREAKING NEWS TICKER */}
      <section className="breaking-news">
        <div className="breaking-label">
          <span className="breaking-dot"></span>
          <strong>BREAKING</strong>
        </div>

        <p>
          Latest news and updates from <strong>{selectedCountry}</strong>
        </p>

        <span className="breaking-live">
          <span className="breaking-dot"></span>
          LIVE
        </span>
      </section>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="section-heading">
          <div>
            <h1>
              {submittedQuery
                ? `Search results`
                : selectedCategory === "Home"
                  ? "Today's Headlines"
                  : selectedCategory}
            </h1>

            <p>
              News from {selectedCountry}
              {submittedQuery ? ` matching "${submittedQuery}"` : ""}
            </p>
          </div>

          <span className="updated-label">
            <Clock size={14} />
            Latest updates
          </span>
        </div>

        {/* LOADING STATE */}
        {isLoading && (
          <div className="news-state">
            <div className="loading-spinner"></div>
            <h2>Loading news...</h2>
            <p>Fetching the latest stories for {selectedCountry}.</p>
          </div>
        )}

        {/* ERROR STATE */}
        {!isLoading && error && (
          <div className="news-state error-state">
            <h2>Unable to load news</h2>

            <p>{error}</p>

            <button onClick={() => setReloadKey((previous) => previous + 1)}>
              Try again
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !error && articles.length === 0 && (
          <div className="news-state">
            <h2>No articles found</h2>

            <p>Try another category, country, or search term.</p>
          </div>
        )}

        {/* NEWS CONTENT */}
        {!isLoading && !error && featuredArticle && (
          <>
            {/* FEATURED + TRENDING */}
            <section className="featured-layout">
              {/* Featured article */}
              <article className="featured-article">
                <a
                  href={featuredArticle.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="featured-image"
                >
                  <ArticleImage
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    iconSize={48}
                  />

                  <span className="article-category">
                    {featuredArticle.category}
                  </span>
                </a>

                <div className="featured-details">
                  <span className="article-source">
                    {featuredArticle.source}
                  </span>

                  <h2>
                    <a
                      href={featuredArticle.link || "#"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {featuredArticle.title}
                    </a>
                  </h2>

                  <p>{featuredArticle.summary}</p>

                  <div className="article-meta">
                    <span>
                      <Clock size={14} />
                      {formatDate(featuredArticle.time)}
                    </span>

                    <a
                      href={featuredArticle.link || "#"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read full story
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </article>

              {/* Trending stories */}
              <aside className="trending-sidebar">
                <div className="sidebar-heading">
                  <TrendingUp size={18} />
                  <h2>Trending Stories</h2>
                </div>

                {trendingArticles.length > 0 ? (
                  trendingArticles.map((article, index) => (
                    <article className="trending-item" key={article.id}>
                      <span className="trending-number">0{index + 1}</span>

                      <div>
                        <span className="article-source">{article.source}</span>

                        <h3>
                          <a
                            href={article.link || "#"}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {article.title}
                          </a>
                        </h3>

                        <span className="trending-time">
                          {formatDate(article.time)}
                        </span>
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="sidebar-empty">
                    More trending stories will appear here.
                  </p>
                )}
              </aside>
            </section>

            {/* TOP STORIES */}
            <section className="top-stories-section">
              <div className="top-stories-heading">
                <h2>Top Stories</h2>

                <span>{articles.length} articles</span>
              </div>

              <div className="top-stories-grid">
                {topStories.map((article) => (
                  <article className="story-card" key={article.id}>
                    <a
                      href={article.link || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="story-image"
                    >
                      <ArticleImage
                        src={article.image}
                        alt={article.title}
                        iconSize={32}
                        loading="lazy"
                      />
                    </a>

                    <div className="story-details">
                      <span className="article-category-text">
                        {article.category}
                      </span>

                      <h3>
                        <a
                          href={article.link || "#"}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {article.title}
                        </a>
                      </h3>

                      <p>{article.summary}</p>

                      <div className="story-meta">
                        <span>{article.source}</span>
                        <span>{formatDate(article.time)}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} DailyPulse. The world, in focus.</p>
      </footer>
    </div>
  );
}

export default App;
