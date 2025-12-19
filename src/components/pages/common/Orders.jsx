import React, { useState } from "react";
import {
  ShoppingBagIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CurrencyDollarIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  TruckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const OrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("All Orders (6)");
  const [selectedTime, setSelectedTime] = useState("All Time");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedPayment, setSelectedPayment] = useState("All Payment Types");
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const navigate = useNavigate();

  const allOrders = [
    {
      id: "ORD-2025-001",
      customer: "John Smith",
      date: "Nov 5, 2025",
      amount: "$1299.99",
      status: "Processing",
      payment: "Online",
    },
    {
      id: "ORD-2025-002",
      customer: "Sarah Johnson",
      date: "Nov 6, 2025",
      amount: "$349.98",
      status: "Shipped",
      payment: "COD",
    },
    {
      id: "ORD-2025-003",
      customer: "Michael Chen",
      date: "Nov 4, 2025",
      amount: "$899.97",
      status: "Delivered",
      payment: "Online",
    },
    {
      id: "ORD-2025-004",
      customer: "Emily Davis",
      date: "Nov 7, 2025",
      amount: "$249.99",
      status: "Received",
      payment: "COD",
    },
    {
      id: "ORD-2025-005",
      customer: "David Wilson",
      date: "Nov 3, 2025",
      amount: "$299.99",
      status: "Cancelled",
      payment: "Online",
    },
    {
      id: "ORD-2025-006",
      customer: "Jessica Martinez",
      date: "Nov 6, 2025",
      amount: "$184.97",
      status: "Processing",
      payment: "COD",
    },
  ];

  const filteredOrders = allOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTab =
      selectedTab === "All Orders (6)" ||
      (selectedTab === "Received (1)" && order.status === "Received") ||
      (selectedTab === "Processing (2)" && order.status === "Processing") ||
      (selectedTab === "Shipped (1)" && order.status === "Shipped") ||
      (selectedTab === "Delivered (1)" && order.status === "Delivered") ||
      (selectedTab === "Cancelled (1)" && order.status === "Cancelled");

    const matchesStatus =
      selectedStatus === "All Status" || order.status === selectedStatus;

    const matchesPayment =
      selectedPayment === "All Payment Types" ||
      order.payment === selectedPayment;

    return matchesSearch && matchesTab && matchesStatus && matchesPayment;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Section */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 justify-center md:justify-start"
          >
            {[
              {
                title: "Total Orders",
                value: "6",
                icon: <ShoppingBagIcon className="w-10 h-10 text-gray-400" />,
                change: "+12%",
                color: "text-green-600",
              },
              {
                title: "Pending / Processing",
                value: "3",
                icon: <ClockIcon className="w-10 h-10 text-yellow-500" />,
                change: "0%",
                color: "text-gray-500",
              },
              {
                title: "Delivered",
                value: "1",
                icon: <CheckCircleIcon className="w-10 h-10 text-green-500" />,
                change: "+8%",
                color: "text-green-600",
              },
              {
                title: "Cancelled",
                value: "1",
                icon: <XCircleIcon className="w-10 h-10 text-red-500" />,
                change: "0%",
                color: "text-gray-500",
              },
              {
                title: "Total Revenue",
                value: "$6,899.9",
                icon: (
                  <CurrencyDollarIcon className="w-10 h-10 text-blue-500" />
                ),
                change: "+12.3%",
                color: "text-green-600",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    <p className={`text-xs ${stat.color} mt-2`}>
                      {stat.change}
                    </p>
                  </div>
                  {stat.icon}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mt-8 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by Order ID or Customer Name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7c982d]"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#7c982d]"
              >
                <option>All Time</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#7c982d]"
              >
                <option>All Status</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Received</option>
                <option>Cancelled</option>
              </select>

              <select
                value={selectedPayment}
                onChange={(e) => setSelectedPayment(e.target.value)}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#7c982d]"
              >
                <option>All Payment Types</option>
                <option>Online</option>
                <option>COD</option>
              </select>

              <button
                onClick={() => setShowMoreFilters(true)}
                className="px-4 py-3 border rounded-lg flex items-center gap-2 hover:bg-gray-50 transition"
              >
                <FunnelIcon className="w-5 h-5" /> More Filters
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {[
            "All Orders (6)",
            "Received (1)",
            "Processing (2)",
            "Shipped (1)",
            "Delivered (1)",
            "Cancelled (1)",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                selectedTab === tab
                  ? "bg-[#7c982d] text-white border-[#7c982d]"
                  : "bg-white text-gray-700 border-[#7c982d] hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto bg-gray-50 rounded-xl shadow-sm">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                {[
                  "Order ID",
                  "Customer",
                  "Date",
                  "Amount",
                  "Status",
                  "Actions",
                ].map((head) => (
                  <th
                    key={head}
                    className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-6 font-medium text-blue-600">
                    {order.id}
                  </td>
                  <td className="px-6 py-6">{order.customer}</td>
                  <td className="px-6 py-6 text-gray-600">{order.date}</td>
                  <td className="px-6 py-6 font-bold">{order.amount}</td>
                  <td className="px-6 py-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-800"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-800"
                          : order.status === "Delivered" ||
                            order.status === "Received"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <button
                      onClick={() =>
                        navigate(`/vendor/order-details/${order.id}`)
                      }
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                    >
                      <EyeIcon className="w-4 h-4" /> View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {filteredOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white border rounded-xl shadow-sm p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-blue-600">{order.id}</p>
                  <p className="font-bold text-gray-900 mt-1">
                    {order.customer}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{order.date}</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === "Processing"
                      ? "bg-yellow-100 text-yellow-800"
                      : order.status === "Shipped"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "Delivered" ||
                        order.status === "Received"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-lg font-bold mt-4">{order.amount}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => navigate(`/vendor/order-details/${order.id}`)}
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                >
                  <EyeIcon className="w-4 h-4" /> View
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* More Filters Modal */}
      {showMoreFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">More Filters</h3>
              <button onClick={() => setShowMoreFilters(false)}>
                <XMarkIcon className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Date Range
                </label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <input type="date" className="px-3 py-2 border rounded-lg" />
                  <input type="date" className="px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Payment Method
                </label>
                <select className="w-full mt-2 px-3 py-2 border rounded-lg">
                  <option>All</option>
                  <option>Online</option>
                  <option>COD</option>
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setShowMoreFilters(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
