import React, { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useLocalStorage("bookings", []);

  const isSpaceAvailable = (spaceId, date, time) => {
    return !bookings.some(
      (booking) =>
        booking.spaceId === spaceId &&
        booking.date === date &&
        booking.time === time
    );
  };

  const addBooking = (booking) => {
    if (!isSpaceAvailable(booking.spaceId, booking.date, booking.time)) {
      throw new Error("This space is already booked at the selected date and time.");
    }
    setBookings([...bookings, { ...booking, id: Date.now() }]);
  };

  const cancelBooking = (id, username) => {
    // Ensure both sides are compared as strings (avoids number vs string mismatch)
    setBookings(
      bookings.filter(
        (booking) =>
          !(
            String(booking.id) === String(id) &&
            booking.username === username
          )
      )
    );
  };

  const getUserBookings = (username) => {
    return bookings.filter((booking) => booking.username === username);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        cancelBooking,
        getUserBookings,
        isSpaceAvailable,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
