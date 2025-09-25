import React from "react";
import { Link } from "react-router-dom";

const SpaceCard = ({ space }) => {
  return (
    <div className="space-card">
      <img src={space.image} alt={space.name} />
      <h3>{space.name}</h3>
      <p>{space.location}</p>
      <p>{space.description}</p>
      <p>₱{space.price} per hour</p>
      <Link to={`/space/${space.id}`}>View Details</Link>
    </div>
  );
};

export default SpaceCard;
