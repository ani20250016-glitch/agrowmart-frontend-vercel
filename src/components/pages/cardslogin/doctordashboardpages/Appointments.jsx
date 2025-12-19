import { Calendar, Clock, Phone, List } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Appointments() {
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState("list");

  const [filterDate, setFilterDate] = useState("2025-11-25");
  const [filterStatus, setFilterStatus] = useState("All Status");
  const [filterType, setFilterType] = useState("All Types");

  const appointments = [
    {
      id: 1,
      time: "09:00 AM",
      date: "2025-11-25",
      pet: "Max",
      species: "Golden Retriever",
      owner: "Jennifer Martinez",
      phone: "+1 (555) 123-4567",
      type: "Checkup",
      status: "Confirmed",
      duration: "30 min",
    },
    {
      id: 2,
      time: "10:30 AM",
      date: "2025-11-25",
      pet: "Bella",
      species: "Labrador",
      owner: "Robert Chen",
      phone: "+1 (555) 234-5678",
      type: "Vaccination",
      status: "Confirmed",
      duration: "20 min",
    },
    {
      id: 3,
      time: "11:45 AM",
      date: "2025-11-25",
      pet: "Charlie",
      species: "Persian Cat",
      owner: "Emily Thompson",
      phone: "+1 (555) 345-6789",
      type: "Surgery Consult",
      status: "Pending",
      duration: "45 min",
    },
    {
      id: 4,
      time: "02:00 PM",
      date: "2025-11-25",
      pet: "Luna",
      species: "Poodle",
      owner: "Michael Davis",
      phone: "+1 (555) 456-7890",
      type: "Dental Cleaning",
      status: "Confirmed",
      duration: "60 min",
    },
    {
      id: 5,
      time: "03:30 PM",
      date: "2025-11-25",
      pet: "Rocky",
      species: "German Shepherd",
      owner: "Sarah Wilson",
      type: "Follow-up",
      status: "Confirmed",
      duration: "30 min",
    },
  ];

  const filteredAppointments = appointments.filter((apt) => {
    const matchDate = filterDate ? apt.date === filterDate : true;
    const matchStatus =
      filterStatus === "All Status" ? true : apt.status === filterStatus;
    const matchType =
      filterType === "All Types" ? true : apt.type === filterType;
    return matchDate && matchStatus && matchType;
  });

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div className="flex-1 ">
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl text-gray-900 mb-2">Appointments</h1>
              <p className="text-gray-600">
                Manage your scheduled consultations
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex bg-white rounded-lg shadow-sm">
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-4 py-2 rounded-l-lg transition ${
                    viewMode === "list"
                      ? "bg-[#7c982d] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("calendar")}
                  className={`px-4 py-2 rounded-r-lg transition ${
                    viewMode === "calendar"
                      ? "bg-[#7c982d] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Calendar className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={() => navigate("/doctor/appointments/new")}
                className="px-6 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
              >
                New Appointment
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                >
                  <option>All Status</option>
                  <option>Confirmed</option>
                  <option>Pending</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                >
                  <option>All Types</option>
                  <option>Checkup</option>
                  <option>Vaccination</option>
                  <option>Surgery</option>
                  <option>Follow-up</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appointment List */}
          {viewMode === "list" ? (
            <>
              {/* ----------------- DESKTOP TABLE VIEW ----------------- */}
              <div className="hidden md:block">
                <table className=" lg:hidden w-full">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Time
                      </th>
                      <th className="px-6 py-4 text-left text-gray-700">Pet</th>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Owner
                      </th>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Species
                      </th>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Type
                      </th>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200">
                    {filteredAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-700">
                          <div className="font-semibold text-[#7c982d]">
                            {apt.time}
                          </div>
                          <div className="text-xs text-gray-400">
                            {apt.duration}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-gray-900">{apt.pet}</td>
                        <td className="px-6 py-4 text-gray-700">{apt.owner}</td>
                        <td className="px-6 py-4 text-gray-700">
                          {apt.species}
                        </td>
                        <td className="px-6 py-4 text-gray-700">{apt.type}</td>

                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs ${
                              apt.status === "Confirmed"
                                ? "bg-green-100 text-green-700"
                                : apt.status === "Pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ----------------- MOBILE CARD VIEW ----------------- */}
              <div className=" space-y-4">
                {filteredAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
                  >
                    {/* TIME */}
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-xl text-[#7c982d] font-semibold">
                          {apt.time}
                        </div>
                        <div className="text-xs text-gray-400">
                          {apt.duration}
                        </div>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          apt.status === "Confirmed"
                            ? "bg-green-100 text-green-700"
                            : apt.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>

                    {/* INFO */}
                    <div className="mt-4 grid grid-cols-2 gap-y-2 text-gray-700">
                      <div>
                        <div className="text-xs text-gray-400">Pet</div>
                        <div className="font-medium">{apt.pet}</div>
                      </div>

                      <div>
                        <div className="text-xs text-gray-400">Owner</div>
                        <div>{apt.owner}</div>
                      </div>

                      <div>
                        <div className="text-xs text-gray-400">Species</div>
                        <div>{apt.species}</div>
                      </div>

                      <div>
                        <div className="text-xs text-gray-400">Type</div>
                        <div>{apt.type}</div>
                      </div>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex gap-2 mt-4">
                      <button className="p-3 text-[#7c982d] hover:bg-[#b2d138]/10 rounded-lg transition w-full">
                        <Phone className="w-5 h-5 mx-auto" />
                      </button>

                      <button
                        onClick={() =>
                          navigate(`/doctor/appointments/${apt.id}`)
                        }
                        className="px-4 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition w-full"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* CALENDAR VIEW unchanged */
            <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-xl mb-2">Calendar View</p>
              <p>Interactive calendar view coming soon</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
