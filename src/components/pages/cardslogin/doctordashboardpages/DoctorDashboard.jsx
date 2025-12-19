// src/pages/Dashboard.jsx

import { useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import { Calendar, Users, FileText, TrendingUp } from "lucide-react";

export default function Dashboard() {

  const stats = [
    {
      label: "Today's Appointments",
      value: "12",
      icon: Calendar,
      color: "bg-blue-500",
    },
    {
      label: "Total Patients",
      value: "248",
      icon: Users,
      color: "bg-green-500",
    },
    {
      label: "Prescriptions",
      value: "34",
      icon: FileText,
      color: "bg-purple-500",
    },
    {
      label: "Consultations",
      value: "167",
      icon: TrendingUp,
      color: "bg-red-500",
    },
  ];

  const todayAppointments = [
    {
      time: "09:00 AM",
      pet: "Max",
      owner: "Jennifer Martinez",
      type: "Checkup",
      status: "Completed",
    },
    {
      time: "10:30 AM",
      pet: "Bella",
      owner: "Robert Chen",
      type: "Vaccination",
      status: "In Progress",
    },
    {
      time: "11:45 AM",
      pet: "Charlie",
      owner: "Emily Thompson",
      type: "Surgery Consult",
      status: "Upcoming",
    },
    {
      time: "02:00 PM",
      pet: "Luna",
      owner: "Michael Davis",
      type: "Dental Cleaning",
      status: "Upcoming",
    },
    {
      time: "03:30 PM",
      pet: "Rocky",
      owner: "Sarah Wilson",
      type: "Follow-up",
      status: "Upcoming",
    },
  ];

  const recentPatients = [
    {
      name: "Max",
      species: "Dog",
      owner: "Jennifer Martinez",
      lastVisit: "2 hours ago",
      image:
        "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&q=80&w=300",
    },
    {
      name: "Whiskers",
      species: "Cat",
      owner: "Robert Chen",
      lastVisit: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&q=80&w=300",
    },
    {
      name: "Bella",
      species: "Dog",
      owner: "Emily Thompson",
      lastVisit: "3 days ago",
      image:
        "https://images.unsplash.com/photo-1646753819552-70b3a1247f28?auto=format&q=80&w=300",
    },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div className="flex-1  transition-all">
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Welcome back, Dr. Sarah!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your practice today.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 ${s.color} rounded-lg flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {s.value}
                  </div>
                  <p className="text-gray-600 mt-1">{s.label}</p>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Today's Appointments */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                  Today's Appointments
                </h2>
                <Link
                  to="/doctor/appointments"
                  className="text-[#7c982d] hover:underline text-sm sm:text-base"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-4">
                {todayAppointments.map((apt, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    {/* Left side: Time + Pet Info */}
                    <div className="flex items-center gap-4">
                      <div className="text-center w-16">
                        <div className="text-[#1EBFA5] text-lg">
                          {apt.time.split(" ")[0]}
                        </div>
                        <div className="text-xs text-gray-500">
                          {apt.time.split(" ")[1]}
                        </div>
                      </div>

                      <div>
                        <div className="text-gray-900 font-medium">
                          {apt.pet}
                        </div>
                        <div className="text-gray-600 text-sm">{apt.owner}</div>
                        <div className="text-gray-500 text-sm">{apt.type}</div>
                      </div>
                    </div>

                    {/* Right side: Status */}
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          apt.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : apt.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Calendar + Recent Patients */}
            <div className="space-y-6">
              {/* Calendar Card */}

              {/* Recent Patients */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Recent Patients
                </h2>

                <div className="space-y-4">
                  {recentPatients.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />

                      <div className="flex-1">
                        <p className="text-gray-900 font-medium">{p.name}</p>
                        <p className="text-gray-500 text-sm">{p.species}</p>
                      </div>
                      <p className="text-xs text-gray-500">{p.lastVisit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
