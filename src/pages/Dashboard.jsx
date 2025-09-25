import React, { useContext, useState } from "react";
import { BookingContext } from "../contexts/BookingContext";
import { AuthContext } from "../contexts/AuthContext";
import ConfirmationModal from "../components/ConfirmationModal";
import { spaces } from "../utils/spacesData";

const Dashboard = () => {
  const { getUserBookings, cancelBooking } = useContext(BookingContext);
  const { user } = useContext(AuthContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const userBookings = getUserBookings(user.username);

  const handleCancelClick = (id) => {
    setSelectedBookingId(id);
    setModalOpen(true);
  };

  const handleConfirmCancel = () => {
    cancelBooking(selectedBookingId, user.username);
    setModalOpen(false);
    setSelectedBookingId(null);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedBookingId(null);
  };

  return (
    <div className="dashboard">
      <h1>My Bookings</h1>
      {userBookings.length === 0 ? (
        <p>You have no bookings.</p>
      ) : (
        <ul>
          {userBookings.map((booking) => {
            const space = spaces.find((s) => s.id === booking.spaceId);
            return (
              <li key={booking.id}>
                {space ? space.name : `Space ${booking.spaceId}`}, Date: {booking.date}, Time: {booking.time}
                <button onClick={() => handleCancelClick(booking.id)}>Cancel</button>
              </li>
            );
          })}
        </ul>
      )}
      <ConfirmationModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmCancel}
        message="Are you sure you want to cancel this booking?"
      />
    </div>
  );
};

export default Dashboard;
