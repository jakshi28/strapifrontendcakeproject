import { useState } from "react";
import axios from "axios";
export const API = import.meta.env.VITE_API_URL;

const emptyForm = {
  customerName: "",
  phone: "",
  address: "",
  quantity: 1,
  message: "",
  deliveryDate: "",
};

export default function OrderForm({ cake, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!cake) return null;

  const today = new Date().toISOString().split("T")[0];
  const total = cake.price * (Number(form.quantity) || 0);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    setForm(emptyForm);
    setSuccess(false);
    setError("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.post(`${API}/api/orders`, {
        data: {
          ...form,
          quantity: Number(form.quantity),
          cakeName: cake.Name,
        },
      });
      setSuccess(true);
    } catch (err) {
      console.log(err.response?.data);
      setError("Order fail aayiduchu. Marubadi try pannunga.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={handleClose}>✕</button>

        {success ? (
          <div className="success">
            <h2>🎉 Order Placed!</h2>
            <p>Nandri, {form.customerName}! Ungal <b>{cake.Name}</b> order confirm aachu.</p>
            <button onClick={handleClose}>OK</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2>Order: {cake.Name}</h2>
            <p className="price">Rs. {cake.price} each</p>

            <label>Your Name</label>
            <input name="customerName" value={form.customerName} onChange={handleChange} required />

            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} required />

            <label>Delivery Address</label>
            <textarea name="address" rows="3" value={form.address} onChange={handleChange} required />

            <div className="row">
              <div>
                <label>Quantity</label>
                <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} required />
              </div>
              <div>
                <label>Delivery Date</label>
                <input name="deliveryDate" type="date" min={today} value={form.deliveryDate} onChange={handleChange} required />
              </div>
            </div>

            <label>Message on Cake (optional)</label>
            <input name="message" value={form.message} onChange={handleChange} placeholder="Happy Birthday!" />

            <h3 className="total">Total: Rs. {total}</h3>

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Placing order..." : "Place Order"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}