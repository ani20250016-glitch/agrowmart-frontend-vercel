// //Women Impowerment
// src/components/pages/dashboard/WEPDashboard.jsx
import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import female1 from "../../../../assets/farmer.png"; // placeholder - add your own assets
import female2 from "../../../../assets/bg.jpg";
import female3 from "../../../../assets/bg.jpg";
import Lottie from "lottie-react";
import empowermentAnimation from "../../../../assets/bg.jpg"; // reuse or replace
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

const kpiData = [
  {
    title: "Women Entrepreneurs",
    value: "1,248",
    percent: 4.2,
    isPositive: true,
    unit: "Active vs last month",
  },
  {
    title: "Products Listed",
    value: "6,430",
    percent: 9.1,
    isPositive: true,
    unit: "New listings vs last month",
  },
  {
    title: "Orders from WE",
    value: "8,912",
    percent: -1.3,
    isPositive: false,
    unit: "Orders vs last month",
  },
  {
    title: "Total Revenue",
    value: "₹1,234,560",
    percent: 11.8,
    isPositive: true,
    unit: "Revenue vs last month",
  },
];

// --- Sales by Month (Bar chart) ---
const salesByMonth = [
  { name: "Jan", sales: 320 },
  { name: "Feb", sales: 410 },
  { name: "Mar", sales: 380 },
  { name: "Apr", sales: 540 },
  { name: "May", sales: 600 },
  { name: "Jun", sales: 520 },
  { name: "Jul", sales: 640 },
];

// --- Product Category Distribution (Pie) ---
const categoryDistribution = [
  { name: "Handmade", percent: 30, color: "#ef4444" },
  { name: "Pickles & Preserves", percent: 22, color: "#f97316" },
  { name: "Spices", percent: 18, color: "#facc15" },
  { name: "Snacks", percent: 14, color: "#10b981" },
  { name: "Others", percent: 16, color: "#3b82f6" },
];
const CATEGORY_COLORS = categoryDistribution.map((d) => d.color);

// --- Featured Entrepreneurs (left box) ---
const featuredEntrepreneurs = [
  {
    name: "Suman Devi",
    business: "Handmade Papad",
    location: "Udaipur",
    revenue: "₹24,800",
    image: female1,
  },
  {
    name: "Rekha Patel",
    business: "Pickles & Chutneys",
    location: "Ahmedabad",
    revenue: "₹18,400",
    image: female2,
  },
  {
    name: "Neha Sharma",
    business: "Spice Blends",
    location: "Jaipur",
    revenue: "₹32,100",
    image: female3,
  },
];

// --- Recent Activity / Orders (right box) ---
const recentActivity = [
  {
    id: "#WE-501",
    name: "Order from Mumbai",
    items: 4,
    amount: "₹720",
    status: "Delivered",
    time: "3h ago",
  },
  {
    id: "#WE-499",
    name: "New Mentor Request",
    items: 0,
    amount: "-",
    status: "Pending",
    time: "8h ago",
  },
  {
    id: "#WE-498",
    name: "Product Review",
    items: 0,
    amount: "-",
    status: "Resolved",
    time: "1d ago",
  },
  {
    id: "#WE-496",
    name: "Order from Pune",
    items: 2,
    amount: "₹260",
    status: "Out for delivery",
    time: "2d ago",
  },
];

// Custom tooltip for bar chart
const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const sales = payload.find((p) => p.dataKey === "sales");
    return (
      <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-sm">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        <p className="text-emerald-600">
          Sales: <span className="font-bold">{sales ? sales.value : "-"}</span>
        </p>
      </div>
    );
  }
  return null;
};

// KPI Card (reused style)
const KPICard = ({ title, value, percent, isPositive, unit }) => {
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const badgeClass = isPositive
    ? "bg-emerald-50 text-emerald-600"
    : "bg-red-50 text-red-500";
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div
          className={`flex items-center text-xs px-2 py-1 rounded-full font-semibold ${badgeClass}`}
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

// Category pie chart
const CategoryDistribution = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <h3 className="text-base font-semibold text-gray-800 mb-4">
      Product Categories
    </h3>
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryDistribution.map((d) => ({
                name: d.name,
                value: d.percent,
              }))}
              dataKey="value"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={2}
            >
              {categoryDistribution.map((entry, idx) => (
                <Cell key={idx} fill={CATEGORY_COLORS[idx]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* <p className="text-2xl font-extrabold text-gray-900 leading-none">WEP</p> */}
          <p className="text-xs text-gray-500">Categories</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm w-full">
        {categoryDistribution.map((d, i) => (
          <div key={i} className="flex items-center">
            <span
              className="w-2 h-2 rounded-full mr-2"
              style={{ backgroundColor: d.color }}
            />
            <span className="text-gray-700">
              {d.name} ({d.percent}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Sales chart
const SalesChart = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 lg:col-span-2">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-base font-semibold text-gray-800">Sales by Month</h3>
    </div>
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={salesByMonth}>
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <Tooltip content={<CustomBarTooltip />} />
          <Bar
            dataKey="sales"
            fill="#7c982d"
            radius={[10, 10, 0, 0]}
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Featured entrepreneurs (left)
const FeaturedEntrepreneurs = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <h3 className="text-base font-semibold text-gray-800 mb-4">
      🌟 Featured Entrepreneurs
    </h3>
    <div className="space-y-4">
      {featuredEntrepreneurs.map((ent, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between border-b pb-3 last:border-b-0 last:pb-0"
        >
          <div className="flex items-center gap-3">
            <img
              src={ent.image}
              alt={ent.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-800">
                {ent.name}
              </span>
              <span className="text-xs text-gray-500">
                {ent.business} • {ent.location}
              </span>
            </div>
          </div>
          <div className="text-green-600 font-bold">{ent.revenue}</div>
        </div>
      ))}
    </div>
  </div>
);

// Recent activity (right)
const RecentActivity = ({ activities = recentActivity }) => {
  const statusClass = (s) => {
    switch (s) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700";
      case "Out for delivery":
        return "bg-yellow-50 text-yellow-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
      case "Resolved":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-800">
          Recent Activity
        </h3>
        <button className="text-sm px-3 py-1 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((a, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg border border-gray-50 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-800">{a.id}</span>
                <span className="text-xs text-gray-500">• {a.time}</span>
              </div>
              <div className="text-sm text-gray-500">
                {a.name} {a.items ? `• ${a.items} items` : ""}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-bold">{a.amount}</span>
              <span
                className={`mt-1 text-xs px-2 py-1 rounded-full font-medium ${statusClass(
                  a.status
                )}`}
              >
                {a.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Dashboard content assembly
const DashboardContent = () => (
  <>
    <div className="mb-8 flex justify-between items-center">
      <h2 className="text-2xl font-semibold text-gray-800">
        Women Empowerment
      </h2>
      <p className="text-gray-500 text-sm font-medium hidden md:block">
        Empowering local women entrepreneurs
      </p>
    </div>

    <section className="grid gap-4 md:gap-6 sm-grid-cols-2 lg:grid-cols-4 mb-8">
      {kpiData.map((card, idx) => (
        <KPICard key={idx} {...card} />
      ))}
    </section>

    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <CategoryDistribution />
      <SalesChart />
    </section>

    <section className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <FeaturedEntrepreneurs />
      <RecentActivity />
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col items-center justify-center min-h-[300px]">
        <div className="w-full">
          <Lottie
            animationData={empowermentAnimation}
            loop
            autoplay
            style={{ width: "100%", height: 350 }}
          />
        </div>
      </div>
    </section>
  </>
);

// Main component export
const WomenDashboard = () => (
  <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
      <DashboardContent />
    </main>
  </div>
);

export default WomenDashboard;
