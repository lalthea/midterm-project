import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import { AuthContext } from "../contexts/AuthContext";
import { spaces } from "../utils/spacesData";

const SpaceDetail = () => {
  const { spaceId } = useParams();
  const { isLoggedIn } = useContext(AuthContext);

  const space = spaces.find((s) => s.id === parseInt(spaceId));

  if (!space) {
    return <div>Space not found</div>;
  }

  return (
    <div className="space-detail">
      <img src={space.image} alt={space.name} />
      <h2>{space.name}</h2>
      <p><strong>Location:</strong> {space.location}</p>
      <p><strong>Description:</strong> {space.description}</p>
      <p><strong>Price:</strong> ₱{space.price} per hour</p>
      <div className="additional-info">
        <h3>Additional Information</h3>
        <ul>
          {space.additionalInfo && space.additionalInfo.map((info, index) => (
            <li key={index}>{info}</li>
          ))}
        </ul>
      </div>
      {isLoggedIn ? (
        <BookingForm spaceId={space.id} />
      ) : (
        <p>Please log in to book this space.</p>
      )}
    </div>
  );
};

export default SpaceDetail;
