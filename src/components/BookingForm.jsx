import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { BookingContext } from "../contexts/BookingContext";
import ConfirmationModal from "./ConfirmationModal";

const BookingForm = ({ spaceId }) => {
  const { isLoggedIn, user } = useContext(AuthContext);
  const { addBooking, getUserBookings, cancelBooking } = useContext(BookingContext);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  // For cancel modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setMessage("You must be logged in to book a space.");
      return;
    }
    if (!date || !time) {
      setMessage("Please select date and time.");
      return;
    }
    try {
      addBooking({
        spaceId,
        username: user.username,
        date,
        time,
      });
      setMessage("Booking successful!");
      setDate("");
      setTime("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const handleConfirmCancel = () => {
    if (selectedBooking) {
      cancelBooking(selectedBooking.id, user.username);
      setMessage("Booking canceled.");
    }
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  return (
    <div>
      {/* Booking Form */}
      <form onSubmit={handleSubmit} className="booking-form">
        <h4>Book this space</h4>
        <label>
          Date:
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
        <label>
          Time:
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={!isLoggedIn}>
          Book
        </button>
        {message && <p className="message">{message}</p>}
      </form>

      {/* User's Bookings List */}
      {isLoggedIn && (
        <div className="user-bookings">
          <h4>Your Bookings</h4>
          <ul>
            {getUserBookings(user.username).map((booking) => (
              <li key={booking.id}>
                {booking.date} at {booking.time}
                <button onClick={() => handleCancelClick(booking)}>Cancel</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmCancel}
        message="Are you sure you want to cancel this booking?"
      />
    </div>
  );
};

export default BookingForm;
