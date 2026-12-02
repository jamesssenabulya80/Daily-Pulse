import { useState } from "react";
import {
  Globe,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Menu,
  Radio,
} from "lucide-react";

import "./index.css";

function App() {
  const [country, setCountry] = useState("Uganda");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const countries = [
    { name: "Uganda", code: "UG" },
    { name: "Kenya", code: "KE" },
    { name: "Tanzania", code: "TZ" },
    { name: "Rwanda", code: "RW" },
    { name: "Singapore", code: "SG" },
    { name: "United States", code: "US" },
    { name: "United Kingdom", code: "GB" },
    { name: "India", code: "IN" },
    { name: "Nigeria", code: "NG" },
    { name: "South Africa", code: "ZA" },
  ];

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
    <div className={darkMode ? "app dark-mode" : "app"}>
      {/* HEADER */}
      <header className="main-header">
        <div className="header-top">
          {/* LOGO */}
          <div className="brand">
            <div className="brand-icon">
              <Radio size={24} />
            </div>

            <div className="brand-text">
              <h1>
                Daily<span>Pulse</span>
              </h1>

              <p>Your world. Your news.</p>
            </div>
          </div>

          {/* COUNTRY SELECTOR */}
          <div className="country-selector">
            <Globe size={18} />

            <select
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            >
              {countries.map((item) => (
                <option key={item.code} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <ChevronDown size={16} className="country-chevron" />
          </div>

          {/* SEARCH */}
          <form
            className="search-box"
            onSubmit={(event) => event.preventDefault()}
          >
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
          <button className="mobile-menu-button">
            <Menu size={24} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="category-navigation">
          {categories.map((category) => (
            <button
              key={category}
              className={
                category === "Home" ? "category-link active" : "category-link"
              }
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
          <p>Stay informed with the latest headlines from around the world.</p>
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

        <section className="news-placeholder">
          <div className="placeholder-icon">
            <Globe size={32} />
          </div>

          <h3>Your news feed starts here</h3>

          <p>
            We're preparing the latest stories for {country}. Soon, you'll see
            real headlines, images, and breaking updates here.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
