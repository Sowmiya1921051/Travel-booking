import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // for redirect after success

export default function Register() {
  const [data, setData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register/", data);
      alert(res.data.message); // "Registered successfully!"
      setLoading(false);
      navigate("/"); // Redirect to login page
    } catch (err) {
      setLoading(false);
      if (err.response && err.response.data) {
        setError(JSON.stringify(err.response.data)); // show backend errors
      } else {
        setError("Registration failed!");
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-red-700 mb-6">
          Create Account
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={data.username}
              onChange={handleChange}
              className="w-full border border-gray-300 focus:border-red-500 focus:ring-red-500 rounded-lg px-3 py-2 outline-none transition duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={data.email}
              onChange={handleChange}
              className="w-full border border-gray-300 focus:border-red-500 focus:ring-red-500 rounded-lg px-3 py-2 outline-none transition duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={data.password}
              onChange={handleChange}
              className="w-full border border-gray-300 focus:border-red-500 focus:ring-red-500 rounded-lg px-3 py-2 outline-none transition duration-200"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg shadow-md transition duration-300 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-5">
          Already have an account?{" "}
          <a href="/" className="text-red-600 font-medium hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
