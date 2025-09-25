import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const Header = () => {
  const { user, login, logout, isLoggedIn } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username.trim()) {
      login(username);
      setUsername("");
    }
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/");
    }
  };

  return (
    <header>
      <div className="header-content">
        <div className="logo">
          <Link to="/">
            StudySpot PH
          </Link>
        </div>
        <nav className="nav-links center-nav">
          <Link to="/">
            Home
          </Link>
          {isLoggedIn && (
            <Link to="/dashboard/my-bookings">
              My Bookings
            </Link>
          )}
        </nav>
        <div className="user-section">
          {isLoggedIn ? (
            <>
              <span>Welcome, {user.username}!</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <button onClick={handleLogin}>Login</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
