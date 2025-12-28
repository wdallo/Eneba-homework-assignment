import { useState } from "react";

const GameCard = ({ game }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleImageError = (e) => {
    e.target.src =
      "https://static.vecteezy.com/system/resources/previews/019/551/975/non_2x/error-page-page-not-found-icon-in-line-style-design-isolated-on-white-background-editable-stroke-vector.jpg";
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="card">
      <div className="card-image">
        <img
          src={
            game.image_url ||
            "https://static.vecteezy.com/system/resources/previews/019/551/975/non_2x/error-page-page-not-found-icon-in-line-style-design-isolated-on-white-background-editable-stroke-vector.jpg"
          }
          alt={game.name}
          onError={handleImageError}
        />

        {/* Wishlist Button */}
        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleWishlistClick}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="card-badges">
          <div className="cashback-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
            </svg>
            CASHBACK
          </div>
          <div className="platform-badge">
            <span className="platform-icon"></span>
            {game.platform || "Steam"}
          </div>
        </div>
      </div>
      <div className="card-content-wrapper">
        <div className="card-content">
          <h3 className="card-title">{game.name}</h3>
          <p className="card-region">{game.region || "??"}</p>
          <div>
            <span className="old-price">From {game.old_price || 0} €</span>
            <span className="discount">-{game.discount_percent || 0}%</span>
          </div>
          <div className="current-price">{game.price || 0} €</div>
          <div className="cashback-line">Cashback: {game.cashback || 0} €</div>
          <div className="sales-count">
            <span className="heart">♡</span>
            {game.sales_count || 0}
          </div>
        </div>
        <div className="slide-up-buttons">
          <button className="extra-btn yellow">Add to cart</button>
          <button className="extra-btn outline">Explore options</button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
