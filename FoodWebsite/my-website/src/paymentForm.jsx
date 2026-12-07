import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "./cartSlice";
import Footer from "./footer";
import Image from "./image";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/orders";

export default function PaymentFormPage() {
  const cartItems = useSelector((state) => state.carts.items || []);
  const reduxToken = useSelector((state) => state.auth.token);
const token = reduxToken || localStorage.getItem("token");
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subtotal = Array.isArray(cartItems)
    ? cartItems.reduce((sum, item) => sum + (item?.price * item?.quantity || 0), 0) : 0;
  const shippingFee = 30;
  const total = subtotal + shippingFee;

  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", city: "", postalCode: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
 // DEBUG - paste this temporarily
  const debugToken = localStorage.getItem("token");
  console.log("Redux token:", token);
  console.log("LocalStorage token:", debugToken);
  console.log("isAuthenticated:", isAuthenticated);
  console.log("Authorization header will be:", `Bearer ${token}`);
    if (!isAuthenticated || !token) {
      alert("Please login first to place an order.");
      navigate("/login");
      return;
    }

    const emptyField = Object.entries(form).find(([, v]) => !v);
    if (emptyField) { alert(`Please fill out ${emptyField[0]}`); return; }
    if (cartItems.length === 0) { alert("Your cart is empty!"); return; }

    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        foodId: String(item.id),
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image || "",
      }));

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ items: orderItems, shippingAddress: form }),
      });

      const data = await res.json();
      if (data.success) {
        dispatch(clearCart());
        navigate(`/track-order/${data.order._id}`);
      } else {
        alert(data.message || "Order failed. Please try again.");
      }
    } catch (err) {
      alert("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Image title="Checkout" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 lg:flex lg:gap-12">
        {/* Form */}
        <div className="lg:w-2/3 bg-white sm:p-8">
          <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {["name", "email", "phone", "country", "city", "postalCode"].map((field) => (
              <input
                key={field}
                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                name={field}
                placeholder={`Enter your ${field}`}
                value={form[field]}
                onChange={handleChange}
                className="w-full border-b p-2 focus:outline-none focus:border-red-600 transition"
                required
              />
            ))}
            <button
              type="submit"
              disabled={loading || cartItems.length === 0}
              className="bg-red-600 text-white px-6 py-3 rounded-lg mt-4 hover:bg-red-700 transition disabled:opacity-60 w-full font-semibold"
            >
              {loading ? "Placing Order..." : `Place Order & Pay ₹${total}`}
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:w-1/3 mt-8 lg:mt-0">
          <div className="bg-red-50 p-5 sm:p-6 rounded-2xl shadow-sm lg:sticky lg:top-24">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-600">{item.name} × {item.quantity}</span>
                  <span className="font-medium">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-red-200 pt-3 space-y-1">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span><span>₹{shippingFee}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-800 pt-2 border-t border-red-200 mt-2">
                <span>Total</span><span className="text-red-600">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
