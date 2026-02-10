import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="container"
      style={{
        backgroundColor: "yellow",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <h2>Home Page</h2>
      <p>Welcome to the Grocery App</p>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          backgroundColor: "orange",
          border: "none",
          borderRadius: "5px",
          color: "white",
          fontWeight: "bold",
          marginTop: "10px"
        }}
      >
        Go to Dashboard
      </button>
    </div>
  );
}

export default Home;
