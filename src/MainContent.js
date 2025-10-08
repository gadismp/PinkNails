import React from "react";

function MainContent({ userStatus }) {
  const features = [
    "React Components",
    "JSX Syntax",
    "State Management",
    "Props System",
  ];


  const mainStyle = {
    padding: "2rem",
    minHeight: "200px",
  };

  const statusStyle = {
    color: userStatus === "premium" ? "gold" : "pink",
    fontWeight: "bold",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "gold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <main style={mainStyle}>
      <section>
        <h2>Welcome to Our Platform</h2>
        <p>
          User Status: <span style={statusStyle}>{userStatus.toUpperCase()}</span>
        </p>

        {userStatus === "premium" ? (
          <div>
            <h3>⭐ Premium Features:</h3>
            <ul>
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        ) : userStatus === "regular" ? (
          <div>
            <p>Upgrade to premium to access all features!</p>
            <button style={buttonStyle}>Upgrade Now</button>
          </div>
        ) : null}
      </section>
    </main>
  );
}

export default MainContent;
