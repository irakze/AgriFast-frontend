import { useState } from "react";
import "./Auth.css";

function Register() {
  const [name, setName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [place, setPlace] = useState("");
  const [productType, setProductType] = useState("seed");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, telephone, place, productType, email, password);
  };

  return (
    <main className="page page-auth">
      <section className="auth-card">
        <h2>Register</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Telephone"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Place"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
          <select
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          >
            <option value="seed">Seed</option>
            <option value="fertilizer">Fertilizer</option>
            <option value="pesticide">Pesticide</option>
          </select>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Register</button>
        </form>
      </section>
    </main>
  );
}

export default Register;