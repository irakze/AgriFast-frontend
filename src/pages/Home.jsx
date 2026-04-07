import { Link } from "react-router-dom";
import seedImage from "../assets/seed.jpg";
import "./Home.css";

function Home() {
  return (
    <main className="page page-home">
      <section className="hero">
        <div className="hero-copy">
          <span className="home-badge">AgriFast</span>
          <h1>Grow smarter with quality seeds, fertilizer, and crop protection.</h1>
          <p>
            Explore local agricultural products, fast buying, and easy order management—all in a clean marketplace experience.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/products">
              Browse products
            </Link>
            <Link className="button button-secondary" to="/register">
              Join now
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={seedImage} alt="Quality agricultural seeds" />
        </div>

        <div className="features-grid">
          <article className="feature-card">
            <h3>Fast ordering</h3>
            <p>Search and add products quickly with a responsive shopping flow.</p>
          </article>
          <article className="feature-card">
            <h3>Smart filtering</h3>
            <p>Filter by seeds, fertilizers, or pesticides to find what you need faster.</p>
          </article>
          <article className="feature-card">
            <h3>Cart ready</h3>
            <p>Add items to your cart and review them before checkout.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;