import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("agrifastCart");
    setItems(stored ? JSON.parse(stored) : []);
  }, []);

  const updateCart = (nextItems) => {
    setItems(nextItems);
    localStorage.setItem("agrifastCart", JSON.stringify(nextItems));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const changeQuantity = (id, delta) => {
    const next = items
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(next);
  };

  const removeItem = (id) => {
    const next = items.filter((item) => item.id !== id);
    updateCart(next);
  };

  const clearCart = () => {
    updateCart([]);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="page cart-page">
      <section className="cart-card">
        <div className="cart-header">
          <div>
            <h2>Your cart</h2>
            <p>{items.length ? `${items.length} item(s) ready to checkout` : "Your cart is empty."}</p>
          </div>
          {items.length > 0 && (
            <button className="secondary" onClick={clearCart}>
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Add products from the store to see them here.</p>
            <Link className="button button-primary" to="/products">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="cart-item-meta">
                      <span>{item.price.toLocaleString()} RWF each</span>
                      <div className="quantity-controls">
                        <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                  <button className="cart-remove" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <div className="summary-card">
                <h3>Order summary</h3>
                <p>{items.length} products</p>
                <div className="summary-total">
                  <span>Total</span>
                  <strong>{total.toLocaleString()} RWF</strong>
                </div>
                <button className="button button-primary">Proceed to checkout</button>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
