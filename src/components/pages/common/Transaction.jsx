import { useState } from "react";
import {
  Search,
  Bell,
  Download,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Calendar,
} from "lucide-react";

export default function Transactions() {
  const [searchId, setSearchId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const allTransactions = [
    {
      id: "AGM-84321",
      date: "Oct 26, 2023",
      type: "Sale",
      amount: 150.75,
      status: "Completed",
    },
    {
      id: "AGM-84320",
      date: "Oct 25, 2023",
      type: "Withdrawal",
      amount: -500.0,
      status: "Completed",
    },
    {
      id: "AGM-84319",
      date: "Oct 24, 2023",
      type: "Sale",
      amount: 89.99,
      status: "Pending",
    },
    {
      id: "AGM-84318",
      date: "Oct 23, 2023",
      type: "Refund",
      amount: -25.5,
      status: "Completed",
    },
    {
      id: "AGM-84317",
      date: "Oct 22, 2023",
      type: "Sale",
      amount: 320.0,
      status: "Failed",
    },
    {
      id: "AGM-84316",
      date: "Oct 21, 2023",
      type: "Sale",
      amount: 45.0,
      status: "Completed",
    },
    ...Array.from({ length: 51 }, (_, i) => ({
      id: `AGM-${String(84315 - i).padStart(5, "0")}`,
      date: `Oct ${20 - (i % 30)}, 2023`,
      type: ["Sale", "Withdrawal", "Refund"][i % 3],
      amount: parseFloat((Math.random() * 500 - 100).toFixed(2)),
      status: ["Completed", "Pending", "Failed"][i % 3],
    })),
  ];

  const filteredTransactions = allTransactions.filter((t) => {
    const matchesId = t.id.toLowerCase().includes(searchId.toLowerCase());
    const matchesType = typeFilter === "All Types" || t.type === typeFilter;
    const matchesStatus =
      statusFilter === "All Statuses" || t.status === statusFilter;

    let matchesDate = true;
    if (startDate && endDate) {
      const tDate = new Date(t.date.replace(/(\w+) (\d+), (\d+)/, "$1 $2 $3"));
      const start = new Date(startDate);
      const end = new Date(endDate);
      matchesDate = tDate >= start && tDate <= end;
    }

    return matchesId && matchesType && matchesStatus && matchesDate;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedData = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusColor = (status) => {
    if (status === "Completed") return "bg-green-100 text-green-800";
    if (status === "Pending") return "bg-yellow-100 text-yellow-800";
    if (status === "Failed") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  const formatAmount = (amount) => {
    const num = parseFloat(amount);
    return num >= 0 ? `₹${num.toFixed(2)}` : `-₹${Math.abs(num).toFixed(2)}`;
  };

  const handleExport = () => {
    alert("Exporting to CSV...");
  };

  const resetPage = () => setCurrentPage(1);

  return (
    <div className="min-h-screen bg-[bg-gray-50]">
      <header className="bg-[bg-gray-50] border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Transactions
            </h1>
          </div>
        </div>
      </header>

      <div className="px-6 py-5">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Search className="w-5 h-5" />
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by ID..."
                  value={searchId}
                  onChange={(e) => {
                    setSearchId(e.target.value);
                    resetPage();
                  }}
                  className="pl-10 pr-4 py-2.5 w-48 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Date Range</span>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    resetPage();
                  }}
                  className="pl-10 pr-3 py-2.5 w-32 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <span className="text-gray-400">to</span>
              <div className="relative">
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => {
                    setEndDate(e.target.value);
                    resetPage();
                  }}
                  className="pl-10 pr-3 py-2.5 w-32 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Type</span>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  resetPage();
                }}
                className="px-4 py-2.5 w-40 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Types</option>
                <option>Sale</option>
                <option>Withdrawal</option>
                <option>Refund</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Status</span>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  resetPage();
                }}
                className="px-4 py-2.5 w-40 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Statuses</option>
                <option>Completed</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
            </div>

            <div className="ml-auto">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 bg-[#7c982d] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#fff] border hover:border-[#7c982d] hover:text-[#7c982d] transition"
              >
                <Download className="w-5 h-5" /> Export
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                    Transaction ID
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                    Type
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                    Amount
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedData.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      #{t.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {t.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {t.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <span
                        className={
                          t.amount >= 0 ? "text-green-600" : "text-red-600"
                        }
                      >
                        {formatAmount(t.amount)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          t.status
                        )}`}
                      >
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600 gap-3">
            <p>
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(
                currentPage * itemsPerPage,
                filteredTransactions.length
              )}{" "}
              of {filteredTransactions.length} results
            </p>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 hover:bg-gray-100 rounded disabled:opacity-50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      currentPage === page
                        ? "bg-[#7c982d] text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              {totalPages > 5 && (
                <>
                  <span className="px-2">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="px-3 py-1 rounded text-sm font-medium hover:bg-gray-100"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="p-2 hover:bg-gray-100 rounded disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
