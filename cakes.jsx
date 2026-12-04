import { useEffect, useState } from "react";

const API = "http://localhost:1337";

export default function Cakes() {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCakes() {
      try {
        const response = await fetch(`${API}/api/cakes?populate=*`);
        if (!response.ok) {
          throw new Error(`Cake API returned ${response.status}`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("Cake API response did not contain a data list");
        }

        setCakes(
          result.data.map((cake) => ({
            ...cake.attributes,
            ...cake,
            id: cake.id,
          })),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load cakes");
      } finally {
        setLoading(false);
      }
    }

    loadCakes();
  }, []);

  if (loading) return <p>Loading cakes...</p>;
  if (error) return <p role="alert">Could not load cakes: {error}</p>;
  if (cakes.length === 0) return <p>No cakes found.</p>;

  return (
    <div className="cake-list">
      {cakes.map((cake) => {
        const image = cake.image?.data ?? cake.image;
        const imageItem = Array.isArray(image) ? image[0] : image;
        const imageUrl = imageItem?.attributes?.url ?? imageItem?.url;

        return (
          <div className="cake-card" key={cake.id}>
            {imageUrl && <img src={API + imageUrl} alt={cake.name ?? "Cake"} />}
            <h3>{cake.name}</h3>
            <p>{cake.flavor}</p>
            <p>Rs. {cake.price}</p>
          </div>
        );
      })}
    </div>
  );
}
