import React, { useEffect, useState } from "react";
import API from "../api";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = () => {
    const token = localStorage.getItem("access_token"); // admin token
    API.get("travel/admin/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    const token = localStorage.getItem("access_token");
    API.patch(
      `travel/admin/${id}/`,
      { status: newStatus },
      { headers: { Authorization: `Bearer ${token}` } }
    )
      .then(() => fetchRequests())
      .catch((err) => console.error(err));
  };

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
        Admin Travel Requests
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          <thead className="bg-red-100">
            <tr>
              {[
                "User",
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
                  className="px-4 py-3 text-left text-sm font-semibold text-gray-700"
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
                } hover:bg-gray-200 transition-colors duration-200`}
              >
                <td className="px-4 py-3">{r.user.username}</td>
                <td className="px-4 py-3">{r.departure}</td>
                <td className="px-4 py-3">{r.destination}</td>
                <td className="px-4 py-3">{r.start_date}</td>
                <td className="px-4 py-3">{r.end_date}</td>
                <td className="px-4 py-3">{r.transport_mode}</td>
                <td className="px-4 py-3">{r.adults}</td>
                <td className="px-4 py-3">{r.children}</td>
                <td className="px-4 py-3">{r.infants}</td>
                <td className="px-4 py-3">{r.reason}</td>
                <td className="px-4 py-3">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      handleStatusChange(r.id, e.target.value)
                    }
                    className={`border rounded px-2 py-1 font-semibold ${getStatusClass(
                      r.status
                    )}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
