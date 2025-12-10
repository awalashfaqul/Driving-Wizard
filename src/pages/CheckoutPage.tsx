import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

const CheckoutPage: React.FC = () => {
  const { cart, clearCart } = useBooking();
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  const handleConfirm = () => {
    setConfirmed(true);
    clearCart();
  };

  const hasItems = cart.length > 0 && !confirmed;

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        <h1 className="text-2xl font-semibold text-gray-900">Checkout</h1>

        <div className="bg-white rounded-lg shadow p-4 text-sm space-y-3">
          {hasItems ? (
            <>
              <p className="text-gray-700">
                Review your selected lessons before saving and confirming:
              </p>
              <ul className="space-y-2">
                {cart.map((lesson) => (
                  <li key={lesson.id}>
                    <span className="font-semibold text-gray-800">
                      {lesson.date} – {lesson.time}
                    </span>{" "}
                    <span className="text-xs text-gray-600">
                      ({lesson.duration} with {lesson.instructor})
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center pt-3">
                <button
                  type="button"
                  onClick={() => navigate("/cart")}
                  className="px-4 py-2 rounded bg-gray-200 text-gray-800 text-sm hover:bg-gray-300"
                >
                  Back to cart
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="px-5 py-2 rounded bg-green-600 text-white text-sm hover:bg-green-700"
                >
                  Save & Confirm
                </button>
              </div>
            </>
          ) : confirmed ? (
            <div className="space-y-3">
              <div className="p-3 rounded bg-green-100 text-green-700 border border-green-300">
                Your lessons are saved and confirmed! You will receive a summary by email.
              </div>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="px-4 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Back to home
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-gray-600">No items in checkout.</p>
              <button
                type="button"
                onClick={() => navigate("/classes")}
                className="px-4 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Go to classes
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
