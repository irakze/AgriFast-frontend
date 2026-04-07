import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const getCartCount = () => {
    const stored = localStorage.getItem("agrifastCart");
    return stored ? JSON.parse(stored).reduce((sum, item) => sum + item.quantity, 0) : 0;
  };

  useEffect(() => {
    const updateCount = () => setCartCount(getCartCount());
    updateCount();

    window.addEventListener("storage", updateCount);
    window.addEventListener("cartUpdated", updateCount);

    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("cartUpdated", updateCount);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>AgriFast 🌱</h2>
      </div>

      <button className="navbar-toggle" onClick={() => setOpen((value) => !value)}>
        ☰
      </button>

      <div className={`navbar-links ${open ? "open" : ""}`}>
        <NavLink to="/" end onClick={() => setOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/products" onClick={() => setOpen(false)}>
          Products
        </NavLink>
        <NavLink to="/cart" onClick={() => setOpen(false)}>
          Cart
          {cartCount > 0 && <span className="navbar-badge">{cartCount}</span>}
        </NavLink>
        <NavLink to="/register" onClick={() => setOpen(false)}>
          Register
        </NavLink>
        <NavLink to="/login" onClick={() => setOpen(false)}>
          Login
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;