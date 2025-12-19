import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Edit,
  FileText,
  Syringe,
  Activity,
  ClipboardList,
} from "lucide-react";

export default function PatientDetails() {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  const patient = {
    id: 1,
    name: "Max",
    species: "Dog",
    breed: "Golden Retriever",
    age: "5 years",
    dateOfBirth: "June 15, 2020",
    gender: "Male",
    weight: "32 kg",
    color: "Golden",
    microchipId: "MC-123456789",
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&w=300&q=80",

    owner: {
      name: "Jennifer Martinez",
      phone: "+1 (555) 123-4567",
      email: "jennifer.martinez@email.com",
      address: "123 Main Street, Pet City, PC 12345",
      emergencyContact: "+1 (555) 987-6543",
    },

    medicalHistory: [
      {
        date: "Nov 20, 2025",
        type: "Vaccination",
        description: "Rabies vaccine administered",
        doctor: "Dr. Sarah Johnson",
      },
      {
        date: "Oct 15, 2025",
        type: "Surgery",
        description: "Dental cleaning and minor tooth extraction",
        doctor: "Dr. Michael Chen",
      },
      {
        date: "Aug 10, 2025",
        type: "Checkup",
        description: "Annual health examination - All clear",
        doctor: "Dr. Sarah Johnson",
      },
      {
        date: "May 5, 2025",
        type: "Treatment",
        description: "Treated for mild skin allergy",
        doctor: "Dr. Emily Roberts",
      },
    ],

    vaccinations: [
      { name: "Rabies", date: "Nov 20, 2025", nextDue: "Nov 20, 2026", status: "Current" },
      { name: "DHPP", date: "Aug 10, 2025", nextDue: "Aug 10, 2026", status: "Current" },
      { name: "Bordetella", date: "Aug 10, 2025", nextDue: "Aug 10, 2026", status: "Current" },
      { name: "Leptospirosis", date: "Aug 10, 2025", nextDue: "Feb 10, 2026", status: "Due Soon" },
    ],

    upcomingAppointments: [
      { date: "Dec 5, 2025", time: "10:00 AM", type: "Follow-up", reason: "Post dental checkup" },
      { date: "Feb 10, 2026", time: "11:30 AM", type: "Vaccination", reason: "Leptospirosis booster" },
    ],

    prescriptions: [
      {
        medication: "Antibiotics",
        dosage: "250mg",
        frequency: "Twice daily",
        startDate: "Nov 15, 2025",
        endDate: "Nov 22, 2025",
        status: "Completed",
      },
      {
        medication: "Pain Relief",
        dosage: "50mg",
        frequency: "Once daily",
        startDate: "Oct 16, 2025",
        endDate: "Oct 23, 2025",
        status: "Completed",
      },
    ],

    allergies: ["Chicken", "Certain antibiotics"],
    conditions: ["Mild hip dysplasia"],
    diet: "Premium adult dog food, 2 cups daily",
    notes: "Very friendly and calm during examinations. Regular exercise routine.",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/doctor/patients")}
            className="p-2 hover:bg-white rounded-lg transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>

          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-1">Patient Profile</h1>
            <p className="text-gray-600">Complete medical records and history</p>
          </div>
        </div>

        <button className="flex items-center gap-2 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition">
          <Edit className="w-5 h-5" />
          Edit Profile
        </button>
      </div>

      {/* Patient Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <img
            src={patient.image}
            alt={patient.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-[#7c982d]/20"
          />

          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-semibold text-gray-900 mb-1">{patient.name}</h2>
                <p className="text-xl text-gray-600">{patient.breed}</p>
              </div>

              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">
                {patient.status}
              </span>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <Info label="Species" value={patient.species} />
              <Info label="Age" value={patient.age} />
              <Info label="Weight" value={patient.weight} />
              <Info label="Gender" value={patient.gender} />
            </div>
          </div>
        </div>

        {/* Owner details */}
        <div className="border-t border-gray-200 mt-6 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Owner Information</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <OwnerInfo icon={<Phone />} label="Phone" value={patient.owner.phone} />
            <OwnerInfo icon={<Mail />} label="Email" value={patient.owner.email} />
            <OwnerInfo icon={<MapPin />} label="Address" value={patient.owner.address} wide />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex gap-8 px-6 overflow-x-auto">
            {["overview", "medical", "appointments", "prescriptions"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 border-b-2 whitespace-nowrap transition ${
                  activeTab === tab
                    ? "border-[#7c982d] text-[#7c982d]"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab === "overview" && "Overview"}
                {tab === "medical" && "Medical History"}
                {tab === "appointments" && "Appointments"}
                {tab === "prescriptions" && "Prescriptions"}
              </button>
            ))}
          </div>
        </div>

        {/* TAB CONTENT */}
        <div className="p-6">
          {activeTab === "overview" && <OverviewTab patient={patient} />}
          {activeTab === "medical" && <MedicalTab data={patient.medicalHistory} />}
          {activeTab === "appointments" && (
            <AppointmentsTab data={patient.upcomingAppointments} navigate={navigate} />
          )}
          {activeTab === "prescriptions" && (
            <PrescriptionsTab data={patient.prescriptions} navigate={navigate} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------- REUSABLE COMPONENTS ------------------------- */

const Info = ({ label, value }) => (
  <div>
    <div className="text-gray-500">{label}</div>
    <div className="text-gray-900 font-medium">{value}</div>
  </div>
);

const OwnerInfo = ({ icon, label, value, wide }) => (
  <div className={`flex items-center gap-3 ${wide ? "md:col-span-2" : ""}`}>
    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
      {icon}
    </div>
    <div>
      <div className="text-gray-500">{label}</div>
      <div className="text-gray-900 font-medium">{value}</div>
    </div>
  </div>
);

/* ----------------------------- OVERVIEW TAB ----------------------------- */

function OverviewTab({ patient }) {
  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Basic */}
      <div className="space-y-6">
        <Section title="Basic Information" icon={<Activity className="text-[#7c982d]" />}>
          <Row label="Date of Birth" value={patient.dateOfBirth} />
          <Row label="Color" value={patient.color} />
          <Row label="Microchip ID" value={patient.microchipId} />
        </Section>

        {/* Medical Conditions */}
        <Section title="Medical Conditions" icon={<ClipboardList className="text-[#7c982d]" />}>
          <TagList label="Allergies" data={patient.allergies} color="red" />
          <TagList label="Chronic Conditions" data={patient.conditions} color="orange" />
        </Section>
      </div>

      {/* Vaccination + Notes */}
      <div className="space-y-6">
        {/* Vaccinations */}
        <Section title="Vaccination Status" icon={<Syringe className="text-[#7c982d]" />}>
          {patient.vaccinations.map((v, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4 mb-2">
              <div className="flex justify-between items-center">
                <div className="text-gray-900 font-medium">{v.name}</div>

                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    v.status === "Current"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {v.status}
                </span>
              </div>

              <div className="grid grid-cols-2 mt-2 text-sm">
                <span className="text-gray-500">Last: {v.date}</span>
                <span className="text-gray-500">Next: {v.nextDue}</span>
              </div>
            </div>
          ))}
        </Section>

        {/* Diet */}
        <Section title="Diet & Notes">
          <Row label="Diet Plan" value={patient.diet} />
          <Row label="Additional Notes" value={patient.notes} />
        </Section>
      </div>
    </div>
  );
}

/* ----------------------------- MEDICAL TAB ----------------------------- */

function MedicalTab({ data }) {
  return (
    <div className="space-y-4">
      {data.map((item, i) => (
        <div key={i} className="p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#7c982d]/10 rounded-lg flex justify-center items-center">
                <FileText className="text-[#7c982d] w-6 h-6" />
              </div>

              <div>
                <div className="text-xl text-gray-900 font-medium">{item.type}</div>
                <div className="text-gray-600">{item.doctor}</div>
              </div>
            </div>

            <div className="text-gray-500">{item.date}</div>
          </div>

          <p className="text-gray-700">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------- APPOINTMENTS TAB ----------------------------- */

function AppointmentsTab({ data, navigate }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl text-gray-900 mb-4">Upcoming Appointments</h3>

      {data.map((apt, i) => (
        <div key={i} className="p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl text-[#7c982d] font-semibold">{apt.date.split(" ")[1]}</div>
                <div className="text-gray-500">{apt.date.split(" ")[0]}</div>
              </div>

              <div>
                <div className="text-xl text-gray-900">{apt.type}</div>
                <div className="text-gray-600">{apt.time}</div>
                <div className="text-gray-500">{apt.reason}</div>
              </div>
            </div>

            <button className="px-6 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition">
              View Details
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={() => navigate("/doctor/appointments/new")}
        className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-[#7c982d] hover:border-[#7c982d] transition flex justify-center items-center gap-2"
      >
        <Calendar className="w-5 h-5" />
        Schedule New Appointment
      </button>
    </div>
  );
}

/* ----------------------------- PRESCRIPTIONS TAB ----------------------------- */

function PrescriptionsTab({ data, navigate }) {
  return (
    <div className="space-y-4">
      {data.map((p, i) => (
        <div key={i} className="p-6 bg-gray-50 rounded-lg">
          <div className="flex justify-between mb-3">
            <div>
              <h3 className="text-xl text-gray-900 font-medium">{p.medication}</h3>
              <p className="text-gray-600">
                {p.dosage} • {p.frequency}
              </p>
            </div>

            <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
              {p.status}
            </span>
          </div>

          <div className="flex gap-6 text-gray-600 text-sm">
            <span>Start: {p.startDate}</span>
            <span>End: {p.endDate}</span>
          </div>
        </div>
      ))}

      <button
        onClick={() => navigate("/doctor/prescriptions/new")}
        className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-[#7c982d] hover:border-[#7c982d] transition flex justify-center items-center gap-2"
      >
        <FileText className="w-5 h-5" />
        Create New Prescription
      </button>
    </div>
  );
}

/* ----------------------------- SMALL COMPONENTS ----------------------------- */

const Section = ({ title, icon, children }) => (
  <div>
    <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2 font-medium">
      {icon}
      {title}
    </h3>
    <div className="bg-gray-50 rounded-lg p-6 space-y-3">{children}</div>
  </div>
);

const Row = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-gray-600">{label}</span>
    <span className="text-gray-900 font-medium">{value}</span>
  </div>
);

const TagList = ({ label, data, color }) => (
  <div>
    <div className="text-gray-600 mb-2">{label}</div>
    <div className="flex flex-wrap gap-2">
      {data.map((item, i) => (
        <span
          key={i}
          className={`px-3 py-1 rounded-full text-sm bg-${color}-100 text-${color}-700`}
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);
