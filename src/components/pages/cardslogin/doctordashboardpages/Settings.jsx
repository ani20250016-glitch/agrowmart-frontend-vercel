import { User, Building2, Clock, Bell, Lock, Moon } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}

      <div className="flex-1">
        <main className="p-4 md:p-8">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">
              Settings
            </h1>
            <p className="text-gray-600">Manage your account and preferences</p>
          </header>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Settings Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <section className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#7c982d]/10">
                    <User className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Personal Information
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Dr. Sarah Johnson"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-gray-700">Email</label>
                      <input
                        type="email"
                        defaultValue="sarah.johnson@vetcare.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-gray-700">Phone</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-gray-700">
                        Specialization
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]">
                        <option>General Practice</option>
                        <option>Surgery</option>
                        <option>Cardiology</option>
                        <option>Dentistry</option>
                      </select>
                    </div>
                  </div>

                  <button className="px-6 py-3 mt-2 font-medium text-white bg-[#7c982d] rounded-lg hover:bg-[#b2d138] transition">
                    Save Changes
                  </button>
                </div>
              </section>

              {/* Clinic Information */}
              <section className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#7c982d]/10">
                    <Building2 className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Clinic Information
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-gray-700">
                      Clinic Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Happy Paws Veterinary Clinic"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">Address</label>
                    <input
                      type="text"
                      defaultValue="123 Veterinary Avenue, Pet City, PC 12345"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-gray-700">
                        License Number
                      </label>
                      <input
                        type="text"
                        defaultValue="VET-123456"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-gray-700">
                        Years of Experience
                      </label>
                      <input
                        type="number"
                        defaultValue="10"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                  </div>

                  <button className="px-6 py-3 mt-2 font-medium text-white bg-[#7c982d] rounded-lg hover:bg-[#b2d138] transition">
                    Update Clinic Info
                  </button>
                </div>
              </section>

              {/* Payout / Bank Details */}
              <section className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#7c982d]/10">
                    <Building2 className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Payout / Bank Details
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-gray-700">
                      Bank Account Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter bank account number"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">
                      IFSC Code
                    </label>
                    <input
                      type="text"
                      placeholder="Enter IFSC code"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">
                      Account Holder Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter account holder name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">UPI ID</label>
                    <input
                      type="text"
                      placeholder="Enter UPI ID"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-700">
                      PayPal Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter PayPal email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <button className="px-6 py-3 mt-2 font-medium text-white bg-[#7c982d] rounded-lg hover:bg-[#b2d138] transition">
                    Save / Verify
                  </button>
                </div>
              </section>

              {/* Change Password */}
              <section className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#7c982d]/10">
                    <Lock className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Change Password
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-gray-700">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-700">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-700">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    />
                  </div>

                  <button className="px-6 py-3 mt-2 font-medium text-white bg-[#7c982d] rounded-lg hover:bg-[#b2d138] transition">
                    Update Password
                  </button>
                </div>
              </section>
            </div>

            {/* Sidebar Settings Column */}
            <div className="space-y-6">
              {/* Notifications */}
              <section className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#7c982d]/10">
                    <Bell className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Notifications
                  </h2>
                </div>
                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <label
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <span className="text-gray-700">
                        {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                        Notifications
                      </span>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            [key]: e.target.checked,
                          })
                        }
                        className="rounded border-gray-300 text-[#7c982d] focus:ring-[#7c982d]"
                      />
                    </label>
                  ))}
                </div>
              </section>

              {/* Danger Zone */}
              <section className="bg-red-50 border border-red-200 rounded-2xl p-6">
                <h2 className="mb-4 text-xl font-semibold text-red-900">
                  Danger Zone
                </h2>
                <p className="mb-4 text-red-700">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
                <button className="w-full px-4 py-2 font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition">
                  Delete Account
                </button>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
