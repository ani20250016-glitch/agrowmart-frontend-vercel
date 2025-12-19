

import React, { useMemo, useState, useRef } from "react";
import {
  ChevronDown,
  User,
  Bell,
  Banknote,
  Trash2,
  CheckCircle,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

const Settings = () => {
  // --- Profile state & image input ref (kept from your original) ---
  const [profile, setProfile] = useState({
    name: "Jane Farmer",
    email: "jane.farmer@agrowmart.com",
    phone: "+1 (555) 123-4567",
    image: "",
  });
  const fileInputRef = useRef(null);
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, image: imageURL }));
    }
  };

  // --- Accordion + search (kept) ---
  const [searchQuery, setSearchQuery] = useState("");
  const [openAccordion, setOpenAccordion] = useState(1);
  const toggleAccordion = (id) =>
    setOpenAccordion(openAccordion === id ? null : id);

  // --- Notifications state & helpers (new) ---
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Order Received",
      message: "You have a new order from FarmFresh.",
      date: "10 Nov 2025",
      status: "Unread",
    },
    {
      id: 2,
      title: "Stock Low Alert",
      message: "Your Organic Tomatoes are running low on stock.",
      date: "9 Nov 2025",
      status: "Read",
    },
  ]);

  const [notifForm, setNotifForm] = useState({
    title: "",
    message: "",
    date: "",
    status: "Unread",
  });

  const addNotification = (e) => {
    e?.preventDefault?.();
    if (!notifForm.title.trim() || !notifForm.message.trim()) {
      alert("Please enter title and message");
      return;
    }
    const newNotif = {
      id: Date.now(),
      title: notifForm.title,
      message: notifForm.message,
      date:
        notifForm.date ||
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      status: notifForm.status,
    };
    setNotifications((p) => [newNotif, ...p]);
    setNotifForm({ title: "", message: "", date: "", status: "Unread" });
  };

  const markAsRead = (id) => {
    setNotifications((p) =>
      p.map((n) => (n.id === id ? { ...n, status: "Read" } : n))
    );
  };

  const deleteNotification = (id) => {
    if (window.confirm("Delete this notification?")) {
      setNotifications((p) => p.filter((n) => n.id !== id));
    }
  };

  const quickPrefillOrder = () => {
    setNotifForm({
      title: "New Order Received",
      message: "You have a new order from FarmFresh.",
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Unread",
    });
    // automatically open the Notifications accordion
    setOpenAccordion(2);
  };

  // --- settingsSections includes Notifications content that uses notifications state & handlers ---
  const settingsSections = [
    {
      id: 1,
      title: "Profile Information",
      description: "Update your personal details here.",
      keywords: ["profile", "user", "personal", "information", "name", "email"],
      icon: <User className="text-[#fff] w-5 h-5" />,
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              Profile Picture
            </p>
            <div className="flex items-center gap-3">
              <img
                src={profile.image || "https://via.placeholder.com/40"}
                alt="profile"
                className="w-10 h-10 rounded-full border"
              />
              <button
                onClick={() => fileInputRef.current.click()}
                className="text-[#7c982d] font-medium"
              >
                Change
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
          </div>
        </div>
      ),
    },

    // --- Notifications section with form + list ---
    {
      id: 2,
      title: "Notifications",
      description:
        "Create and manage notification messages (e.g. new order received).",
      keywords: ["notifications", "alerts", "order", "messages", "unread"],
      icon: <Bell className="text-[#fff] w-5 h-5" />,
      content: (
        <div className="mt-2 space-y-4">
          {/* Notification list (simple responsive list within accordion) */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold mb-3">Your Notifications</h4>

            {notifications.length === 0 ? (
              <p className="text-gray-500 text-sm">No notifications yet.</p>
            ) : (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-3 border rounded-md p-3"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-gray-900">{n.title}</p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            n.status === "Unread"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {n.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mt-1">{n.message}</p>
                      <p className="text-gray-400 text-xs mt-1">{n.date}</p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {n.status === "Unread" && (
                        <button
                          onClick={() => markAsRead(n.id)}
                          className="text-green-600 hover:text-green-800"
                          title="Mark as read"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(n.id)}
                        className="text-gray-500 hover:text-gray-800"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ),
    },

    // --- Payment section unchanged ---
    {
      id: 3,
      title: "Payment Information",
      description: "Manage your billing details here.",
      keywords: ["payment", "billing", "transactions", "bank"],
      icon: <Banknote className="text-[#fff] w-5 h-5" />,
      content: (
        <div className="bg-white border border-gray-200 rounded-lg p-4 ">
          {/* Balance Section */}
          <div className="flex justify-between">
            <div>
              <p className="text-xs text-gray-600">Available Balance</p>
              <p className="text-xl font-bold mt-1">$1,250.75</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Pending Payments</p>
              <p className="text-xl font-bold mt-1">$315.20</p>
            </div>
          </div>

          {/* Withdraw Button */}
          <div className="flex justify-end mt-6">
            <button className="w-20 sm:w-40 bg-[#7c982d] hover:bg-green-700 text-white font-medium rounded-lg py-3 flex items-center justify-center gap-2 transition">
              Withdraw Now
            </button>
          </div>

          {/* Payment history link */}
          <button className="mt-4 text-sm underline text-gray-600 hover:text-gray-800">
            <Link to="/vendor/paymentinfo"> View Full Payment History</Link>
          </button>
        </div>
      ),
    },
  ];

  // --- search/filtering for accordion list (keeps original search behavior) ---
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return settingsSections;
    const q = searchQuery.toLowerCase();
    return settingsSections.filter(
      (section) =>
        section.title.toLowerCase().includes(q) ||
        section.description.toLowerCase().includes(q) ||
        section.keywords.some((keyword) => keyword.includes(q))
    );
  }, [searchQuery, settingsSections]);

  // --- optional logout/delete handlers kept simple ---
  const handleLogout = () => {
    alert("Logged out (demo)");
  };
  const handleDeleteAccount = () => {
    if (window.confirm("Delete your account?")) alert("Deleted (demo)");
  };

  return (
    <div className="min-h-screen bg-white px-4 sm:px-8 py-10 flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4 text-left">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Settings
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search settings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-[#d4d40080]"
          />
        </div>
      </div>

      {/* Accordions */}
      {filteredSections.length > 0 ? (
        filteredSections.map((section) => (
          <div
            key={section.id}
            className="bg-gray-50 rounded-lg shadow-sm mb-4 overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(section.id)}
              className="w-full flex justify-between items-center p-4 text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#7c982d]">
                  {section.icon}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm sm:text-base">
                    {section.title}
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    {section.description}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                  openAccordion === section.id ? "rotate-180" : ""
                }`}
              />
            </button>

            {openAccordion === section.id && (
              <div className="px-4 pb-4">{section.content}</div>
            )}
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No matching settings found.
        </p>
      )}

      {/* Bottom buttons */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={handleLogout}
          className="px-5 py-3 border border-red-500 text-red-500 rounded-lg font-semibold hover:bg-red-500 hover:text-white transition"
        >
          Logout
        </button>

        <button
          onClick={handleDeleteAccount}
          className="px-5 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;
