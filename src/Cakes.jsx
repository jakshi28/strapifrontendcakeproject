import { useEffect, useState } from "react";
import axios from "axios";
export const API = import.meta.env.VITE_API_URL;

export default function Cakes({ onOrder }) {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/api/cakes?populate=*`)
      .then((res) => setCakes(res.data.data))
      .catch((err) => {
        console.log(err);
        setError("Cakes load aagala. Strapi run aaguthaa nu check pannunga.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="info">Loading cakes...</p>;
  if (error) return <p className="info error">{error}</p>;
  if (cakes.length === 0) return <p className="info">Cakes illa. Strapi la cakes add panni Publish pannunga.</p>;

  return (
    <div className="cake-list">
      {cakes.map((cake) => {
        const img = cake.image?.[0]?.url;
        return (
          <div className="cake-card" key={cake.id}>
            {img ? (
              <img src={img.startsWith("http") ? img : API + img} alt={cake.Name} />
            ) : (
              <div className="no-image">🎂</div>
            )}
            <div className="cake-body">
              <h3>{cake.Name}</h3>
              <span className="flavor">{cake.flavor}</span>
              <p className="desc">{cake.description}</p>
              <div className="cake-bottom">
                <span className="price">Rs. {cake.price}</span>
                <button onClick={() => onOrder(cake)}>Order Now</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}