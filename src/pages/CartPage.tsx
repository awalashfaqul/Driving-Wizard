import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

const CartPage: React.FC = () => {
  const { cart, removeFromCart, clearCart } = useBooking();
  const navigate = useNavigate();

  const hasItems = cart.length > 0;

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Cart</h1>

        <div className="bg-white rounded-lg shadow p-4 text-sm space-y-4">
          {hasItems ? (
            <>
              <ul className="divide-y divide-gray-200">
                {cart.map((lesson) => (
                  <li
                    key={lesson.id}
                    className="flex justify-between items-center py-3"
                  >
                    <div>
                      <div className="font-semibold text-gray-800">
                        {lesson.date} – {lesson.time}
                      </div>
                      <div className="text-xs text-gray-600">
                        {lesson.duration} with {lesson.instructor}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(lesson.id)}
                      className="px-3 py-1 rounded bg-red-600 text-white text-xs hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center pt-3">
                <button
                  type="button"
                  onClick={clearCart}
                  className="px-4 py-2 rounded bg-red-600 text-white text-sm hover:bg-red-700"
                >
                  Clear cart
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/checkout")}
                  className="px-5 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
                >
                  Go to checkout
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <p className="text-gray-600">Your cart is empty.</p>
              <Link
                to="/classes"
                className="text-blue-600 text-sm hover:underline"
              >
                Browse classes
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CartPage;
