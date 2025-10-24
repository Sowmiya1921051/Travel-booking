import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import TravelForm from "./components/TravelForm";
import UserRequests from "./components/UserRequests";
import AdminRequests from "./components/AdminRequests";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Login" },
    { to: "/register", label: "Register" },
    { to: "/travel-form", label: "Travel Form" },
    { to: "/user-requests", label: "My Requests" },
    { to: "/admin-requests", label: "Admin" },
  ];

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-red-50 via-white to-red-100">
        {/* Navbar */}
        <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          <div className="text-xl font-bold text-red-700">Travel Management</div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-semibold ${
                      isActive
                        ? "text-red-600 border-b-2 border-red-600 pb-1"
                        : "text-gray-700 hover:text-red-600"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <ul className="md:hidden bg-white shadow-md flex flex-col gap-3 p-4">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block text-gray-700 font-semibold py-1 ${
                      isActive ? "text-red-600" : "hover:text-red-600"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {/* Main content */}
        <main className="flex-grow flex items-center justify-center px-4 py-6">
          <div className="w-full max-w-md md:max-w-2xl">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/travel-form" element={<TravelForm />} />
              <Route path="/user-requests" element={<UserRequests />} />
              <Route path="/admin-requests" element={<AdminRequests />} />
              <Route
                path="*"
                element={
                  <h1 className="text-center text-2xl font-bold text-gray-700">
                    Page Not Found
                  </h1>
                }
              />
            </Routes>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white text-center py-3 text-gray-500 text-sm shadow-inner">
          © 2025 Travel Management System
        </footer>
      </div>
    </Router>
  );
}

export default App;
