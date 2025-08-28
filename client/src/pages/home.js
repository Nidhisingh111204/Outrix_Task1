// client/src/pages/home.js
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/home.css";
import backgroundImage from "../assets/Background.jpg";

const Home = () => {
  const { user, login, logout } = useContext(AuthContext);
  const [username, setUsername] = useState("");

  const homeStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    textAlign: "center",
    padding: "20px",
    position: "relative", // required for top-left positioning
  };

  return (
    <div style={homeStyle}>
      {/* Top-left Login/Logout */}
      <div className="top-left-auth">
        {!user ? (
          <div>
            <input
              type="text"
              placeholder="Enter username"
              className="auth-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <button className="auth-btn" onClick={() => login(username)}>
              Login
            </button>
          </div>
        ) : (
          <button className="auth-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>

      {/* Hello message ABOVE welcome, same font */}
      {user && <h2 className="welcome-text">Hello, {user.name} 👋</h2>}

      {/* Welcome Heading */}
      <h1 className="welcome-text">Welcome to Velvet & Beauty</h1>
      <p className="tagline-text">Your ultimate fashion destination</p>

      {/* Category buttons (only visible if logged in) */}
      {user && (
        <div className="categories">
          <Link to="/clothing">
            <button className="category-btn">Clothing</button>
          </Link>
          <Link to="/cosmetics">
            <button className="category-btn">Cosmetics</button>
          </Link>
          <Link to="/footwear">
            <button className="category-btn">Footwear</button>
          </Link>
          <Link to="/perfume">
            <button className="category-btn">Perfume</button>
          </Link>
          <Link to="/handbags">
            <button className="category-btn">Handbags</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
