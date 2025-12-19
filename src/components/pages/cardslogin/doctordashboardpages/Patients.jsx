import { Search, Plus, FileText, Calendar } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Patients() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const [speciesFilter, setSpeciesFilter] = useState("All Species");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const fallbackImage = "https://via.placeholder.com/150";

  const patients = [
    {
      id: 1,
      name: "Max",
      species: "Dog",
      breed: "Golden Retriever",
      age: "5 years",
      owner: "Jennifer Martinez",
      phone: "+1 (555) 123-4567",
      lastVisit: "Nov 20, 2025",
      nextAppointment: "Dec 5, 2025",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: 2,
      name: "Whiskers",
      species: "Cat",
      breed: "Persian",
      age: "3 years",
      owner: "Robert Chen",
      phone: "+1 (555) 234-5678",
      lastVisit: "Nov 18, 2025",
      nextAppointment: "-",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: 3,
      name: "Bella",
      species: "Dog",
      breed: "Labrador",
      age: "4 years",
      owner: "Emily Thompson",
      phone: "+1 (555) 345-6789",
      lastVisit: "Nov 15, 2025",
      nextAppointment: "Nov 28, 2025",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1646753819552-70b3a1247f28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: 4,
      name: "Charlie",
      species: "Cat",
      breed: "Siamese",
      age: "2 years",
      owner: "Michael Davis",
      phone: "+1 (555) 456-7890",
      lastVisit: "Nov 10, 2025",
      nextAppointment: "Dec 1, 2025",
      status: "Inactive",
      image:
        "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: 5,
      name: "Luna",
      species: "Dog",
      breed: "Poodle",
      age: "6 years",
      owner: "Sarah Wilson",
      phone: "+1 (555) 567-8901",
      lastVisit: "Nov 22, 2025",
      nextAppointment: "Dec 10, 2025",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.species.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecies =
      speciesFilter === "All Species" ||
      patient.species.toLowerCase() === speciesFilter.toLowerCase();

    const matchesStatus =
      statusFilter === "All Status" ||
      patient.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesSpecies && matchesStatus;
  });

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* MAIN CONTENT */}
      <div className="flex-1">
        <div className="p-4 sm:p-6 md:p-8">
          {/* HEADER */}
          <div className="flex flex-wrap md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                Patients
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Manage patient records and medical history
              </p>
            </div>

            <button
              onClick={() => navigate("/doctor/patients/new")}
              className="flex items-center gap-2 px-5 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              Add New Patient
            </button>
          </div>

          {/* SEARCH + FILTERS */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5 md:p-6 mb-6">
            <div className="grid grid-col lg:grid-cols-4 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* SEARCH BAR */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, owner, or species..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              {/* DROPDOWNS */}
              <select
                value={speciesFilter}
                onChange={(e) => setSpeciesFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none w-full"
              >
                <option>All Species</option>
                <option>Dog</option>
                <option>Cat</option>
                <option>Bird</option>
                <option>Other</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none w-full"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          {/* STATS SECTION */}
          <div className="grid grid-col lg:grid-cols-4 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl sm:text-3xl text-[#7c982d]">248</div>
              <div className="text-gray-600 text-sm sm:text-lg">
                Total Patients
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl sm:text-3xl text-blue-500">167</div>
              <div className="text-gray-600 text-sm sm:text-lg">Dogs</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl sm:text-3xl text-purple-500">81</div>
              <div className="text-gray-600 text-sm sm:text-lg">Cats</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl sm:text-3xl text-green-500">12</div>
              <div className="text-gray-600 text-sm sm:text-lg">
                New This Month
              </div>
            </div>
          </div>

          {/* PATIENT GRID RESPONSIVE */}
          <div className="grid grid-col sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
              >
                {/* TOP SECTION */}
                <div className="h-28 sm:h-32 bg-gradient-to-br from-[#7c982d] to-[#b2d138] relative">
                  <img
                    src={patient.image}
                    alt={patient.name}
                    onError={(e) => (e.target.src = fallbackImage)}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white absolute -bottom-10 left-4 sm:left-6 object-cover"
                  />
                </div>

                {/* INFO */}
                <div className="p-4 sm:p-5 md:p-6 pt-12 lg:mt-10 sm:pt-14">
                  <div className="flex justify-between items-start mb-3 flex-wrap">
                    <div>
                      <h3 className="text-lg sm:text-xl text-gray-900">
                        {patient.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{patient.breed}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs sm:text-sm ${
                        patient.status.toLowerCase() === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {patient.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-gray-600 text-sm sm:text-base mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Species:</span>
                      {patient.species}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Age:</span>
                      {patient.age}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Owner:</span>
                      {patient.owner}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Last Visit:</span>
                      {patient.lastVisit}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => navigate("/doctor/records")}
                      className="flex-1 px-4 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Records
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filteredPatients.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center mt-6">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No patients found</p>
              <p className="text-gray-400">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
