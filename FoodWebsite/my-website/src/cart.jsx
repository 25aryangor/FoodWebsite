import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, removeFromCart } from "./cartSlice";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import Cartss from "./assets/p-6.jpg";
import PaymentForm from "./paymentForm";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";
import Image from "./image";
function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.carts?.items || []);
  const [showPayment, setshowPayment] = useState(false);
const navigate = useNavigate();
  // const INC = (id) => dispatch(increment(id));
  //  const DEC = (id) => dispatch(decrement(id));
 
const total = Array.isArray(cartItems)
  ? cartItems.reduce((sum, item) => sum + (item?.price * item?.quantity || 0), 0)
  : 0;
 
 
  const handleClosePayment = () => setshowPayment(false);
 
  return (
    <>
      {/* 🔥 BANNER */}
 
      <Image title="Your Cart" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {cartItems.length === 0 ? (
          <p className="text-center text-lg font-semibold">
            Your cart is empty 😢
          </p>
        ) : (
         
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border border-white">
                <thead className="bg-white-100">
                  <tr>
                    <th className="p-4 border">Image</th>
                    <th className="p-4 border">Product Title</th>
                    <th className="p-4 border">Price</th>
                    <th className="p-4 border">Quantity</th>
                    <th className="p-4 border text-center">Delete</th>
                  </tr>
                </thead>
 
                <tbody>
                  {Array.isArray(cartItems) && cartItems.map((item) => (
                    <tr key={item.id} className="border-t text-center">
                 
                      <td className="p-4 border">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-contain mx-auto"
                        />
                      </td>
 
                     
                      <td className="p-4 border font-medium">
                        {item.name}
                      </td>
 
                      <td className="p-4 border font-semibold">
                        ₹{item.price*item.quantity}
                      </td>
 
                      <td className="p-4 border">
                        <div className="flex items-center justify-center gap-3">
                          {/* <button
                            onClick={() => DEC(item.id)}
                            className="w-8 h-8 flex items-center justify-center
                              border border-red-500 text-red-500
                              rounded-md hover:bg-red-500 hover:text-white transition"
                          >
                            −
                          </button> */}
 
                          <span className="font-semibold">
                            {item.quantity}
                          </span>
{/*
                          <button
                            onClick={() => INC(item.id)}
                            className="w-8 h-8 flex items-center justify-center
                              border border-green-500 text-green-500
                              rounded-md hover:bg-green-500 hover:text-white transition"
                          >
                            +
                          </button> */}
                        </div>
                      </td>
 
                      {/* DELETE */}
                      <td className="p-4 border">
                        <button
                          onClick={() =>
                            dispatch(removeFromCart(item.id))
                          }
                          className="text-red-500 hover:text-red-700 text-lg"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                   
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: card list instead of a wide table */}
            <ul className="space-y-4 md:hidden">
              {Array.isArray(cartItems) && cartItems.map((item) => (
                <li key={item.id} className="flex items-center gap-4 rounded-xl border border-gray-200 p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="mt-1 text-sm text-gray-500">Qty: {item.quantity}</p>
                    <p className="mt-1 font-semibold text-red-500">₹{item.price * item.quantity}</p>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label={`Remove ${item.name}`}
                    className="p-2 text-lg text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </li>
              ))}
            </ul>
 
            <div className="mt-8 md:mt-10">
              <h3 className="text-xl font-semibold">
                Subtotal:
                <span className="text-red-500 ml-2">₹{total}</span>
              </h3>
 
              <p className="text-gray-600 mt-1">
                Taxes and shipping will calculate at checkout
              </p>
 
              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button className="bg-red-500 text-white px-6 py-3 rounded-md w-full sm:w-auto hover:bg-red-600 transition" onClick={() => navigate("/food")}>
                  Continue Shopping
                </button>
 
                <button
                  onClick={() => navigate("/paymentForm")}
                  className="bg-red-500 text-white px-6 py-3 rounded-md w-full sm:w-auto hover:bg-green-600 transition"
                >
                  Proceed to checkout
                </button>
              </div>
            </div>
 
            {showPayment && (
              <PaymentForm onPaymentClose={handleClosePayment} />
             
            )}
          </>
        )}
      </div>
 
      <Footer />
    </>
  );
}
 
export default Cart;
 
 