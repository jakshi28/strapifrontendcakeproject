import { useState } from "react";
import Cakes from "./Cakes";
import OrderForm from "./OrderForm";
import "./App.css";

function App() {
  const [selectedCake, setSelectedCake] = useState(null);

  return (
    <>
      <header className="header">
        <h1>🎂 Sweet Delights Bakery</h1>
        <p>Fresh cakes, delivered to your door</p>
      </header>

      <main className="container">
        <h2 className="section-title">Our Cakes</h2>
        <Cakes onOrder={setSelectedCake} />
      </main>

      <OrderForm cake={selectedCake} onClose={() => setSelectedCake(null)} />

      <footer className="footer">© 2026 Sweet Delights Bakery</footer>
    </>
  );
}

export default App;