// import React from "react";
// import CalendarEvent from "./CalendarEvent";
// import { format } from "date-fns";

// // const CalendarDay = ({ day, events, isCurrentMonth }) => {
// //   return (
// //     <div
// //       className={`h-28 p-1 border dark:border-gray-700 text-left relative overflow-hidden 
// //       ${isCurrentMonth ? "bg-white dark:bg-gray-800" : "bg-gray-100 dark:bg-gray-700 text-gray-400"}`}
// //     >
// //       {/* Date Number */}
// //       <div className="text-xs font-semibold">
// //         {format(day, "d")}
// //       </div>

// //       {/* Events */}
// //       <div className="mt-1 space-y-1 overflow-hidden">
// //         {events.map((ev) => (
// //           <button
// //             key={ev.id}
// //             className={`block w-full text-left px-1 py-0.5 rounded text-white text-xs overflow-hidden 
// //             ${ev.instructor === "Anna" ? "bg-green-600" : ""}
// //             ${ev.instructor === "Jonas" ? "bg-blue-600" : ""}
// //             ${ev.instructor === "Sara" ? "bg-purple-600" : ""}
// //             hover:opacity-90`}
// //           >
// //             {ev.time} {ev.title}
// //           </button>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default CalendarDay;

// const CalendarDay = ({ day, events, isCurrentMonth, onEventClick }) => {
//   return (
//     <div
//       className={`h-28 p-1 border dark:border-gray-700 text-left relative overflow-hidden 
//       ${isCurrentMonth ? "bg-white dark:bg-gray-800" : "bg-gray-100 dark:bg-gray-700 text-gray-400"}`}
//     >
//       <div className="text-xs font-semibold">{format(day, "d")}</div>

//       <div className="mt-1 space-y-1 overflow-hidden">
//         {events.map((ev) => (
//           <CalendarEvent key={ev.id} event={ev} onClick={onEventClick} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CalendarDay;

import React from "react";
import { format } from "date-fns";
import CalendarEvent from "./CalendarEvent";
import type { Event } from "../../types/Event";

interface CalendarDayProps {
  day: Date;
  events: Event[];
  isCurrentMonth: boolean;
  onEventClick: (event: Event) => void;
  onDateClick: () => void; // added prop
}

const CalendarDay: React.FC<CalendarDayProps> = ({
  day,
  events,
  isCurrentMonth,
  onEventClick,
  onDateClick, // added prop
}) => {
  return (
    <div 
      // onClick={() => {
      //   if (events.length > 0) onEventClick(events[0]);
      // }}
      className={`h-28 p-1 border dark:border-gray-700 text-left relative overflow-hidden 
      ${isCurrentMonth ? "bg-white dark:bg-gray-800" : "bg-gray-100 dark:bg-gray-700 text-gray-400"}`}
      onClick={onDateClick}
    >
      <div className="text-xs font-semibold">{format(day, "d")}</div>

      <div className="mt-1 space-y-1 overflow-hidden">
        {events.map((ev) => (
          <CalendarEvent 
            key={ev.id} 
            event={ev} 
            // onClick={onEventClick} 
            onClick={(e) => {
              e.stopPropagation(); // Prevent date click
              onEventClick(ev);
            }}/>
        ))}
      </div>
    </div>
  );
};

export default CalendarDay;
