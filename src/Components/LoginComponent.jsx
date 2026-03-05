import React from "react";
import "../Styles/LoginComponent.css";
import { useNavigate } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { useState } from "react";

export default function LoginComponent() {
      const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [disable, setDisable] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    navigate('/user-home');
    // navigate('/admin-home');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (formData.username && formData.password) {
      setDisable(false);
    } else {
      setDisable(true);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            onChange={handleChange}
            name="username"
            value={formData.username}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleChange}
            value={formData.password}
          />
          <button type="submit" disabled={disable}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
