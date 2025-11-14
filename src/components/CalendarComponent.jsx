import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // default calendar styles
import './Calendar.css'; // override if needed

const CalendarComponent = () => {
  // Initialize state for selected date and array to store selected dates
  const [date, setDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState([]);

  // Handle date selection
  const handleDateChange = (newDate) => {
    setDate(newDate);

    // Check if the date is already selected
    const dateString = newDate.toDateString();
    const isDateSelected = selectedDates.some(item => item.date === dateString);

    if (!isDateSelected) {
      // Add to the array with selected status
      setSelectedDates([...selectedDates, { date: dateString, selected: true }]);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <div className="bg-gray-50 p-4 rounded-2xl shadow-md">
        <Calendar
          onChange={handleDateChange}
          value={date}
          className="react-calendar w-full text-center"
          tileClassName={({ date, view }) => {
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;
            return isWeekend ? 'text-red-400' : '';
          }}
        />
      </div>

      <p className="mt-4 text-center text-gray-700">
        Selected Date: <span className="font-semibold">{date.toDateString()}</span>
      </p>

      {/* Display the selected dates array */}
      <div className="mt-4 text-center text-gray-700">
        <h3 className="font-semibold">Selected Dates:</h3>
        <ul>
          {selectedDates.map((item, index) => (
            <li key={index}>
              {item.date} - {item.selected ? 'Selected' : 'Not Selected'}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CalendarComponent;
