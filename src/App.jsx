import { useState } from "react";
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
} from "lucide-react";
import "./index.css";
import { getData } from "country-list";

// const countries = [
//   { name: "Uganda", code: "UG" },
//   { name: "Kenya", code: "KE" },
//   { name: "Tanzania", code: "TZ" },
//   { name: "Rwanda", code: "RW" },
//   { name: "Singapore", code: "SG" },
//   { name: "United States", code: "US" },
//   { name: "United Kingdom", code: "GB" },
//   { name: "India", code: "IN" },
//   { name: "Nigeria", code: "NG" },
//   { name: "South Africa", code: "ZA" },
// ];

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

const articles = [
  {
    id: 1,
    category: "World",
    title:
      "Global leaders meet to discuss the future of international cooperation",
    summary:
      "Leaders from across the world are gathering for discussions on trade, security and shared global challenges.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    time: "15 min ago",
    source: "DailyPulse World",
    featured: true,
  },
  {
    id: 2,
    category: "Politics",
    title: "New policy proposals spark debate among lawmakers",
    summary:
      "A series of proposed reforms has prompted discussions about the country's political direction.",
    image:
      "https://images.unsplash.com/photo-1520869562399-e772f042f644?auto=format&fit=crop&w=800&q=85",
    time: "28 min ago",
    source: "DailyPulse Politics",
  },
  {
    id: 3,
    category: "Business",
    title: "Markets respond as businesses prepare for a changing economy",
    summary:
      "Companies are adjusting their strategies as investors watch the latest economic developments.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=85",
    time: "42 min ago",
    source: "DailyPulse Business",
  },
  {
    id: 4,
    category: "Technology",
    title:
      "Technology companies explore the next generation of digital innovation",
    summary:
      "New developments in artificial intelligence and digital services continue to shape the technology industry.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=85",
    time: "1 hour ago",
    source: "DailyPulse Tech",
  },
  {
    id: 5,
    category: "Sports",
    title: "Football fans look ahead to an exciting weekend of matches",
    summary:
      "Teams are preparing for important fixtures as supporters anticipate another action-packed weekend.",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=85",
    time: "1 hour ago",
    source: "DailyPulse Sports",
  },
  {
    id: 6,
    category: "Health",
    title: "Health experts highlight the importance of community wellness",
    summary:
      "Public health professionals are encouraging communities to take practical steps toward healthier living.",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=85",
    time: "2 hours ago",
    source: "DailyPulse Health",
  },
];

const countries = getData().sort((a, b) => a.name.localeCompare(b.name));

function getCountryFlag(code) {
  return code
    .toUpperCase()
    .replace(/./g, (character) =>
      String.fromCodePoint(character.charCodeAt(0) + 127397),
    );
}

function App() {
  const [country, setCountry] = useState("Uganda");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "Home" || article.category === selectedCategory;

    const searchText =
      `${article.title} ${article.summary} ${article.category}`.toLowerCase();

    const matchesSearch = searchText.includes(searchQuery.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  const featuredArticle = filteredArticles[0];

  const trendingArticles = filteredArticles.slice(1, 4);

  const topStories = filteredArticles.filter(
    (article) => article.id !== featuredArticle?.id,
  );

  function handleSearch(event) {
    event.preventDefault();
  }

  function handleCategoryClick(category) {
    setSelectedCategory(category);
    setMobileMenuOpen(false);
  }

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>
      {/* HEADER */}
      <header className="main-header">
        <div className="header-top">
          <div className="brand">
            <div className="brand-icon">
              <Radio size={24} />
            </div>

            <div className="brand-text">
              <h1>
                Daily<span>Pulse</span>
              </h1>
              <p>The world, in focus.</p>
            </div>
          </div>

          {/* COUNTRY SELECTOR */}
          <div className="country-selector">
            <Globe size={18} />

            <select
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              aria-label="Select country"
            >
              {countries.map((item) => (
                <option key={item.code} value={item.name}>
                  {getCountryFlag(item.code)} {item.name}
                </option>
              ))}
            </select>

            <ChevronDown size={16} className="country-chevron" />
          </div>

          {/* SEARCH */}
          <form className="search-box" onSubmit={handleSearch}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search news, topics..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />

            <button type="submit">Search</button>
          </form>

          {/* THEME BUTTON */}
          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* MOBILE MENU */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* CATEGORY NAVIGATION */}
        <nav
          className={
            mobileMenuOpen
              ? "category-navigation mobile-open"
              : "category-navigation"
          }
        >
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-link active"
                  : "category-link"
              }
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </nav>
      </header>

      {/* BREAKING NEWS */}
      <section className="breaking-news">
        <div className="breaking-label">
          <span className="breaking-dot"></span>
          BREAKING NEWS
        </div>

        <div className="breaking-content">
          <p>Your daily briefing: Stay informed with the latest headlines.</p>
        </div>

        <div className="breaking-country">
          <Globe size={15} />
          <span>{country}</span>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="page-heading">
          <div>
            <p className="section-eyebrow">YOUR DAILY BRIEFING</p>

            <h2>
              News from <span>{country}</span>
            </h2>

            <p className="page-description">
              Discover the latest stories shaping your country and the world.
            </p>
          </div>
        </div>

        {featuredArticle ? (
          <>
            {/* FEATURED + TRENDING */}
            <section className="featured-layout">
              <article className="featured-article">
                <div className="featured-image">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                  />

                  <span className="featured-category">
                    {featuredArticle.category}
                  </span>
                </div>

                <div className="featured-details">
                  <div className="article-meta">
                    <span>{featuredArticle.source}</span>
                    <span className="meta-separator">•</span>
                    <Clock size={14} />
                    <span>{featuredArticle.time}</span>
                  </div>

                  <h3>{featuredArticle.title}</h3>

                  <p>{featuredArticle.summary}</p>

                  <button className="read-more">
                    Read full story <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>

              <aside className="trending-sidebar">
                <div className="section-title">
                  <h3>
                    <TrendingUp size={19} />
                    Trending
                  </h3>
                  <span>Today</span>
                </div>

                {trendingArticles.length > 0 ? (
                  <div className="trending-list">
                    {trendingArticles.map((article, index) => (
                      <article className="trending-item" key={article.id}>
                        <span className="trending-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="trending-details">
                          <span className="trending-category">
                            {article.category}
                          </span>

                          <h4>{article.title}</h4>

                          <span className="trending-time">{article.time}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="empty-trending">
                    More trending stories will appear here.
                  </p>
                )}
              </aside>
            </section>

            {/* TOP STORIES */}
            <section className="top-stories-section">
              <div className="section-title top-stories-heading">
                <div>
                  <p className="section-eyebrow">THE LATEST</p>
                  <h3>Top Stories</h3>
                </div>

                <span className="stories-country">{country}</span>
              </div>

              {topStories.length > 0 ? (
                <div className="top-stories-grid">
                  {topStories.map((article) => (
                    <article className="story-card" key={article.id}>
                      <div className="story-image">
                        <img src={article.image} alt={article.title} />
                        <span className="story-category">
                          {article.category}
                        </span>
                      </div>

                      <div className="story-details">
                        <div className="article-meta">
                          <Clock size={14} />
                          <span>{article.time}</span>
                        </div>

                        <h4>{article.title}</h4>

                        <p>{article.summary}</p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="no-stories">
                  No more stories in this section yet.
                </div>
              )}
            </section>
          </>
        ) : (
          <section className="no-results">
            <Search size={34} />
            <h3>No stories found</h3>
            <p>Try another search or choose a different news category.</p>

            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Home");
              }}
            >
              Show all stories
            </button>
          </section>
        )}

        <p className="sample-notice">
          These are sample articles for the website preview. Real news will be
          displayed after API integration.
        </p>
      </main>
    </div>
  );
}

export default App;
