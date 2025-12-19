// src/pages/Consumer.jsx
import React, { useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Consumer() {
  const [search, setSearch] = useState("");
  const [filterPurchase, setFilterPurchase] = useState("Last Purchase");
  const [filterSpent, setFilterSpent] = useState("Total Spent");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedConsumer, setSelectedConsumer] = useState(null);

  const consumers = [
    {
      name: "Alice Johnson",
      email: "alice.j@email.com",
      phone: "(555) 123-4567",
      lastPurchase: "2 days ago • Organic Tomatoes",
      totalSpent: "$2,450.75",
      totalOrders: 32,
      address: "123 Green St, Springfield",
      joined: "Jan 10, 2021",
    },
    {
      name: "Bob Williams",
      email: "bob.w@email.com",
      phone: "(555) 234-5678",
      lastPurchase: "1 week ago • Fresh Eggs",
      totalSpent: "$1,890.50",
      totalOrders: 21,
      address: "45 Market Rd, Springfield",
      joined: "Mar 3, 2020",
    },
    {
      name: "Charlie Brown",
      email: "charlie.b@email.com",
      phone: "(555) 345-6789",
      lastPurchase: "3 weeks ago • Artisanal Cheese",
      totalSpent: "$975.00",
      totalOrders: 15,
      address: "7 Oak Ave, Springfield",
      joined: "Jul 22, 2022",
    },
    {
      name: "Diana Miller",
      email: "diana.m@email.com",
      phone: "(555) 456-7890",
      lastPurchase: "1 month ago • Raw Honey",
      totalSpent: "$512.25",
      totalOrders: 8,
      address: "88 River Blvd, Springfield",
      joined: "Oct 5, 2021",
    },
    {
      name: "Eva Green",
      email: "eva.g@email.com",
      phone: "(555) 567-8901",
      lastPurchase: "2 months ago • Potatoes",
      totalSpent: "$350.60",
      totalOrders: 5,
      address: "2 Pine St, Springfield",
      joined: "Feb 14, 2023",
    },
  ];

  // Filtering logic
  let filteredConsumers = consumers.filter((c) => {
    const searchLower = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(searchLower) ||
      c.email.toLowerCase().includes(searchLower) ||
      c.phone.toLowerCase().includes(searchLower)
    );
  });

  if (filterSpent === "Highest") {
    filteredConsumers = filteredConsumers.sort(
      (a, b) =>
        parseFloat(b.totalSpent.replace(/[^0-9.-]+/g, "")) -
        parseFloat(a.totalSpent.replace(/[^0-9.-]+/g, ""))
    );
  } else if (filterSpent === "Lowest") {
    filteredConsumers = filteredConsumers.sort(
      (a, b) =>
        parseFloat(a.totalSpent.replace(/[^0-9.-]+/g, "")) -
        parseFloat(b.totalSpent.replace(/[^0-9.-]+/g, ""))
    );
  }

  const totalPages = Math.ceil(filteredConsumers.length / itemsPerPage);
  const paginatedData = filteredConsumers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // open modal with consumer details
  const openModal = (consumer) => {
    setSelectedConsumer(consumer);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden"; // prevent background scroll
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedConsumer(null);
    document.body.style.overflow = "";
  };

  // close on ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="min-h-screen bg-[bg-gray-50] px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col items-center gap-6">
      {/* Header */}
      <div className="w-full max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Consumer Management
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Manage and view your customer details
        </p>
      </div>

      {/* Filters + Add Button */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 w-full max-w-7xl">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[150px]">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-[#3c8f40] outline-none"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Last Purchase Filter */}
          <div className="min-w-[110px] sm:min-w-[140px] md:min-w-[160px]">
            <select
              value={filterPurchase}
              onChange={(e) => setFilterPurchase(e.target.value)}
              className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-[#3c8f40] outline-none"
            >
              <option>Last Purchase</option>
              <option>Recent</option>
              <option>Oldest</option>
            </select>
          </div>

          {/* Total Spent Filter */}
          <div className="min-w-[110px] sm:min-w-[140px] md:min-w-[160px]">
            <select
              value={filterSpent}
              onChange={(e) => setFilterSpent(e.target.value)}
              className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-[#3c8f40] outline-none"
            >
              <option>Total Spent</option>
              <option>Highest</option>
              <option>Lowest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden sm:block mt-6 w-full max-w-7xl bg-white border border-gray-200 rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm text-left text-gray-600">
          <thead className="bg-gray-50 text-xs sm:text-sm font-semibold text-gray-500 uppercase">
            <tr>
              <th className="px-4 sm:px-6 py-3">Consumer Name</th>
              <th className="px-4 sm:px-6 py-3">Contact Info</th>
              <th className="px-4 sm:px-6 py-3">Last Purchase</th>
              <th className="px-4 sm:px-6 py-3">Total Spent</th>
              <th className="px-4 sm:px-6 py-3">Total Orders</th>
              <th className="px-4 sm:px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((c, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50">
                <td className="px-4 sm:px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 text-[#3c8f40] flex items-center justify-center font-semibold">
                    {c.name.charAt(0)}
                  </div>
                  <span className="truncate max-w-[150px] sm:max-w-[250px]">
                    {c.name}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <p className="truncate max-w-[200px] sm:max-w-[250px]">
                    {c.email}
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm truncate max-w-[150px] sm:max-w-[200px]">
                    {c.phone}
                  </p>
                </td>
                <td className="px-4 sm:px-6 py-4">{c.lastPurchase}</td>
                <td className="px-4 sm:px-6 py-4 font-medium text-gray-900">
                  {c.totalSpent}
                </td>
                <td className="px-4 sm:px-6 py-4 text-center">
                  {c.totalOrders}
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <button
                    onClick={() => openModal(c)}
                    className="text-[#3c8f40] font-medium hover:underline text-sm sm:text-base"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="block sm:hidden mt-6 w-full max-w-7xl space-y-4">
        {paginatedData.map((c, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Name</span>
              <span className="truncate max-w-[150px]">{c.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Email</span>
              <span className="truncate max-w-[150px]">{c.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Phone</span>
              <span>{c.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Last Purchase</span>
              <span>{c.lastPurchase}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Total Spent</span>
              <span>{c.totalSpent}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Total Orders</span>
              <span>{c.totalOrders}</span>
            </div>
            <div className="pt-2 border-t mt-2 text-right">
              <button
                onClick={() => openModal(c)}
                className="text-[#7c982d] font-medium hover:underline text-sm"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="px-4 sm:px-6 py-4 border-t flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base text-gray-600 w-full max-w-7xl mt-4 gap-2">
        <p className="text-center sm:text-left w-full sm:w-auto">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, filteredConsumers.length)} of{" "}
          {filteredConsumers.length} results
        </p>
        <div className="flex items-center gap-1 flex-wrap justify-center sm:justify-end">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50"
          >
            <ChevronLeft size={18} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded font-medium ${
                currentPage === i + 1
                  ? "bg-[#7c982d] text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Compact Invoice-style Modal (only requested fields) */}
      {isModalOpen && selectedConsumer && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* Compact Modal Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header (compact) */}
              <div className="flex items-center justify-between px-4 py-3 border-b">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {selectedConsumer.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {selectedConsumer.email}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={closeModal}
                    className="p-1 rounded hover:bg-gray-100"
                    aria-label="Close details"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Body (only requested fields) */}
              <div className="px-4 py-3 space-y-3 text-sm">
                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Name</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.name}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.email}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.phone}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Last Purchase</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.lastPurchase}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Total Spent</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.totalSpent}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-xs text-gray-500">Total Orders</div>
                  <div className="font-medium text-gray-900">
                    {selectedConsumer.totalOrders}
                  </div>
                </div>
              </div>

              {/* Footer (compact) */}
              <div className="flex items-center justify-end gap-2 px-3 py-2 border-t">
                <button
                  onClick={closeModal}
                  className="px-3 py-1 rounded text-sm bg-gray-100 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
