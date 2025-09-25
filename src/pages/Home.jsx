import React, { useState } from "react";
import SpaceCard from "../components/SpaceCard";
import { spaces } from "../utils/spacesData";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSpaces = spaces.filter(
    (space) =>
      space.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      space.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to StudySpot PH</h1>
        <p>
          Join thousands of users who trust StudySpot PH for their study and work needs. Start exploring today and find your ideal study spot!
        </p>
      </section>
      <section className="search-section">
        <h2>Find Your Study Space</h2>
        <input
          type="text"
          placeholder="Search by name or location"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </section>
      <div className="spaces-list">
        {filteredSpaces.map((space) => (
          <SpaceCard key={space.id} space={space} />
        ))}
      </div>
    </div>
  );
};

export default Home;
