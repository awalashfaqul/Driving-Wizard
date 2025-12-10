// import React from "react";
// import { format } from "date-fns";

// const EventModal = ({ event, onClose }) => {
//   if (!event) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden animate-[slideIn_0.3s_ease-out]">
        
//         {/* Header */}
//         <div className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-semibold">{event.title}</h2>
//             <p className="text-sm opacity-90">
//               {format(new Date(event.date), "d MMMM")} {event.time}
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             className="text-white text-2xl font-bold hover:opacity-80"
//           >
//             ×
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-4 text-sm space-y-4 text-gray-700 dark:text-gray-200">

//           <div className="flex items-center gap-2">
//             <span className="text-blue-600 dark:text-blue-400 text-xl">📍</span>
//             <span>{event.location || "Driving school location"}</span>
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="text-blue-600 dark:text-blue-400 text-xl">👤</span>
//             <span>Instructor: {event.instructor}</span>
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="text-blue-600 dark:text-blue-400 text-xl">📝</span>
//             <span>{event.notes || "No additional notes."}</span>
//           </div>

//         </div>

//         {/* Footer */}
//         <div className="p-4 bg-gray-100 dark:bg-gray-700 flex justify-end gap-2">
//           <button
//             className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-100 hover:bg-gray-400"
//             onClick={onClose}
//           >
//             Close
//           </button>

//           <button
//             className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
//           >
//             Book This Slot
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default EventModal;

//version-2
// import React from "react";
// import type { Event } from "../../types/Event";
// import { format } from "date-fns";

// interface EventModalProps {
//   event: Event | null;
//   onClose: () => void;
// }

// const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
//   if (!event) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden">

//         {/* Header */}
//         <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
//           <div>
//             <h2 className="text-xl font-semibold">{event.title}</h2>
//             <p className="text-sm opacity-80">
//               {format(new Date(event.date), "d MMMM yyyy")} • {event.time}
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             className="text-white text-2xl font-bold"
//           >
//             ×
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-4 text-gray-700 dark:text-gray-200 text-sm space-y-3">
//           <p><strong>Instructor:</strong> {event.instructor}</p>
//           <p><strong>Location:</strong> {event.location || "Driving school"}</p>
//           <p><strong>Notes:</strong> {event.notes || "No notes."}</p>
//         </div>

//         {/* Footer */}
//         <div className="p-4 bg-gray-100 dark:bg-gray-700 flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-600"
//           >
//             Close
//           </button>

//           <button
//             className="px-4 py-2 rounded bg-green-600 text-white"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventModal;

// updated version

import React from "react";
import type { Event } from "../../types/Event";
import { useBooking } from "../../context/BookingContext";
import { mapEventToLesson } from "../../utils/mapEventToLesson";
import { format } from "date-fns";

interface EventModalProps {
  event: Event | null;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  const { addToCart } = useBooking();

  if (!event) return null;

  const handleAddToCart = () => {
    const lesson = mapEventToLesson(event);
    addToCart(lesson);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden">

        {/* HEADER */}
        <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="text-sm opacity-80">
              {format(new Date(event.date), "d MMMM yyyy")} • {event.time}
            </p>
          </div>
          <button onClick={onClose} className="text-white text-2xl font-bold">×</button>
        </div>

        {/* BODY */}
        <div className="p-4 text-gray-700 dark:text-gray-200 text-sm space-y-3">
          <p><strong>Instructor:</strong> {event.instructor}</p>
          <p><strong>Location:</strong> {event.location || "Driving school"}</p>
        </div>

        {/* FOOTER */}
        <div className="p-4 bg-gray-100 dark:bg-gray-700 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-600">
            Close
          </button>

          <button
            onClick={handleAddToCart}
            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
