import {
  Bell,
  Calendar,
  User,
  FileText,
  CheckCheck,
  Trash2,
  Settings as SettingsIcon,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function Notifications() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("all");

  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "appointment",
      title: "New Appointment Scheduled",
      message:
        "Max (Golden Retriever) has a new appointment scheduled for tomorrow at 2:00 PM",
      time: "5 minutes ago",
      read: false,
      icon: Calendar,
      color: "bg-blue-500",
    },
    {
      id: "2",
      type: "patient",
      title: "New Patient Added",
      message:
        "Bella (Persian Cat) has been added to your patient list by reception",
      time: "1 hour ago",
      read: false,
      icon: User,
      color: "bg-green-500",
    },
    {
      id: "3",
      type: "appointment",
      title: "Appointment Reminder",
      message: "You have 3 appointments scheduled for today",
      time: "2 hours ago",
      read: false,
      icon: Calendar,
      color: "bg-orange-500",
    },
    {
      id: "4",
      type: "prescription",
      title: "Prescription Refill Request",
      message:
        "Charlie (Labrador) needs a prescription refill for heartworm medication",
      time: "3 hours ago",
      read: true,
      icon: FileText,
      color: "bg-purple-500",
    },
    {
      id: "5",
      type: "system",
      title: "System Update",
      message:
        "New features have been added to the doctor portal. Check them out!",
      time: "5 hours ago",
      read: true,
      icon: AlertCircle,
      color: "bg-teal-500",
    },
    {
      id: "6",
      type: "appointment",
      title: "Appointment Cancelled",
      message: "Lucy (Beagle) appointment for Nov 28 has been cancelled",
      time: "Yesterday",
      read: true,
      icon: Calendar,
      color: "bg-red-500",
    },
    {
      id: "7",
      type: "patient",
      title: "Patient Update",
      message: "Rocky (German Shepherd) medical records updated",
      time: "Yesterday",
      read: true,
      icon: User,
      color: "bg-green-500",
    },
    {
      id: "8",
      type: "prescription",
      title: "Prescription Approved",
      message:
        "Prescription for Milo (Siamese Cat) has been approved and sent to pharmacy",
      time: "2 days ago",
      read: true,
      icon: FileText,
      color: "bg-purple-500",
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter === "read") return n.read;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div className="flex-1">
        <div className="p-4 md:p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl text-gray-900 mb-2">Notifications</h1>
                <p className="text-gray-600">
                  {unreadCount > 0
                    ? `You have ${unreadCount} unread notification${
                        unreadCount > 1 ? "s" : ""
                      }`
                    : "All caught up!"}
                </p>
              </div>

              <div className="flex gap-3">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="px-4 py-2 text-[#7c982d] hover:bg-[#7c982d]/10 rounded-lg transition flex items-center gap-2"
                  >
                    <CheckCheck className="w-5 h-5" />
                    <span className="hidden md:inline">Mark all as read</span>
                  </button>
                )}

                <button
                  onClick={clearAll}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition flex items-center gap-2"
                >
                  <Trash2 className="w-5 h-5" />
                  <span className="hidden md:inline">Clear all</span>
                </button>
              </div>
            </div>

            {/* FILTER BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg transition ${
                  filter === "all"
                    ? "bg-[#7c982d] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                All ({notifications.length})
              </button>

              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg transition ${
                  filter === "unread"
                    ? "bg-[#7c982d] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Unread ({unreadCount})
              </button>

              <button
                onClick={() => setFilter("read")}
                className={`px-4 py-2 rounded-lg transition ${
                  filter === "read"
                    ? "bg-[#7c982d] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Read ({notifications.length - unreadCount})
              </button>
            </div>
          </div>

          {/* NOTIFICATIONS GRID */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* NOTIFICATION CARDS */}
            <div className="lg:col-span-2 space-y-4">
              {filteredNotifications.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                  <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl text-gray-900 mb-2">
                    No notifications
                  </h3>
                  <p className="text-gray-600">
                    {filter === "unread"
                      ? "You're all caught up!"
                      : filter === "read"
                      ? "No read notifications"
                      : "No notifications to display"}
                  </p>
                </div>
              ) : (
                filteredNotifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div
                      key={n.id}
                      className={`bg-white rounded-xl shadow-sm p-6 transition hover:shadow-md ${
                        !n.read ? "border-l-4 border-[#7c982d]" : ""
                      }`}
                    >
                      <div className="flex gap-4">
                        <div
                          className={`w-12 h-12 ${n.color} rounded-lg flex items-center justify-center`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-gray-900 flex items-center gap-2">
                            {n.title}
                            {!n.read && (
                              <span className="w-2 h-2 bg-[#7c982d] rounded-full"></span>
                            )}
                          </h3>

                          <p className="text-gray-600 mt-1">{n.message}</p>

                          <div className="flex items-center justify-between mt-4">
                            <span className="text-gray-500">{n.time}</span>

                            <div className="flex gap-2">
                              {!n.read && (
                                <button
                                  onClick={() => markAsRead(n.id)}
                                  className="px-3 py-1 text-[#7c982d] hover:bg-[#7c982d]/10 rounded-lg transition"
                                >
                                  Mark as read
                                </button>
                              )}

                              <button
                                onClick={() => deleteNotification(n.id)}
                                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="space-y-6">
              {/* OVERVIEW CARDS */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl text-gray-900 mb-4">Overview</h3>

                <div className="space-y-4">
                  {[
                    [
                      "appointment",
                      "Appointments",
                      Calendar,
                      "bg-blue-50",
                      "text-blue-600",
                    ],
                    [
                      "patient",
                      "Patients",
                      User,
                      "bg-green-50",
                      "text-green-600",
                    ],
                    [
                      "prescription",
                      "Prescriptions",
                      FileText,
                      "bg-purple-50",
                      "text-purple-600",
                    ],
                    [
                      "system",
                      "System",
                      AlertCircle,
                      "bg-teal-50",
                      "text-teal-600",
                    ],
                  ].map(([key, label, Icon, bg, text]) => (
                    <div
                      className={`flex items-center justify-between p-3 ${bg} rounded-lg`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${text}`} />
                        <span className="text-gray-700">{label}</span>
                      </div>
                      <span className={text}>
                        {notifications.filter((n) => n.type === key).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PREFERENCES */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                    <SettingsIcon className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h3 className="text-xl text-gray-900">Preferences</h3>
                </div>

                <div className="space-y-4">
                  {[
                    "Appointment Alerts",
                    "Patient Updates",
                    "Prescription Requests",
                    "System Notifications",
                  ].map((label) => (
                    <label className="flex items-center justify-between">
                      <span className="text-gray-700">{label}</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="rounded border-gray-300 text-[#7c982d] focus:ring-[#7c982d]"
                      />
                    </label>
                  ))}

                  <div className="pt-4 border-t border-gray-200">
                    <label className="block text-gray-700 mb-2">
                      Email Digest
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]">
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Never</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* HELP BOX */}
              <div className="bg-gradient-to-br from-[#7c982d] to-[#b2d138] rounded-xl shadow-sm p-6 text-white">
                <h3 className="text-xl mb-4">Need Help?</h3>
                <p className="mb-4 opacity-90">
                  Manage your notification settings to stay updated.
                </p>
                <button
                  className="w-full px-4 py-2 bg-white text-[#7c982d] rounded-lg hover:bg-gray-100 transition"
                  onClick={() => navigate("/doctor/settings")}
                >
                  Notification Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
