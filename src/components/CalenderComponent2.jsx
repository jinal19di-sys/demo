import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CalendarComponent2() {
  const predefinedDates = [
    "24-05-2025",
    "25-05-2025",
    "26-05-2025",
    "27-05-2025",
    "28-05-2025",
    "28-08-2025",
    "28-08-2026",
    "28-09-2025",
  ];

  // Convert date strings to Date objects
  const convertToDateObjects = (dateStrings) => {
    return dateStrings.map((dateStr) => {
      const [day, month, year] = dateStr.split("-").map(Number);
      return new Date(year, month - 1, day);
    });
  };

  const [startDate, setStartDate] = useState(new Date());
  const [sdate,setSdate]=useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(startDate);
  const isDateInCurrentMonth = (date) => {
    return (
      date.getMonth() === currentMonth.getMonth() &&
      date.getFullYear() === currentMonth.getFullYear()
    );
  };
  const [selectedDates, setSelectedDates] = useState(
    convertToDateObjects(predefinedDates)
  );

  const handleDateChange = (date) => {
    setStartDate(date);
    if (!selectedDates.some((d) => d.toDateString() === date.toDateString())) {
      setSelectedDates([...selectedDates, date]);
    }
  };

  return (
    <div>
      <DatePicker
        selected={startDate}
        onChange={handleDateChange}
        highlightDates={selectedDates}
        onMonthChange={(date) => setCurrentMonth(date)} 
        filterDate={isDateInCurrentMonth}
        placeholderText="Select a future date"
        inline
      />
    </div>
  );
}
