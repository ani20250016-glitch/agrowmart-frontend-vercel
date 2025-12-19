import React, { useState, useEffect } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  Settings,
  LogOut,
  Wallet,
  Stethoscope,
  X,
  Bell,
  Search,
  User,
  Menu,
} from "lucide-react";
import axios from "axios";

// ----------------- HEADER -----------------
const DoctorHeader = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  // Map search keywords to routes
  const searchRoutes = {
    dashboard: "/doctor/doctor-dashboard",
    appointments: "/doctor/appointments",
    "new appointment": "/doctor/appointments/new",
    "appointment details": "/doctor/appointments/1", // Example default id
    patients: "/doctor/patients",
    "new patient": "/doctor/patients/new",
    records: "/doctor/records",
    prescriptions: "/doctor/prescriptions",
    settings: "/doctor/settings",
    profile: "/doctor/profile",
    payments: "/doctor/payments",
    notifications: "/doctor/notifications",
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      // Find a route that includes the query
      const route =
        Object.keys(searchRoutes).find((key) => key.includes(query)) || null;

      if (route) {
        navigate(searchRoutes[route]);
      } else {
        alert("No page found for this search term");
      }

      setSearchTerm("");
    }
  };

  return (
    <header className="flex items-center justify-between bg-white p-4 border-b border-gray-200 sticky top-0 z-30">
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="p-2 mr-2 rounded-lg hover:bg-gray-100 transition lg:hidden"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Search Bar */}
      <div className="flex items-center flex-1 md:flex-none">
        <div className="relative w-full max-w-md">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="Search dashboard, patients, appointments..."
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 w-full text-sm focus:ring-2 focus:ring-teal-200"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4 ml-4">
        <button
          onClick={() => navigate("/doctor/notifications")}
          className="relative p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <Bell size={20} className="text-gray-700" />
          <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white px-1.5 rounded-full">
            3
          </span>
        </button>

        <div
          onClick={() => navigate("/doctor/profile")}
          className="flex items-center gap-2 border border-gray-200 px-3 py-3 rounded-full hover:bg-gray-100 transition cursor-pointer"
        >
          <User size={20} className="text-gray-700" />
        </div>
      </div>
    </header>
  );
};

// ----------------- SIDEBAR LAYOUT -----------------
export default function DoctorSidebarLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Detect mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    {
      path: "/doctor/doctor-dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    { path: "/doctor/appointments", icon: Calendar, label: "Appointments" },
    { path: "/doctor/patients", icon: Users, label: "Patients" },
    { path: "/doctor/prescriptions", icon: FileText, label: "Prescriptions" },
     { path: "/doctor/payments", icon: Wallet, label: "Payments" },
    { path: "/doctor/settings", icon: Settings, label: "Settings" },
  ];

  const handleLogout = async () => {
    try {
      await axios.post("/api/logout");
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="flex">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-64 bg-white h-screen fixed top-0 left-0 border-r border-gray-200 flex flex-col z-50
          transition-transform duration-300
          ${
            isMobile
              ? sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full"
              : "translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#7c982d] rounded-lg flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900 font-medium">VetCare Portal</span>
          </Link>

          {/* Close Button Mobile */}
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => isMobile && setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
                  ${
                    active
                      ? "bg-[#7c982d] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Subscription Card */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-center">
            <h3 className="text-sm font-semibold text-gray-800">
              Subscription
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              You are on{" "}
              <span className="font-medium text-teal-600">Basic Plan</span>
            </p>
            <button
              onClick={() => navigate("/doctor/subscription")}
              className="mt-3 w-full bg-[#7c982d] hover:bg-[#b2d138] text-white text-sm py-2 rounded-lg hover:bg-teal-600 transition"
            >
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center w-full gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div
        className={`flex-1 min-h-screen bg-gray-50 transition-all duration-300 ${
          isMobile ? "ml-0" : "ml-64"
        }`}
      >
        {/* Header */}
        <DoctorHeader toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
