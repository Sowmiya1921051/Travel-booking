import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("login/", data);

      // Save token with key "access_token" (match what TravelForm uses)
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);

      alert("Login successful!");
      navigate("/travel-form"); // redirect to travel form
    } catch (error) {
      console.error(error);
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl w-full p-8 max-w-md mx-auto mt-10">
      <h2 className="text-3xl font-bold text-center text-red-700 mb-6">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={(e) => setData({ ...data, username: e.target.value })}
            className="w-full border border-gray-300 focus:border-red-500 focus:ring-red-500 rounded-lg px-3 py-2 outline-none transition duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setData({ ...data, password: e.target.value })}
            className="w-full border border-gray-300 focus:border-red-500 focus:ring-red-500 rounded-lg px-3 py-2 outline-none transition duration-200"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg shadow-md transition duration-300"
        >
          Login
        </button>
      </form>
    </div>
  );
}
