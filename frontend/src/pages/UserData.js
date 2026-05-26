import React, { useState } from "react";

function UserData() {
  const token = localStorage.getItem("token");

  const [name, setName] = useState(
    localStorage.getItem("name")
  );

  const updateName = async () => {
    try {
        const id = localStorage.getItem("id");
      const response = await fetch(
        "http://localhost:5000/api/users/me",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            name
          }),
        }
      );

      const data = await response.json();

      alert(data.message);

      localStorage.setItem("name", name);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2>User Profile</h2>

        <p>
          <strong>Email:</strong>{" "}
          {localStorage.getItem("email")}
        </p>

        <input
          style={input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button style={button} onClick={updateName}>
          Update Name
        </button>

        <button
          style={{
            ...button,
            background: "red",
            marginTop: "10px",
          }}
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const box = {
  width: "400px",
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
};

const button = {
  width: "106%",
  padding: "10px",
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default UserData;