const Header = ({ search, setSearch }) => {
  const handleClearSearch = () => {
    setSearch("");
  };

  return (
    <header className="eneba-header">
      <div className="info-bar">
        <span className="text-bar">
          <img
            src="https://static.eneba.games/branding/v2/logoFull.svg"
            alt="Eneba"
            width={20}
          />
          Ganes, Gift Cards, Top-Ups & More | Best Deals
        </span>
      </div>

      <div className="header-container">
        <div className="logo">
          <a href="/">
            <img
              src="https://static.eneba.games/branding/v2/logoFull.svg"
              alt="Eneba"
              width={100}
            />
          </a>
        </div>

        <div className="search-container">
          <div className="search-wrapper">
            <svg
              className="search-icon"
              width="20"
              height="20"
              viewBox="0 0 20 20"
            >
              <path
                d="M19 19l-3.5-3.5M15.5 8a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
              placeholder="Search games..."
            />
            {search && (
              <button
                className="search-clear"
                onClick={handleClearSearch}
                type="button"
              >
                <svg width="16" height="16" viewBox="0 0 16 16">
                  <path
                    d="M12 4L4 12M4 4l8 8"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="header-right">
          <div className="lang-currency">
            <svg
              className="flag"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="circle">
                  <circle cx="10" cy="10" r="10" />
                </clipPath>
              </defs>
              <g clipPath="url(#circle)">
                <rect x="0" y="0" width="20" height="6.67" fill="#FFCC00" />
                <rect x="0" y="6.67" width="20" height="6.67" fill="#228B22" />
                <rect x="0" y="13.33" width="20" height="6.67" fill="#DC143C" />
              </g>
            </svg>
            <span>English | EUR</span>
          </div>

          <button className="icon-button" type="button">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </button>

          <button className="icon-button" type="button">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </button>

          <div className="user-section">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
