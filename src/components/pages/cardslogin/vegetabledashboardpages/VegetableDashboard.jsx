import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import bananaImg from "../../../../assets/banana.png";
import tomatoImg from "../../../../assets/tomato.png";
import wheatImg from "../../../../assets/wholegrain.png";
// import Lottie from "lottie-react";
// import minimapAnimation from "../../../../assets/bg.jpg";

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
const customerHabitsData = [
  { name: "Jan", visitors: 300, products: 350 },
  { name: "Feb", visitors: 450, products: 480 },
  { name: "Mar", visitors: 350, products: 380 },
  { name: "Apr", visitors: 600, products: 650 },
  { name: "May", visitors: 550, products: 580 },
  { name: "Jun", visitors: 400, products: 430 },
  { name: "Jul", visitors: 500, products: 530 },
];

// --- INVENTORY DISTRIBUTION CHART DATA ---
const inventoryDistributionData = [
  { name: "Root Veg.", percent: 40, color: "#16a34a" }, // Green
  { name: "Leafy Greens", percent: 25, color: "#f97316" }, // Orange
  { name: "Fruits", percent: 20, color: "#facc15" }, // Yellow
  { name: "Others", percent: 15, color: "#3b82f6" }, // Blue
];
const INVENTORY_COLORS = inventoryDistributionData.map((d) => d.color);
const TOTAL_INVENTORY_ITEMS = 1200;

const topSellerProducts = [
  {
    name: "Organic Bananas",
    unit: "dozen",
    weight: "1 dozen",
    shopName: "Fresh Fruits Co.",
    price: "₹40",
    image: bananaImg,
  },
  {
    name: "Local Tomatoes",
    unit: "kg",
    weight: "1 kg",
    shopName: "Farm Market",
    price: "₹65",
    image: tomatoImg,
  },
  {
    name: "Atta Whole Wheat",
    unit: "kg",
    weight: "5 kg",
    shopName: "Grain Depot",
    price: "₹100",
    image: wheatImg,
  },
];

const recentOrdersMock = [
  {
    id: "#OD-1024",
    customer: "Ravi Patel",
    items: 3,
    amount: "₹560",
    status: "Delivered",
    time: "2h ago",
  },
  {
    id: "#OD-1023",
    customer: "Sneha Rao",
    items: 1,
    amount: "₹120",
    status: "Preparing",
    time: "3h ago",
  },
  {
    id: "#OD-1022",
    customer: "Amit Sharma",
    items: 5,
    amount: "₹1,240",
    status: "Out for delivery",
    time: "5h ago",
  },
  {
    id: "#OD-1021",
    customer: "Priya Singh",
    items: 2,
    amount: "₹340",
    status: "Cancelled",
    time: "1d ago",
  },
];

// Custom Tooltip for Bar Chart
const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const products = payload.find((p) => p.dataKey === "products");
    return (
      <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-sm">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        <p className="text-emerald-600">
          Products Sold:{" "}
          <span className="font-bold">{products ? products.value : "-"}</span>
        </p>
      </div>
    );
  }
  return null;
};

// --- KPI Card Component ---
const KPICard = ({ title, value, percent, isPositive, unit }) => {
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const badgeClass = isPositive
    ? "bg-emerald-50 text-emerald-600"
    : "bg-red-50 text-red-500";

  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2 flex-col sm:flex-row gap-2">
        <h3 className="text-xs sm:text-sm font-medium text-gray-500">
          {title}
        </h3>
        <div
          className={`flex items-center text-xs px-2 py-1 rounded-full font-semibold ${badgeClass}`}
        >
          <TrendIcon size={12} className="mr-1" />
          {isPositive ? "+" : "-"}
          {Math.abs(percent).toFixed(2)}%
        </div>
      </div>
      <p className="text-xl sm:text-3xl font-bold text-gray-900 mb-1">
        {value}
      </p>
      <p className="text-xs text-gray-400">{unit}</p>
    </div>
  );
};
const CustomerHabits = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-6 border border-gray-100 lg:col-span-2">
      <div className="flex justify-between items-center mb-4 gap-2 flex-col sm:flex-row">
        <h3 className="text-sm sm:text-base font-semibold text-gray-800">
          Products Sold by Month
        </h3>
      </div>

      <div className="w-full h-56 sm:h-64 lg:h-[280px] overflow-x-auto">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={customerHabitsData}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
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

// --- Inventory Distribution Chart Component (1/3 column width) ---
const InventoryDistributionChart = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-6 border border-gray-100">
      <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">
        Inventory Distribution
      </h3>
      <div className="flex flex-col items-center gap-3 sm:gap-4">
        <div className="relative w-full h-40 sm:h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={inventoryDistributionData.map((d) => ({
                  name: d.name,
                  value: d.percent,
                }))}
                dataKey="value"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={1}
              >
                {inventoryDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={INVENTORY_COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-none">
              {TOTAL_INVENTORY_ITEMS.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">Total Items</p>
          </div>
        </div>

        {/* Custom Legend to match the image */}
        <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 text-xs sm:text-sm w-full">
          {inventoryDistributionData.map((d, i) => (
            <div key={i} className="flex items-center">
              <span
                className="w-2 h-2 rounded-full mr-2"
                style={{ backgroundColor: d.color }}
              ></span>
              <span className="text-gray-700 truncate">
                {d.name} ({d.percent}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Customer Habits Component (2/3 column width) ---

// --- Top Seller Products (left box) ---
const CustomerGrowth = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-6 border border-gray-100">
      <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">
        🏆 Top Seller Products
      </h3>
      <div className="space-y-3 sm:space-y-4">
        {topSellerProducts && topSellerProducts.length > 0 ? (
          topSellerProducts.map((product, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b pb-2 sm:pb-3 last:border-b-0 last:pb-0 gap-2"
            >
              {/* IMAGE ADDED HERE */}
              <img
                src={product.image}
                alt={product.name}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover flex-shrink-0"
              />

              <div className="flex flex-col space-y-0.5 flex-1 min-w-0">
                <span className="text-xs sm:text-sm font-semibold text-gray-800 truncate">
                  {product.name}
                </span>
                <span className="text-xs text-gray-500 truncate">
                  {product.weight} ({product.unit}) from {product.shopName}
                </span>
              </div>

              <span className="text-sm sm:text-base font-bold text-green-600 flex-shrink-0">
                {product.price}
              </span>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">
            No top seller product data available.
          </p>
        )}
      </div>
    </div>
  );
};

// --- Recent Orders (right box) ---
const RecentOrders = ({ orders = recentOrdersMock }) => {
  const statusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700";
      case "Out for delivery":
        return "bg-yellow-50 text-yellow-700";
      case "Preparing":
        return "bg-amber-50 text-amber-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4 gap-2 flex-col sm:flex-row">
        <h3 className="text-sm sm:text-base font-semibold text-gray-800">
          🧾 Recent Orders
        </h3>
        <button className="text-xs sm:text-sm px-3 py-1 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50 whitespace-nowrap">
          View all
        </button>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {orders.map((o, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2 sm:p-3 rounded-lg border border-gray-50 hover:shadow-sm gap-2 flex-col sm:flex-row"
          >
            <div className="w-full sm:w-auto">
              <div className="flex items-center gap-2 flex-col sm:flex-row">
                <span className="font-medium text-gray-800 text-sm">
                  {o.id}
                </span>
                <span className="text-xs text-gray-500">• {o.time}</span>
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">
                {o.customer} • {o.items} items
              </div>
            </div>

            <div className="flex flex-col items-end w-full sm:w-auto">
              <span className="font-bold text-sm sm:text-base">{o.amount}</span>
              <span
                className={`mt-1 text-xs px-2 py-1 rounded-full font-medium ${statusClass(
                  o.status
                )}`}
              >
                {o.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Dashboard Content ---
const DashboardContent = () => (
  <>
    <div className="mb-6 sm:mb-8 flex justify-between items-start sm:items-center flex-col sm:flex-row gap-3">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
        Sales and Inventory Report
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm font-medium hidden md:block">
        Friday, December 15th 2023
      </p>
    </div>

    <section className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
      {kpiData.map((card, i) => (
        <KPICard key={i} {...card} />
      ))}
    </section>

    {/* This section now uses a 1/3 (Inventory) and 2/3 (Customer Habits) layout */}
    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <InventoryDistributionChart />
      <CustomerHabits />
    </section>

    {/* Top Seller (left) and Recent Orders (right) side-by-side */}
    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <CustomerGrowth />
      <RecentOrders />
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100 flex flex-col items-center justify-center min-h-[200px] sm:min-h-[300px]">
        <div className="w-full">
          {/* <Lottie
            animationData={minimapAnimation}
            loop={true}
            autoplay={true}
            style={{ width: "100%", height: "350px", margin: "0 auto" }}
          /> */}
        </div>
      </div>
    </section>
  </>
);

// --- Main App ---
const App = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <main className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-8">
        <DashboardContent />
      </main>
    </div>
  );
};

export default App;
