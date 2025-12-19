// src/pages/NotificationPage.jsx
import React, { useState } from "react";
import { Search, Filter, Trash2, CheckCircle } from "lucide-react";

export default function NotificationPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const notifications = [
    {
      title: "New Order Received",
      message: "You have a new order from FarmFresh.",
      date: "10 Nov 2025",
      status: "Unread",
    },
    {
      title: "Stock Low Alert",
      message: "Your Organic Tomatoes are running low on stock.",
      date: "9 Nov 2025",
      status: "Read",
    },
    {
      title: "Payment Successful",
      message: "Payment for Order #4521 has been completed.",
      date: "8 Nov 2025",
      status: "Read",
    },
    {
      title: "New Review Added",
      message: "You received a 5-star review for Sweet Carrots.",
      date: "6 Nov 2025",
      status: "Unread",
    },
  ];

  const filteredData = notifications.filter(
    (n) =>
      (statusFilter === "All" || n.status === statusFilter) &&
      (n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.message.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#f3f6f8] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Notifications
            </h1>
            <p className="text-gray-500 text-sm sm:text-base">
              Manage and view all your recent updates.
            </p>
          </div>
          <button className="mt-3 sm:mt-0 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-all">
            Mark All as Read
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-6">
          <div className="relative flex-grow w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search notifications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
          >
            <option value="All">All Status</option>
            <option value="Unread">Unread</option>
            <option value="Read">Read</option>
          </select>
        </div>

        {/* Desktop Table View */}
        <div className="hidden sm:block bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-3">Notification</th>
                <th className="px-6 py-3">Message</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((n, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {n.title}
                  </td>
                  <td className="px-6 py-4">{n.message}</td>
                  <td className="px-6 py-4">{n.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        n.status === "Unread"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {n.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center flex justify-center gap-2">
                    <button className="text-green-600 hover:text-green-800">
                      <CheckCircle size={18} />
                    </button>
                    <button className="text-gray-500 hover:text-gray-800">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="block sm:hidden space-y-4">
          {filteredData.map((n, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">{n.title}</h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    n.status === "Unread"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {n.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{n.message}</p>
              <p className="text-gray-400 text-xs">{n.date}</p>
              <div className="flex justify-end gap-2 mt-2">
                <button className="text-green-600 hover:text-green-800">
                  <CheckCircle size={18} />
                </button>
                <button className="text-gray-500 hover:text-gray-800">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
