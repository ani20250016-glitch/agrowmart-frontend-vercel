import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, PawPrint } from "lucide-react";

export default function NewAppointment() {
  const [formData, setFormData] = useState({
    patientId: "",
    date: "",
    time: "",
    duration: "30",
    type: "",
    reason: "",
    notes: "",
    sendConfirmation: true,
  });

  const navigate = useNavigate();

  const existingPatients = [
    { id: "1", name: "Max", owner: "Jennifer Martinez", species: "Dog" },
    { id: "2", name: "Bella", owner: "Robert Chen", species: "Dog" },
    { id: "3", name: "Whiskers", owner: "Emily Thompson", species: "Cat" },
    { id: "4", name: "Charlie", owner: "Michael Davis", species: "Cat" },
    { id: "5", name: "Luna", owner: "Sarah Wilson", species: "Dog" },
  ];

  const appointmentTypes = [
    "General Checkup",
    "Vaccination",
    "Surgery Consultation",
    "Dental Cleaning",
    "Emergency",
    "Follow-up",
    "Grooming",
    "X-Ray/Imaging",
    "Blood Test",
    "Other",
  ];

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment created successfully!");
    navigate("/doctor/appointments");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
     
      <div className="flex-1 ">
       
        {/* Main Content */}
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate("/doctor/appointments")}
              className="p-2 hover:bg-white rounded-lg transition"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-3xl text-gray-900 mb-1">New Appointment</h1>
              <p className="text-gray-600">Schedule a new consultation</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-6"
              >
                {/* Patient Information */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[7c982d]/10 rounded-lg flex items-center justify-center">
                      <PawPrint className="w-5 h-5 text-[#7c982d]" />
                    </div>
                    <h2 className="text-xl text-gray-900">Patient Information</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Select Patient *
                      </label>
                      <select
                        value={formData.patientId}
                        onChange={(e) =>
                          setFormData({ ...formData, patientId: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                        required
                      >
                        <option value="">Choose a patient...</option>
                        {existingPatients.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} - {p.owner} ({p.species})
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate("/doctor/patients/new")}
                      className="text-[#7c982d] hover:underline flex items-center gap-2"
                    >
                      <User className="w-4 h-4" /> Add New Patient
                    </button>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-[#7c982d]" />
                    </div>
                    <h2 className="text-xl text-gray-900">Schedule</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Date *</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">Time *</label>
                      <select
                        value={formData.time}
                        onChange={(e) =>
                          setFormData({ ...formData, time: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                        required
                      >
                        <option value="">Select time...</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="mt-4">
                    <label className="block text-gray-700 mb-2">Duration</label>
                    <div className="grid grid-cols-4 gap-3">
                      {["15", "30", "45", "60"].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setFormData({ ...formData, duration: d })}
                          className={`px-4 py-3 rounded-lg border transition ${
                            formData.duration === d
                              ? "border-[#1EBFA5] bg-[#1EBFA5]/10 text-[#1EBFA5]"
                              : "border-gray-200 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {d} min
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[#7c982d]" />
                    </div>
                    <h2 className="text-xl text-gray-900">Appointment Details</h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Appointment Type *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) =>
                          setFormData({ ...formData, type: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[##7c982d]"
                        required
                      >
                        <option value="">Select type...</option>
                        {appointmentTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Reason for Visit *
                      </label>
                      <textarea
                        value={formData.reason}
                        onChange={(e) =>
                          setFormData({ ...formData, reason: e.target.value })
                        }
                        rows={3}
                        placeholder="Describe the reason for this appointment..."
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        rows={4}
                        placeholder="Any additional information or special instructions..."
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      />
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div className="border-t border-gray-200 pt-6">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.sendConfirmation}
                      onChange={(e) =>
                        setFormData({ ...formData, sendConfirmation: e.target.checked })
                      }
                      className="rounded border-gray-300 text-[#1EBFA5] focus:ring-[#7c982d]"
                    />
                    <span className="text-gray-700">
                      Send confirmation email to owner
                    </span>
                  </label>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
                  >
                    Create Appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/doctor/appointments")}
                    className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <h3 className="text-gray-900 mb-4">Appointment Summary</h3>
                <div className="space-y-4">
                  {formData.patientId && (
                    <div className="p-3 bg-[#7c982d]/10 rounded-lg">
                      <div className="text-gray-600">Patient</div>
                      <div className="text-gray-900">
                        {
                          existingPatients.find((p) => p.id === formData.patientId)
                            ?.name
                        }
                      </div>
                    </div>
                  )}

                  {formData.date && (
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="text-gray-600">Date</div>
                      <div className="text-gray-900">
                        {new Date(formData.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  )}

                  {formData.time && (
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <div className="text-gray-600">Time</div>
                      <div className="text-gray-900">{formData.time}</div>
                    </div>
                  )}

                  {formData.duration && (
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="text-gray-600">Duration</div>
                      <div className="text-gray-900">{formData.duration} minutes</div>
                    </div>
                  )}

                  {formData.type && (
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="text-gray-600">Type</div>
                      <div className="text-gray-900">{formData.type}</div>
                    </div>
                  )}

                  {!formData.patientId &&
                    !formData.date &&
                    !formData.time &&
                    !formData.type && (
                      <div className="text-center py-8 text-gray-400">
                        <Calendar className="w-12 h-12 mx-auto mb-2" />
                        <p>Fill in the form to see summary</p>
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
