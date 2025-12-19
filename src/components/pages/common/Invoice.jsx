// src/pages/Invoice.jsx
import React, { useEffect, useState } from "react";
import {
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Invoice() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] = useState(null); // modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();
  const itemsPerPage = 5;

  const invoices = [
    {
      invoice: "INV-00123",
      date: "Dec 15, 2023",
      total: "$2,450.00",
      dueDate: "Dec 30, 2023",
      status: "Paid",
    },
    {
      invoice: "INV-00122",
      date: "Dec 12, 2023",
      total: "$1,800.50",
      dueDate: "Dec 27, 2023",
      status: "Pending",
    },
    {
      invoice: "INV-00121",
      date: "Nov 28, 2023",
      total: "$975.00",
      dueDate: "Dec 13, 2023",
      status: "Overdue",
    },
    {
      invoice: "INV-00120",
      date: "Nov 15, 2023",
      total: "$3,120.75",
      dueDate: "Nov 30, 2023",
      status: "Paid",
    },
    {
      invoice: "INV-00119",
      date: "Nov 05, 2023",
      total: "$550.00",
      dueDate: "Nov 20, 2023",
      status: "Paid",
    },
  ];

  // Filtering logic
  let filteredInvoices = invoices.filter((inv) => {
    const searchLower = search.toLowerCase();
    return (
      inv.invoice.toLowerCase().includes(searchLower) ||
      inv.total.toLowerCase().includes(searchLower) ||
      inv.dueDate.toLowerCase().includes(searchLower)
    );
  });

  if (statusFilter !== "All Status") {
    filteredInvoices = filteredInvoices.filter(
      (inv) => inv.status === statusFilter
    );
  }

  const totalPages = Math.max(
    1,
    Math.ceil(filteredInvoices.length / itemsPerPage)
  );
  const paginatedData = filteredInvoices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const statusColors = {
    Paid: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };

  // --- Modal handlers ---
  const openViewModal = (inv) => {
    setSelectedInvoice(inv);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedInvoice(null);
  };

  // Escape to close + cleanup
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (isModalOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  // Lock body scroll when modal open (so background doesn't scroll)
  useEffect(() => {
    if (isModalOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isModalOpen]);

  // Download stub: replace with your API call
  const handleDownload = (inv) => {
    alert(`Downloading invoice: ${inv.invoice}`);
    // example: api.get(`/invoices/${inv.invoice}/download`, { responseType: 'blob' })
  };

  return (
    <div className="min-h-screen bg-[bg-gray-50] px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col items-center gap-6">
      {/* Header */}
      <div className="w-full max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Invoices
        </h1>
      </div>

      {/* Filters + Generate Button */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Search */}
          <div className="relative w-full sm:flex-1">
            <input
              type="text"
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-[#7c982d80] outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-[#7c982d80] outline-none w-40"
          >
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Overdue</option>
          </select>

          {/* Generate Button */}
          <button
            onClick={() => navigate("/vendor/invoice/add")}
            className="flex items-center justify-center gap-2 bg-[#7c982d] text-white px-4 py-2.5 rounded-lg font-medium shadow-sm hover:bg-[#fff] border hover:border-[#7c982d] hover:text-[#7c982d] transition"
          >
            <Plus size={18} /> Generate Invoice
          </button>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block mt-6 w-full max-w-7xl bg-white border border-gray-200 rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 min-w-[700px]">
          <thead className="bg-gray-50 text-xs sm:text-sm font-semibold text-gray-500 uppercase">
            <tr>
              <th className="px-4 sm:px-6 py-3">Invoice #</th>
              <th className="px-4 sm:px-6 py-3">Date</th>
              <th className="px-4 sm:px-6 py-3">Total</th>
              <th className="px-4 sm:px-6 py-3">Due Date</th>
              <th className="px-4 sm:px-6 py-3">Status</th>
              <th className="px-4 sm:px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((inv, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50">
                <td className="px-4 sm:px-6 py-4 font-medium text-gray-900">
                  {inv.invoice}
                </td>
                <td className="px-4 sm:px-6 py-4">{inv.date}</td>
                <td className="px-4 sm:px-6 py-4 font-medium text-gray-900">
                  {inv.total}
                </td>
                <td className="px-4 sm:px-6 py-4">{inv.dueDate}</td>
                <td className="px-4 sm:px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      statusColors[inv.status]
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4 flex gap-2">
                  <button
                    className="text-gray-500 hover:text-gray-900"
                    onClick={() => handleDownload(inv)}
                    title="Download"
                  >
                    <Download size={16} />
                  </button>

                  <button
                    className="text-gray-500 hover:text-gray-900"
                    onClick={() => openViewModal(inv)}
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="block sm:hidden mt-6 w-full max-w-7xl space-y-4">
        {paginatedData.map((inv, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Invoice #</span>
              <span>{inv.invoice}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Date</span>
              <span>{inv.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span>{inv.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Due Date</span>
              <span>{inv.dueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">Status</span>
              <span
                className={`${
                  statusColors[inv.status]
                } px-2 py-1 rounded-full text-xs font-medium`}
              >
                {inv.status}
              </span>
            </div>

            <div className="pt-2 border-t mt-2 flex justify-end gap-2">
              <button
                className="text-gray-500 hover:text-gray-900"
                onClick={() => handleDownload(inv)}
                title="Download"
              >
                <Download size={16} />
              </button>

              <button
                className="text-gray-500 hover:text-gray-900"
                onClick={() => openViewModal(inv)}
                title="View"
              >
                <Eye size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="px-4 sm:px-6 py-4 border-t flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base text-gray-600 mt-4 w-full max-w-7xl">
        <p className="text-center sm:text-left">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, filteredInvoices.length)} of{" "}
          {filteredInvoices.length} results
        </p>
        <div className="flex items-center gap-1 mt-3 sm:mt-0 flex-wrap justify-center sm:justify-end">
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

      {/* Modal - focused view with blur background */}
      {isModalOpen && selectedInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          aria-modal="true"
          role="dialog"
        >
          {/* overlay - captures clicks and applies blur */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* modal card - stop clicks from bubbling to overlay */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-xl shadow-xl max-w-md w-full p-6 z-10 transform transition-all duration-200 ease-out
                       animate-[fadeIn_.18s_ease-out] scale-100"
          >
            <div className="flex justify-between items-start">
              <h2 className="text-lg font-semibold text-gray-900">
                Invoice Details
              </h2>
              <button
                onClick={closeModal}
                className="p-1 text-gray-600 hover:text-gray-900"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-gray-800">
              <div className="flex justify-between">
                <span className="font-semibold">Invoice #</span>
                <span>{selectedInvoice.invoice}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Date</span>
                <span>{selectedInvoice.date}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Total</span>
                <span>{selectedInvoice.total}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Due Date</span>
                <span>{selectedInvoice.dueDate}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-semibold">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    statusColors[selectedInvoice.status] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {selectedInvoice.status}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => handleDownload(selectedInvoice)}
                className="px-3 py-2 border rounded text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              >
                <Download size={14} /> Download
              </button>

              <button
                onClick={closeModal}
                className="px-4 py-2 bg-[#7c982d] text-white rounded font-semibold hover:bg-[#b2d138]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
