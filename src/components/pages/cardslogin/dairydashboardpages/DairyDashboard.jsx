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
import dairyImg from "../../../../assets/aa2.jpeg";
import cheeseImg from "../../../../assets/aa2.jpeg";
import yogurtImg from "../../../../assets/aa2.jpeg";

// --- Dairy KPI Data ---
const kpiData = [
  {
    title: "Total Dairy Sales",
    value: "₹4,12,500",
    percent: 4.5,
    isPositive: true,
    unit: "vs last month",
  },
  {
    title: "Dairy Orders",
    value: "18,240",
    percent: 6.8,
    isPositive: true,
    unit: "vs last month",
  },
  {
    title: "New Customers for Dairy",
    value: "310",
    percent: 3.2,
    isPositive: true,
    unit: "vs last month",
  },
  {
    title: "Dairy Visits",
    value: "8,920",
    percent: -1.5,
    isPositive: false,
    unit: "vs last month",
  },
];

// --- Dairy Product Stats Data ---
const productStatsData = {
  dairy: [
    { name: "Milk", value: 2145, change: 1.8, color: "#7d9736ff" },
    { name: "Cheese", value: 1728, change: 2.3, color: "#719a03ff" },
    { name: "Yogurt", value: 1325, change: -1.04, color: "#9aab6eff" },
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

// --- Top Selling Dairy Products ---
const topSellingProducts = [
  {
    name: "Full Cream Milk",
    category: "Dairy",
    sold: 220,
    price: 60,
    image: dairyImg,
  },
  {
    name: "Mozzarella Cheese",
    category: "Cheese",
    sold: 140,
    price: 350,
    image: cheeseImg,
  },
  {
    name: "Greek Yogurt",
    category: "Yogurt",
    sold: 175,
    price: 80,
    image: yogurtImg,
  },
];

const recentOrders = [
  {
    id: "#2097",
    customer: "Rohan Patel",
    date: "Nov 27, 2025",
    status: "Shipped",
  },
  {
    id: "#2096",
    customer: "Aditi Sharma",
    date: "Nov 27, 2025",
    status: "Processing",
  },
  {
    id: "#2095",
    customer: "Vikas Singh",
    date: "Nov 26, 2025",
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

const KPICard = ({ title, value, percent, isPositive, unit }) => {
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div
          className={`flex text-xs px-2 py-1 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-green-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          <TrendIcon size={14} className="mr-1" />
          {percent > 0 ? "+" : ""}
          {percent}%
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-400">{unit}</p>
    </div>
  );
};

const ProductStats = () => {
  const categoryData = productStatsData.dairy;
  const totalValue = categoryData.reduce((s, d) => s + d.value, 0);
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-800">Product Stats</h3>
      </div>
      <div className="relative w-full sm:w-1/2 h-40 sm:h-48 md:h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              innerRadius={50}
              outerRadius={70}
            >
              {categoryData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-lg font-bold text-gray-900">{totalValue}</p>
          <p className="text-xs text-gray-500">Units Sold</p>
        </div>
      </div>
    </div>
  );
};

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

const TopSellingProducts = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <h3 className="text-base font-semibold text-gray-800 mb-4">
      Top Selling Products
    </h3>
    {topSellingProducts.map((item, i) => (
      <div key={i} className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <img
            src={item.image}
            alt={item.name}
            className="w-12 h-12 rounded-lg"
          />
          <div>
            <p className="text-sm font-semibold text-gray-800">{item.name}</p>
            <p className="text-xs text-gray-500">{item.category}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">{item.sold} sold</p>
          <p className="text-sm font-semibold text-gray-900">₹{item.price}</p>
        </div>
      </div>
    ))}
  </div>
);

const RecentOrdersCard = () => (
  <div className="bg-white shadow-md rounded-lg p-5 mt-5">
    <h2 className="text-lg font-semibold text-gray-700 mb-4">Recent Orders</h2>
    {recentOrders.map((order, i) => (
      <div key={i} className="flex justify-between items-center">
        <div>
          <p className="font-semibold text-gray-800">{order.id}</p>
          <p className="text-sm text-gray-500">{order.customer}</p>
        </div>
        <p className="text-sm text-gray-500">{order.date}</p>
        <span
          className={`text-xs px-3 py-1 rounded-full ${getStatusStyles(
            order.status
          )}`}
        >
          {order.status}
        </span>
      </div>
    ))}
  </div>
);

const DashboardContent = () => (
  <>
    <div className="mb-8">
      <h2 className="text-2xl font-semibold text-gray-800">
        Dairy Sales Report
      </h2>
    </div>

    <section className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {kpiData.map((card, i) => (
        <KPICard key={i} {...card} />
      ))}
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <CustomerHabits />
    </section>

    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <TopSellingProducts />
      <ProductStats />
    </section>
    <section className="mb-8">
      <RecentOrdersCard />
    </section>
  </>
);

const App = () => (
  <div className="flex min-h-screen bg-[#f6ffd9]">
    <main className="flex-1 p-4">
      <DashboardContent />
    </main>
  </div>
);

export default App;
