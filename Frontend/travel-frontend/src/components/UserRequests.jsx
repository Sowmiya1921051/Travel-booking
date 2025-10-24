import React, { useEffect, useState } from "react";
import API from "../api";

export default function UserRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access_token"); // get JWT token
    API.get("travel/user/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err));
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-200 text-green-800";
      case "Rejected":
        return "bg-red-200 text-red-800";
      case "Pending":
      default:
        return "bg-yellow-200 text-yellow-800";
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-red-700">
        My Travel Requests
      </h2>
      <div className="overflow-x-auto">
        <table className="w-[1800px] min-w-full bg-white shadow-lg rounded-lg border border-gray-200">
          <thead className="bg-red-100">
            <tr>
              {[ 
                "Departure",
                "Destination",
                "Start Date",
                "End Date",
                "Transport Mode",
                "Adults",
                "Children",
                "Infants",
                "Reason",
                "Status",
              ].map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r, idx) => (
              <tr
                key={r.id}
                className={`${
                  idx % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
                } hover:bg-red-50 transition-colors duration-200`}
              >
                <td className="px-6 py-3">{r.departure}</td>
                <td className="px-6 py-3">{r.destination}</td>
                <td className="px-6 py-3">{r.start_date}</td>
                <td className="px-6 py-3">{r.end_date}</td>
                <td className="px-6 py-3">{r.transport_mode}</td>
                <td className="px-6 py-3">{r.adults}</td>
                <td className="px-6 py-3">{r.children}</td>
                <td className="px-6 py-3">{r.infants}</td>
                <td className="px-6 py-3">{r.reason}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusClass(
                      r.status
                    )}`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center py-6 text-gray-500">
                  No travel requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
