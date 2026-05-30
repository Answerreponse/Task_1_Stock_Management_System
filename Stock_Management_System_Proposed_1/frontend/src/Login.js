import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login({ setToken, setUsername }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await axios.post(
      "http://localhost:5000/api/login",
      formData
    );

    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);

      setToken(response.data.token);
      setUsername(response.data.username);

      navigate("/home");
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-3xl text-blue-700 text-center font-bold underline mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full border border-gray-300 rounded px-3 py-2"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded px-3 py-2"
            onChange={handleChange}
          />

          <button className="bg-blue-500 text-white w-full py-2 rounded">
            Login
          </button>

          <p className="text-center">
            No account?
            <Link to="/signup" className="text-blue-700 ml-2">
              Signup
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;