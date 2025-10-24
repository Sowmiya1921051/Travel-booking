import React, { useState } from "react";
import API from "../api";

export default function TravelForm() {
  const [form, setForm] = useState({
    departure: "",
    destination: "",
    start_date: "",
    end_date: "",
    transport_mode: "Flight",
    adults: 1,
    children: 0,
    infants: 0,
    reason: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        alert("You must be logged in to submit a travel request!");
        return;
      }

      await API.post("travel/create/", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Travel request submitted successfully!");
      setForm({
        departure: "",
        destination: "",
        start_date: "",
        end_date: "",
        transport_mode: "Flight",
        adults: 1,
        children: 0,
        infants: 0,
        reason: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit travel request!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-lg h-[600px] overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-red-400 scrollbar-track-gray-200">
        <h2 className="text-3xl font-bold text-center text-red-700 mb-6">
          Travel Request Form
        </h2>

        <form onSubmit={submit} className="space-y-5">
          {/* Departure */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Departure City / Location
            </label>
            <input
              type="text"
              placeholder="Enter departure city"
              value={form.departure}
              onChange={(e) => setForm({ ...form, departure: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Destination */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Destination City / Location
            </label>
            <input
              type="text"
              placeholder="Enter destination city"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={form.start_date}
                onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                End Date
              </label>
              <input
                type="date"
                value={form.end_date}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
          </div>

          {/* Transport Mode */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Preferred Mode of Transport
            </label>
            <select
              value={form.transport_mode}
              onChange={(e) =>
                setForm({ ...form, transport_mode: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              required
            >
              <option>Flight</option>
              <option>Train</option>
              <option>Bus</option>
              <option>Car</option>
            </select>
          </div>

          {/* Travelers */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Adults
              </label>
              <input
                type="number"
                min="1"
                value={form.adults}
                onChange={(e) => setForm({ ...form, adults: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Children
              </label>
              <input
                type="number"
                min="0"
                value={form.children}
                onChange={(e) => setForm({ ...form, children: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Infants
              </label>
              <input
                type="number"
                min="0"
                value={form.infants}
                onChange={(e) => setForm({ ...form, infants: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Reason for Travel
            </label>
            <textarea
              placeholder="Enter reason for travel"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24 resize-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg shadow-md"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
