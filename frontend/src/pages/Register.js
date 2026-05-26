import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Validation Function
  const validate = () => {
    let newErrors = {};

    // Name Validation
    // Minimum 5 characters, only letters & spaces
    const nameRegex = /^[A-Za-z ]{5,}$/;

    if (!nameRegex.test(formData.name)) {
      newErrors.name =
        "Name must be minimum 5 characters and only letters allowed";
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    // Password Validation
    // Minimum 8 characters
    const passwordRegex = /^.{8,}$/;

    if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Password must be minimum 8 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const registerUser = async () => {
    // Stop API call if validation fails
    if (!validate()) return;

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      alert(data.message);

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2>Register</h2>

        {/* Name */}
        <input
          style={input}
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        {errors.name && (
          <p style={errorText}>{errors.name}</p>
        )}

        {/* Email */}
        <input
          style={input}
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        {errors.email && (
          <p style={errorText}>{errors.email}</p>
        )}

        {/* Password */}
        <input
          style={input}
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value,
            })
          }
        />

        {errors.password && (
          <p style={errorText}>{errors.password}</p>
        )}

        <button style={button} onClick={registerUser}>
          Register
        </button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f5f5f5",
};

const box = {
  width: "350px",
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "5px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const errorText = {
  color: "red",
  fontSize: "14px",
  marginBottom: "10px",
};

const button = {
  width: "106.5%",
  padding: "10px",
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px",
};

export default Register;