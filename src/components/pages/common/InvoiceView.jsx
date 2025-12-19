import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function InvoiceView() {
  const navigate = useNavigate();
  const { invoiceNo } = useParams();

  // Temporary mock (You can replace this with API data later)
  const invoices = {
    "INV-00123": { date: "Dec 15, 2023", total: "$2,450.00", dueDate: "Dec 30, 2023", status: "Paid" },
    "INV-00122": { date: "Dec 12, 2023", total: "$1,800.50", dueDate: "Dec 27, 2023", status: "Pending" },
    "INV-00121": { date: "Nov 28, 2023", total: "$975.00", dueDate: "Dec 13, 2023", status: "Overdue" },
  };

  const inv = invoices[invoiceNo] || {
    date: "—",
    total: "—",
    dueDate: "—",
    status: "—",
  };

  const statusColors = {
    Paid: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-[bg-gray-50] px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-lg mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        
        {/* Back Button */}
        <button
          onClick={() => navigate("/vendor/invoice")}
          className="flex items-center gap-2 text-gray-700 mb-4 hover:text-gray-900"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Invoice Details
        </h1>

        {/* Invoice Info */}
        <div className="space-y-4 text-gray-800">
          <div className="flex justify-between">
            <span className="font-semibold">Invoice #</span>
            <span>{invoiceNo}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Date</span>
            <span>{inv.date}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Total</span>
            <span>{inv.total}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Due Date</span>
            <span>{inv.dueDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Status</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[inv.status] || "bg-gray-100 text-gray-700"}`}>
              {inv.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
