import React, { useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import seafood from "../../../../assets/seafood.png";
import meat from "../../../../assets/bg.jpg";

// --- Mock Data ---
const kpiData = [
  {
    title: "Total Sales",
    value: "₹612,917",
    percent: 2.06,
    isPositive: true,
    unit: "Products vs last month",
  },
  {
    title: "Total Orders",
    value: "34,760",
    percent: 12.4,
    isPositive: true,
    unit: "Orders vs last month",
  },
  {
    title: "New Orders",
    value: "215",
    percent: 12,
    isPositive: true,
    unit: "Orders vs last month",
  },
  {
    title: "Visitor",
    value: "14,987",
    percent: -2.08,
    isPositive: false,
    unit: "Users vs last month",
  },
  {
    title: "Total Sold Products",
    value: "12,987",
    percent: 12.1,
    isPositive: true,
    unit: "Products vs last month",
  },
];

const topSellingProducts = [
  {
    name: "Atlantic Salmon",
    category: "Seafood",
    sold: 120,
    price: 1800,
    image: seafood,
  },
  {
    name: "Ribeye Steak",
    category: "Meat",
    sold: 85,
    price: 2125,
    image: meat,
  },
  {
    name: "Jumbo Shrimp",
    category: "Seafood",
    sold: 95,
    price: 1425,
    image: seafood,
  },
];

const productStatsData = {
  meat: [
    { name: "Meat", value: 2087, change: 1.8, color: "#7d9736ff" },
    { name: "Poultry", value: 2228, change: 2.3, color: "#719a03ff" },
    { name: "Seafood", value: 1863, change: -1.04, color: "#9aab6eff" },
  ],
};

const customerHabitsData = [
  { name: "Jan", visitors: 300, products: 350 },
  { name: "Feb", visitors: 450, products: 480 },
  { name: "Mar", visitors: 350, products: 380 },
  { name: "Apr", visitors: 600, products: 650 },
  { name: "May", visitors: 550, products: 580 },
  { name: "Jun", visitors: 400, products: 430 },
  { name: "Jul", visitors: 500, products: 530 },
];

const customerGrowthData = [
  { country: "India", value: "2,87", change: 2417 },
  { country: "United States", value: "2,281", change: 832 },
  { country: "Australia", value: "1,540", change: 512 },
  { country: "United Kingdom", value: "1,120", change: 345 },
];

const recentOrders = [
  {
    id: "#1024",
    customer: "Jane Smith",
    date: "Oct 26, 2023",
    status: "Shipped",
  },
  {
    id: "#1023",
    customer: "Michael Johnson",
    date: "Oct 26, 2023",
    status: "Processing",
  },
  {
    id: "#1022",
    customer: "Emily Davis",
    date: "Oct 25, 2023",
    status: "Shipped",
  },
];

const getStatusStyles = (status) => {
  switch (status) {
    case "Shipped":
      return "bg-green-100 text-green-700";
    case "Processing":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const products = payload.find((p) => p.dataKey === "products");
    return (
      <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-sm">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        <p className="text-emerald-600">
          Products Sold: <span className="font-bold">{products.value}</span>
        </p>
      </div>
    );
  }
  return null;
};

// --- KPI Card ---
const KPICard = ({ title, value, percent, isPositive, unit }) => {
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div
          className={`flex items-center text-xs px-2 py-1 rounded-full font-semibold ${
            isPositive
              ? "bg-emerald-50 text-green-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          <TrendIcon size={14} className="mr-1" />
          {isPositive ? "+" : "-"}
          {Math.abs(percent).toFixed(2)}%
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-400">{unit}</p>
    </div>
  );
};

// --- Product Stats ---
const ProductStats = () => {
  const [selectedCategory, setSelectedCategory] = useState("meat");

  const categoryData = productStatsData[selectedCategory] || [];
  const totalValue = categoryData.reduce((sum, d) => sum + d.value, 0);
  const PRODUCT_COLORS = categoryData.map((d) => d.color);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-semibold text-gray-800">
          Product Statistic
        </h3>

        {/* <select
          className="text-xs text-gray-600 border border-gray-200 rounded-lg p-1.5"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="meat">Meat</option>
          <option value="dairy">Dairy</option>
        </select> */}
        <select className="text-xs text-gray-600 border border-gray-200 rounded-lg p-1.5 focus:ring-emerald-500 focus:border-emerald-500">
          <option>Today</option>
          <option>Week</option>
          <option>Month</option>
        </select>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-full sm:w-1/2 h-36">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                innerRadius={50}
                outerRadius={70}
                startAngle={90}
                endAngle={450}
                paddingAngle={3}
                cornerRadius={10}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={PRODUCT_COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-lg font-bold text-gray-900 leading-none">
              {totalValue.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">Products Sales</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Customer Habits ---
const CustomerHabits = () => {
  const maxProducts = Math.max(...customerHabitsData.map((d) => d.products));

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 lg:col-span-2">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-semibold text-gray-800">
          Customer Habits
        </h3>
      </div>

      <div className="w-full h-48 sm:h-60 md:h-72 lg:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={customerHabitsData}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <Tooltip content={<CustomBarTooltip />} />
            <Bar
              dataKey="products"
              fill="#7c982d"
              radius={[10, 10, 0, 0]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Customer Growth ---
const CustomerGrowth = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <h3 className="text-base font-semibold text-gray-800 mb-4">
      Customer Growth
    </h3>
    <div className="space-y-4">
      {customerGrowthData.map((d, i) => (
        <div
          key={i}
          className="flex justify-between items-center border-b pb-3 last:border-b-0 last:pb-0"
        >
          <span className="text-sm text-gray-700">{d.country}</span>
          <span className="text-sm font-bold text-gray-800">{d.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const TopSellingProducts = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h3 className="text-base font-semibold text-gray-800 mb-4">
        Top Selling Products
      </h3>

      <div className="space-y-5">
        {topSellingProducts.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            {/* Product Info */}
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {item.name}
                </p>
                <p className="text-xs text-gray-500">{item.category}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="text-right">
              <p className="text-xs text-gray-500">
                {item.sold} <span className="text-gray-400">sold</span>
              </p>
              <p className="text-sm font-semibold text-gray-900">
                ₹{item.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentOrdersCard = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 mt-5">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Recent Orders
      </h2>

      <div className="space-y-4">
        {recentOrders.map((order, index) => (
          <div key={index} className="flex justify-between items-center">
            {/* Left Section */}
            <div>
              <p className="font-semibold text-gray-800">{order.id}</p>
              <p className="text-sm text-gray-500">{order.customer}</p>
            </div>

            {/* Middle Section */}
            <p className="text-sm text-gray-500">{order.date}</p>

            {/* Status Badge */}
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusStyles(
                order.status
              )}`}
            >
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Dashboard Content ---
const DashboardContent = () => (
  <>
    <div className="mb-8 flex justify-between items-center">
      <h2 className="text-2xl font-semibold text-gray-800">Sales Report</h2>
      <p className="text-gray-500 text-sm font-medium hidden md:block">
        Friday, December 15th 2023
      </p>
    </div>

    <section className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-8">
      {kpiData.map((card, i) => (
        <KPICard key={i} {...card} />
      ))}
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <CustomerHabits />
    </section>

    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* <CustomerGrowth /> */}
      <TopSellingProducts />
      <ProductStats />
    </section>
    <section>
      <RecentOrdersCard />
    </section>
  </>
);

// --- Main App ---
const MeatDashboard = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f6ffd9] font-sans">
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <DashboardContent />
      </main>
    </div>
  );
};

export default MeatDashboard;
