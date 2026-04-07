import { useMemo, useState } from "react";
import products from "../data/products";
import "./Products.css";

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortOrder, setSortOrder] = useState("recommended");
  const [statusMessage, setStatusMessage] = useState("");

  const productTypes = useMemo(
    () => [...new Set(products.map((item) => item.type))],
    []
  );

  const filteredProducts = useMemo(() => {
    let list = products.filter((item) => {
      const term = searchTerm.trim().toLowerCase();
      const matchesName = item.name.toLowerCase().includes(term);
      const matchesDescription = item.description.toLowerCase().includes(term);
      const matchesType = filterType === "all" || item.type === filterType;
      return (matchesName || matchesDescription) && matchesType;
    });

    if (sortOrder === "price-low") {
      list = [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [searchTerm, filterType, sortOrder]);

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("agrifastCart") || "[]");
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("agrifastCart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    setStatusMessage(`${product.name} added to cart`);
    setTimeout(() => setStatusMessage(""), 2000);
  };

  return (
    <div className="products">
      <div className="products-header">
        <div>
          <h2>Available Products 🌱</h2>
          <p className="products-subtitle">Search, filter, and add items to your cart.</p>
        </div>
        <div className="products-meta">
          {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""}
        </div>
      </div>

      <div className="filter-bar">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
        />

        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All types</option>
          {productTypes.map((type) => (
            <option value={type} key={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>

      {statusMessage && <p className="status-message">{statusMessage}</p>}

      {filteredProducts.length === 0 ? (
        <p className="empty-state">No products match your search. Try another keyword or category.</p>
      ) : (
        <div className="product-list">
          {filteredProducts.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="card-body">
                <span className="product-tag">{item.type}</span>
                <h3>{item.name}</h3>
                <p className="card-description">{item.description}</p>
                <p className="card-price">{item.price.toLocaleString()} RWF</p>
                <button className="button button-primary" onClick={() => handleAddToCart(item)}>
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;