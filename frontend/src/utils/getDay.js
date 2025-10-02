export const getWeekDayByDate = (date) => {
  const d = new Date(date);

  const weekdays = [
    "Sunday",    // 0
    "Monday",    // 1
    "Tuesday",   // 2
    "Wednesday", // 3
    "Thursday",  // 4
    "Friday",    // 5
    "Saturday",  // 6
  ];

  return weekdays[d.getDay()];
};
