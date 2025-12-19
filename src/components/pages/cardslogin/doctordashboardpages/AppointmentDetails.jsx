import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Phone,
  Mail,
  CalendarClock,
  CheckCircle,
  FileText,
} from "lucide-react";

// Sample appointments data (replace with API fetch if needed)
const sampleAppointments = [
  {
    id: 1,
    time: "09:00 AM",
    date: "Nov 25, 2025",
    pet: {
      name: "Max",
      species: "Dog",
      breed: "Golden Retriever",
      age: "5 years",
      weight: "32 kg",
      gender: "Male",
      image:
        "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    owner: {
      name: "Jennifer Martinez",
      phone: "+1 (555) 123-4567",
      email: "jennifer.martinez@email.com",
      address: "123 Main Street, Pet City, PC 12345",
    },
    type: "General Checkup",
    status: "Confirmed",
    duration: "30 minutes",
    reason: "Routine health examination and vaccination update",
    notes:
      "Patient is healthy and active. Owner mentioned slight decrease in appetite last week.",
    vitals: {
      temperature: "38.5°C",
      heartRate: "95 bpm",
      respiratoryRate: "22 breaths/min",
      bloodPressure: "120/80 mmHg",
    },
    history: [
      {
        date: "Oct 20, 2025",
        type: "Vaccination",
        doctor: "Dr. Sarah Johnson",
        notes: "Annual vaccines administered",
      },
      {
        date: "Sep 15, 2025",
        type: "Dental Cleaning",
        doctor: "Dr. Michael Chen",
        notes: "Dental cleaning completed, no issues",
      },
      {
        date: "Jul 10, 2025",
        type: "Checkup",
        doctor: "Dr. Sarah Johnson",
        notes: "Regular checkup, all healthy",
      },
    ],
  },
  // Add more appointments if needed
];

export default function AppointmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [activeTab, setActiveTab] = useState("details");

  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("09:00 AM");
  const [rescheduleLabel, setRescheduleLabel] = useState("Reschedule");

  const [updatedDate, setUpdatedDate] = useState(null);
  const [updatedTime, setUpdatedTime] = useState(null);

  // Simulate fetching appointment by id
  useEffect(() => {
    const apt = sampleAppointments.find((a) => a.id === parseInt(id));
    setAppointment(apt);
  }, [id]);

  if (!appointment) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-xl">Appointment not found</p>
      </div>
    );
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const daysArray = [];

    for (let i = 0; i < firstDay; i++) {
      daysArray.push(null);
    }

    for (let i = 1; i <= totalDays; i++) {
      daysArray.push(new Date(year, month, i));
    }

    return daysArray;
  };

  const monthName = currentMonth.toLocaleString("default", { month: "long" });
  const year = currentMonth.getFullYear();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 p-4 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8 justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/doctor/appointments")}
              className="p-2 hover:bg-white rounded-lg transition"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-3xl text-gray-900 mb-1">
                Appointment Details
              </h1>
              <p className="text-gray-600">
                {updatedDate ? updatedDate : appointment.date} at{" "}
                {updatedTime ? updatedTime : appointment.time}
              </p>
            </div>
          </div>
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg">
            {appointment.status}
          </span>
        </div>

        {/* Pet & Owner Info */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
                <img
                  src={appointment.pet.image}
                  alt={appointment.pet.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[#7c982d]/20"
                />
                <div className="flex-1">
                  <h2 className="text-2xl text-gray-900 mb-2">
                    {appointment.pet.name}
                  </h2>
                  <div className="grid md:grid-cols-3 gap-4 text-gray-600">
                    <div>
                      <div className="text-gray-500">Breed</div>
                      <div>{appointment.pet.breed}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Age</div>
                      <div>{appointment.pet.age}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Weight</div>
                      <div>{appointment.pet.weight}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Owner Info */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-gray-900 mb-4">Owner Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="text-gray-500">Phone</div>
                      <div className="text-gray-900">
                        {appointment.owner.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="text-gray-500">Email</div>
                      <div className="text-gray-900">
                        {appointment.owner.email}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex gap-6 border-b border-gray-200 mb-6">
                <button
                  className={`pb-2 text-gray-700 ${
                    activeTab === "details"
                      ? "border-b-2 border-[#7c982d] text-[#7c982d]"
                      : ""
                  }`}
                  onClick={() => setActiveTab("details")}
                >
                  Details
                </button>
                <button
                  className={`pb-2 text-gray-700 ${
                    activeTab === "history"
                      ? "border-b-2 border-[#7c982d] text-[#7c982d]"
                      : ""
                  }`}
                  onClick={() => setActiveTab("history")}
                >
                  History
                </button>
              </div>

              {activeTab === "details" && (
                <div className="space-y-4 text-gray-700">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-gray-500 text-sm">
                        Appointment Type
                      </div>
                      <div>{appointment.type}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm">Duration</div>
                      <div>{appointment.duration}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Reason</div>
                    <div>{appointment.reason}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm mb-2">Vitals</div>
                    <div className="grid md:grid-cols-4 gap-4 text-gray-700">
                      <div>
                        <div className="text-gray-500 text-xs">Temperature</div>
                        <div>{appointment.vitals.temperature}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Heart Rate</div>
                        <div>{appointment.vitals.heartRate}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">
                          Respiratory Rate
                        </div>
                        <div>{appointment.vitals.respiratoryRate}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">
                          Blood Pressure
                        </div>
                        <div>{appointment.vitals.bloodPressure}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "history" && (
                <div className="space-y-4 text-gray-700">
                  {appointment.history.map((h, idx) => (
                    <div
                      key={idx}
                      className="p-4 border border-gray-100 rounded-lg bg-gray-50"
                    >
                      <div className="text-gray-500 text-sm">{h.date}</div>
                      <div className="font-medium">{h.type}</div>
                      <div className="text-gray-600">{h.doctor}</div>
                      <div className="text-gray-700 mt-1">{h.notes}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "notes" && (
                <div className="text-gray-700">{appointment.notes}</div>
              )}
            </div>
          </div>

          {/* Sidebar actions */}
          <div className="space-y-4">
            {/* Quick Actions Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
              <h3 className="text-gray-900 font-medium">Actions</h3>

              {/* Call Owner */}
              <button className="w-full flex items-center gap-3 px-4 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-[#7c982d] transition">
                <Phone size={18} />
                Call Owner
              </button>

              {/* Send Email */}
              <button className="w-full flex items-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                <Mail size={18} />
                Send Email
              </button>

              {/* Create Prescription */}
               <button
      className="w-full flex items-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
      onClick={() => navigate("/doctor/prescriptions")}
    >
      <FileText size={18} />
      Create Prescription
    </button>

            </div>

            {/* Manage Appointment Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
              <h3 className="text-gray-900 font-medium">Manage Appointment</h3>
              <button
                onClick={() => setShowRescheduleModal(true)}
                className="w-full flex items-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <CalendarClock size={18} />
                {rescheduleLabel}
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                <CheckCircle size={18} />
                Mark as Completed
              </button>
              <button className="w-full px-4 py-2 bg-white text-[red-500 ] rounded-lg hover:bg-red-600 transition">
                Cancel Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6 animate-slideUp">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Reschedule Appointment</h2>
              <button onClick={() => setShowRescheduleModal(false)}>✕</button>
            </div>

            {/* Month Navigation */}
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() - 1
                    )
                  )
                }
                className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded"
              >
                ←
              </button>

              <h3 className="text-lg font-medium">
                {monthName} {year}
              </h3>

              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() + 1
                    )
                  )
                }
                className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded"
              >
                →
              </button>
            </div>

            {/* Calendar Table */}
            <div className="grid grid-cols-7 text-center text-gray-600 font-medium">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            <div className="grid grid-cols-7 gap-1 mt-2">
              {getDaysInMonth(currentMonth).map((day, idx) => (
                <div
                  key={idx}
                  className={`p-3 text-center rounded-lg cursor-pointer min-h-[45px] flex items-center justify-center
            ${
              day
                ? selectedDate.toDateString() === day.toDateString()
                  ? "bg-[#7c982d] text-white"
                  : "hover:bg-gray-100"
                : ""
            }`}
                  onClick={() => day && setSelectedDate(day)}
                >
                  {day ? day.getDate() : ""}
                </div>
              ))}
            </div>

            {/* Time Selection */}
            <div className="mt-6">
              <label className="block text-gray-600 mb-1">Select Time</label>

              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                <option>09:00 AM</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
                <option>02:00 PM</option>
                <option>03:00 PM</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                className="flex-1 py-3 bg-gray-200 rounded-lg"
                onClick={() => setShowRescheduleModal(false)}
              >
                Cancel
              </button>

              <button
                className="flex-1 py-3 bg-[#7c982d] text-white rounded-lg"
                onClick={() => {
                  const formattedDate = selectedDate.toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    }
                  );

                  setUpdatedDate(formattedDate);
                  setUpdatedTime(selectedTime);

                  setRescheduleLabel(`${formattedDate} at ${selectedTime}`);

                  setShowRescheduleModal(false);
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
