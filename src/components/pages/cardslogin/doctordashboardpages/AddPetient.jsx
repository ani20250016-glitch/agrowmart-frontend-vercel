import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, PawPrint, User, FileText, AlertCircle } from "lucide-react";

export default function AddPatient() {
  const [formData, setFormData] = useState({
    // Patient Info
    petName: "",
    species: "",
    breed: "",
    dateOfBirth: "",
    gender: "",
    weight: "",
    color: "",
    microchipId: "",
    // Owner Info
    ownerName: "",
    ownerPhone: "",
    ownerEmail: "",
    ownerAddress: "",
    emergencyContact: "",
    // Medical Info
    allergies: "",
    conditions: "",
    currentMedications: "",
    diet: "",
    notes: "",
  });

  const navigate = useNavigate();

  const speciesList = [
    "Dog",
    "Cat",
    "Bird",
    "Rabbit",
    "Hamster",
    "Guinea Pig",
    "Reptile",
    "Other",
  ];
  const dogBreeds = [
    "Golden Retriever",
    "Labrador",
    "German Shepherd",
    "Poodle",
    "Bulldog",
    "Beagle",
    "Chihuahua",
    "Mixed Breed",
  ];
  const catBreeds = [
    "Persian",
    "Siamese",
    "Maine Coon",
    "Bengal",
    "British Shorthair",
    "Ragdoll",
    "Sphynx",
    "Mixed Breed",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Patient added successfully!");
    navigate("/doctor/patients");
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/doctor/patients")}
          className="p-2 hover:bg-white rounded-lg transition"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Add New Patient</h1>
          <p className="text-gray-600">Register a new patient in the system</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pet Information */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-[#7c982d]" />
              </div>
              <h2 className="text-2xl text-gray-900">Pet Information</h2>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Pet Name *</label>
                  <input
                    type="text"
                    value={formData.petName}
                    onChange={(e) =>
                      setFormData({ ...formData, petName: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    placeholder="Max"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Species *</label>
                  <select
                    value={formData.species}
                    onChange={(e) =>
                      setFormData({ ...formData, species: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    required
                  >
                    <option value="">Select species...</option>
                    {speciesList.map((species) => (
                      <option key={species} value={species}>
                        {species}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Breed *</label>
                  <select
                    value={formData.breed}
                    onChange={(e) =>
                      setFormData({ ...formData, breed: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    required
                    disabled={!formData.species}
                  >
                    <option value="">Select breed...</option>
                    {formData.species === "Dog" &&
                      dogBreeds.map((breed) => (
                        <option key={breed} value={breed}>
                          {breed}
                        </option>
                      ))}
                    {formData.species === "Cat" &&
                      catBreeds.map((breed) => (
                        <option key={breed} value={breed}>
                          {breed}
                        </option>
                      ))}
                    {formData.species &&
                      formData.species !== "Dog" &&
                      formData.species !== "Cat" && (
                        <option value="Standard">Standard</option>
                      )}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      setFormData({ ...formData, dateOfBirth: e.target.value })
                    }
                    max={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Gender *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    required
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Weight</label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    placeholder="32 kg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Color</label>
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) =>
                      setFormData({ ...formData, color: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    placeholder="Golden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Microchip ID</label>
                <input
                  type="text"
                  value={formData.microchipId}
                  onChange={(e) =>
                    setFormData({ ...formData, microchipId: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="MC-123456789"
                />
              </div>
            </div>
          </div>

          {/* Owner Information */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-[#7c982d]" />
              </div>
              <h2 className="text-2xl text-gray-900">Owner Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={(e) =>
                    setFormData({ ...formData, ownerName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="Jennifer Martinez"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.ownerPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, ownerPhone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.ownerEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, ownerEmail: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                    placeholder="owner@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Address</label>
                <input
                  type="text"
                  value={formData.ownerAddress}
                  onChange={(e) =>
                    setFormData({ ...formData, ownerAddress: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="123 Main Street, Pet City, PC 12345"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Emergency Contact Number</label>
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) =>
                    setFormData({ ...formData, emergencyContact: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="+1 (555) 987-6543"
                />
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#7c982d]" />
              </div>
              <h2 className="text-2xl text-gray-900">Medical Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Known Allergies</label>
                <input
                  type="text"
                  value={formData.allergies}
                  onChange={(e) =>
                    setFormData({ ...formData, allergies: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="Chicken, certain antibiotics (separate with commas)"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Pre-existing Conditions</label>
                <input
                  type="text"
                  value={formData.conditions}
                  onChange={(e) =>
                    setFormData({ ...formData, conditions: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="Hip dysplasia, diabetes (separate with commas)"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Current Medications</label>
                <textarea
                  value={formData.currentMedications}
                  onChange={(e) =>
                    setFormData({ ...formData, currentMedications: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="List any medications currently being taken..."
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Diet Information</label>
                <input
                  type="text"
                  value={formData.diet}
                  onChange={(e) =>
                    setFormData({ ...formData, diet: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="Premium adult dog food, 2 cups daily"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  placeholder="Behavior, temperament, special instructions..."
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
            >
              Add Patient
            </button>
            <button
              type="button"
              onClick={() => navigate("/doctor/patients")}
              className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 sticky top-8">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-blue-900 mb-2">Required Information</h3>
                <ul className="text-blue-800 space-y-1 text-sm">
                  <li>• Pet name, species, and breed</li>
                  <li>• Date of birth and gender</li>
                  <li>• Owner name and phone number</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-900 mb-4">After Adding Patient</h3>
            <div className="space-y-3 text-gray-600">
              <p>Once the patient is registered, you can:</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#7c982d] mt-1">✓</span>
                  <span>Schedule appointments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7c982d] mt-1">✓</span>
                  <span>Add medical records</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7c982d] mt-1">✓</span>
                  <span>Track vaccination history</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7c982d] mt-1">✓</span>
                  <span>Create prescriptions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
