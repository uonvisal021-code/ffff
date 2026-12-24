import { useMemo, useState } from "react";

const products = [
  {
    name: "Studio Noise-Cancelling Headphones",
    category: "Electronics",
    price: 79.99,
    oldPrice: 99.99,
    rating: "4.9",
    reviews: 1234,
    badge: "-20%",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    tone: "lavender",
  },
  {
    name: "Everyday Linen Shirt",
    category: "Fashion",
    price: 29.99,
    oldPrice: 39.99,
    rating: "4.8",
    reviews: 812,
    badge: "-25%",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85",
    tone: "sage",
  },
  {
    name: "Daily Glow Serum",
    category: "Beauty",
    price: 16.99,
    oldPrice: 19.99,
    rating: "4.9",
    reviews: 645,
    badge: "-15%",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
    tone: "peach",
  },
  {
    name: "Compact Coffee Maker",
    category: "Home & Living",
    price: 48.99,
    oldPrice: 69.99,
    rating: "4.7",
    reviews: 963,
    badge: "-30%",
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=700&q=85",
    tone: "sand",
  },
  {
    name: "Daytrip Canvas Backpack",
    category: "Fashion",
    price: 39.99,
    oldPrice: 49.99,
    rating: "4.8",
    reviews: 1108,
    badge: "-20%",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
    tone: "blue",
    button: "Add to Cart",
  },
];

const categories = [
  { name: "Electronics", icon: "⌘", color: "blue" },
  { name: "Fashion", icon: "♧", color: "rose" },
  { name: "Home & Living", icon: "⌂", color: "yellow" },
  { name: "Beauty", icon: "♧", color: "pink" },
  { name: "Sports", icon: "◉", color: "sky" },
  { name: "Toys & Kids", icon: "✿", color: "orange" },
  { name: "Books", icon: "▤", color: "violet" },
  { name: "Pet Supplies", icon: "♧", color: "mint" },
];

const money = (amount) => `$${amount.toFixed(2)}`;

function Logo({ light = false }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#home" aria-label="Viva home">
      <span className="brand-symbol" aria-hidden="true">24</span>
      <span className="brand-word">
        24 HOUSE
        <small>LIVE BETTER</small>
      </span>
    </a>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(2);
  const [wishlist, setWishlist] = useState([]);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch =
        !normalizedQuery ||
        `${product.name} ${product.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  function addToCart(productName) {
    setCartCount((count) => count + 1);
    setNotice(`${productName} added to your cart.`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function toggleWishlist(productName) {
    setWishlist((saved) =>
      saved.includes(productName)
        ? saved.filter((name) => name !== productName)
        : [...saved, productName],
    );
  }

  function subscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  }

  return (
    <div className="store" id="home">
      <div className="announcement">
        <span>✦</span> Free shopping on orders over $49 <i />
        <span>↻</span> 30-day easy returns <i />
        <span>♙</span> Secure payments
      </div>

      <header className="site-header">
        <Logo />
        <label className="search-box">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            placeholder="Search products, brands and more..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span className="search-icon" aria-hidden="true">⌕</span>
        </label>
        <div className="header-actions">
          <a href="#footer" className="header-action"><span>♙</span>Account</a>
          <button
            className="header-action"
            type="button"
            onClick={() => setNotice(wishlist.length ? `${wishlist.length} saved favorite${wishlist.length === 1 ? "" : "s"}.` : "Tap a heart to save your favorite finds.")}
          >
            <span className="action-icon">♡{wishlist.length > 0 && <b>{wishlist.length}</b>}</span>Wishlist
          </button>
          <button className="header-action" type="button" onClick={() => setNotice(`Your cart has ${cartCount} items.`)}>
            <span className="action-icon">♧<b>{cartCount}</b></span>Cart
          </button>
        </div>
      </header>

      <nav className="main-nav" aria-label="Main navigation">
        <button className="category-menu" type="button" onClick={() => { setCategory("All"); document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span>☰</span> All Categories
        </button>
        <div className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#top-picks">Shop</a>
          <a href="#top-picks">Deals</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#categories">Brands</a>
          <a href="#stories">Inspiration</a>
          <a href="#footer">Track Order</a>
        </div>
      </nav>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="hero-kicker">GOOD THINGS, EVERY DAY</span>
            <h1 id="hero-title">Elevate Your<br />Everyday</h1>
            <p>Discover quality products across every category — made for the way you live.</p>
            <a className="primary-button" href="#top-picks">Shop now <span>→</span></a>
            <div className="hero-trust">
              <span>♢ <small>Premium quality</small></span>
              <span>◇ <small>Great prices</small></span>
              <span>♧ <small>Loved by 10K+ customers</small></span>
            </div>
          </div>
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90"
              alt="A calm, sunlit getaway surrounded by nature"
            />
            <div className="sale-tag"><small>SUMMER</small><strong>SALE</strong><span>UP TO</span><b>40%</b><small>OFF SELECT STYLES</small></div>
          </div>
          <div className="hero-dots" aria-hidden="true"><b /><i /><i /><i /></div>
        </section>

        <section className="category-strip" id="categories" aria-label="Shop by category">
          {categories.map((item) => (
            <button
              className={`category-item${category === item.name ? " category-selected" : ""}`}
              key={item.name}
              type="button"
              onClick={() => {
                setCategory(category === item.name ? "All" : item.name);
                document.getElementById("top-picks")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className={`category-icon ${item.color}`}>{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
          <button className="category-item" type="button" onClick={() => setCategory("All")}>
            <span className="category-icon all-icon">⠿</span><span>View all</span>
          </button>
        </section>

        <section className="products-section" id="top-picks">
          <div className="section-heading">
            <div>
              <h2>{category === "All" ? "Top Picks For You" : category} <span>✦</span></h2>
              <p>Little things that make every day better.</p>
            </div>
            {category !== "All" ? (
              <button className="text-link" type="button" onClick={() => setCategory("All")}>Clear filter ×</button>
            ) : (
              <a className="text-link" href="#top-picks">See all deals <span>→</span></a>
            )}
          </div>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className={`product-image ${product.tone}`}>
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className="discount">{product.badge}</span>
                    <button
                      className={`favorite${wishlist.includes(product.name) ? " is-favorite" : ""}`}
                      type="button"
                      aria-label={`${wishlist.includes(product.name) ? "Remove" : "Add"} ${product.name} ${wishlist.includes(product.name) ? "from" : "to"} wishlist`}
                      onClick={() => toggleWishlist(product.name)}
                    >{wishlist.includes(product.name) ? "♥" : "♡"}</button>
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <div className="rating"><span>★★★★★</span> <small>{product.rating} ({product.reviews.toLocaleString()})</small></div>
                    <div className="product-bottom">
                      <p><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></p>
                      <button className="add-button" type="button" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product.name)}>+</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>⌕</span>
              <h3>No products found</h3>
              <p>Try a different search or browse all of our favorite finds.</p>
              <button className="text-link" type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Show all products →</button>
            </div>
          )}
        </section>

        <section className="promo-grid" id="new-arrivals" aria-label="Featured collections">
          <a className="promo-card promo-fashion" href="#top-picks" onClick={() => setCategory("Fashion")}>
            <div><small>NEW ARRIVALS</small><h2>Fresh Styles<br />Just In</h2><span>Shop now →</span></div>
            <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=85" alt="New season handbag" loading="lazy" />
          </a>
          <a className="promo-card promo-home" href="#top-picks" onClick={() => setCategory("Home & Living")}>
            <div><small>HOME REFRESH</small><h2>Make Your<br />Space Better</h2><span>Shop now →</span></div>
            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=85" alt="A cozy, bright living room" loading="lazy" />
          </a>
          <a className="promo-card promo-tech" href="#top-picks" onClick={() => setCategory("Electronics")}>
            <div><small>TECH ESSENTIALS</small><h2>Upgrade Your<br />Lifestyle</h2><span>Shop now →</span></div>
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=85" alt="Modern wristwatch" loading="lazy" />
          </a>
        </section>

        <section className="reviews-section" id="stories">
          <div className="section-heading review-heading">
            <h2>Loved By Thousands <span>♥</span></h2>
            <p><strong>4.8/5</strong> average rating <span>★★★★★</span></p>
          </div>
          <div className="review-grid">
            <article className="review-card">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80" alt="" loading="lazy" />
              <div><strong>Sarah J. <i>✓</i></strong><span className="review-stars">★★★★★</span><p>“Amazing quality and fast delivery! Viva has become my go-to store for everything.”</p></div>
            </article>
            <article className="review-card">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="" loading="lazy" />
              <div><strong>Michael T. <i>✓</i></strong><span className="review-stars">★★★★★</span><p>“Great prices, excellent customer service, and super easy returns. Highly recommend!”</p></div>
            </article>
            <article className="review-card">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="" loading="lazy" />
              <div><strong>Priya K. <i>✓</i></strong><span className="review-stars">★★★★★</span><p>“I love the variety they offer. I can find everything in one place. So convenient!”</p></div>
            </article>
          </div>
        </section>

        <section className="newsletter">
          <div className="mail-art" aria-hidden="true">✉</div>
          <div className="newsletter-copy"><h2>Stay in the Loop</h2><p>Get exclusive deals, new arrivals and style inspiration straight to your inbox.</p></div>
          <form onSubmit={subscribe}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" type="email" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} required disabled={subscribed} />
            <button type="submit" disabled={subscribed}>{subscribed ? "You're in!" : "Subscribe"}</button>
            <small>{subscribed ? "Thanks for joining the ViVA community!" : "♢ We respect your privacy. Unsubscribe anytime."}</small>
          </form>
        </section>

        <section className="service-row" aria-label="Our service promises">
          <div><span>♧</span><p><strong>Free Shipping</strong><small>On orders over $49</small></p></div>
          <div><span>↻</span><p><strong>Easy Returns</strong><small>30 days return policy</small></p></div>
          <div><span>♙</span><p><strong>Secure Payments</strong><small>100% secure checkout</small></p></div>
          <div><span>☏</span><p><strong>24/7 Support</strong><small>We're here to help</small></p></div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-about">
            <Logo light />
            <p>Your one-stop shop for quality products across every category. Live better with ViVA.</p>
            <div className="social-links"><a href="#footer" aria-label="Facebook">f</a><a href="#footer" aria-label="Instagram">◎</a><a href="#footer" aria-label="Twitter">𝕏</a><a href="#footer" aria-label="YouTube">▶</a></div>
          </div>
          <div className="footer-column"><strong>Shop</strong><a href="#categories">All Categories</a><a href="#new-arrivals">New Arrivals</a><a href="#top-picks">Best Sellers</a><a href="#top-picks">Deals</a><a href="#top-picks">Gift Cards</a></div>
          <div className="footer-column"><strong>Customer Service</strong><a href="#footer">Track Order</a><a href="#footer">Returns & Refunds</a><a href="#footer">Shipping Info</a><a href="#footer">FAQ</a><a href="#footer">Contact Us</a></div>
          <div className="footer-column"><strong>Company</strong><a href="#footer">About Us</a><a href="#footer">Careers</a><a href="#stories">Blog</a><a href="#footer">Affiliate Program</a><a href="#footer">Sustainability</a></div>
          <div className="app-promo"><strong>Download Our App</strong><p>Shop on the go with our mobile app.</p><a href="#footer">◉ App Store</a><a href="#footer">▶ Google Play</a></div>
        </div>
        <div className="footer-bottom"><span>© 2024 ViVA. All rights reserved.</span><a href="#footer">Privacy Policy</a><a href="#footer">Terms of Service</a><a href="#footer">Cookie Policy</a><button type="button">🇺🇸 &nbsp; United States⌄</button></div>
      </footer>

      {notice && <div className="toast" role="status">{notice}<button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}>×</button></div>}
    </div>
  );
}

export default App;
