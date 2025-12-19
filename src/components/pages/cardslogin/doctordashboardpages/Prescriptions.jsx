import { useState } from 'react';
import { Plus, Printer, Send, Save } from 'lucide-react';

export default function Prescriptions() {
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    ownerName: '',
    medication: '',
    dosage: '',
    frequency: '',
    duration: '',
    notes: ''
  });

  const recentPrescriptions = [
    {
      id: 1,
      date: 'Nov 25, 2025',
      patient: 'Max',
      owner: 'Jennifer Martinez',
      medication: 'Amoxicillin',
      dosage: '250mg',
      duration: '7 days',
      status: 'Active'
    },
    {
      id: 2,
      date: 'Nov 24, 2025',
      patient: 'Bella',
      owner: 'Robert Chen',
      medication: 'Carprofen',
      dosage: '75mg',
      duration: '14 days',
      status: 'Active'
    },
    {
      id: 3,
      date: 'Nov 22, 2025',
      patient: 'Charlie',
      owner: 'Emily Thompson',
      medication: 'Metronidazole',
      dosage: '500mg',
      duration: '5 days',
      status: 'Completed'
    },
    {
      id: 4,
      date: 'Nov 20, 2025',
      patient: 'Luna',
      owner: 'Michael Davis',
      medication: 'Prednisolone',
      dosage: '10mg',
      duration: '10 days',
      status: 'Active'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Prescription created successfully!');
    setShowNewForm(true);
    setFormData({
      patientName: '',
      ownerName: '',
      medication: '',
      dosage: '',
      frequency: '',
      duration: '',
      notes: ''
    });
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div className="flex-1">
        <div className="p-4 md:p-8">
          
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl text-gray-900 mb-2">Prescriptions</h1>
              <p className="text-gray-600">Create and manage e-prescriptions</p>
            </div>
            <button
              onClick={() => setShowNewForm(!showNewForm)}
              className="flex items-center gap-2 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
            >
              <Plus className="w-5 h-5" />
              {showNewForm ? 'Cancel' : 'New Prescription'}
            </button>
          </div>

          {/* New Prescription Form */}
          {showNewForm && (
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8 mb-6 transition all">
              <h2 className="text-2xl text-gray-900 mb-6">Create New Prescription</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Patient Name *</label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={(e) =>
                        setFormData({ ...formData, patientName: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      placeholder="Max"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Owner Name *</label>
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

                  <div>
                    <label className="block text-gray-700 mb-2">Medication *</label>
                    <input
                      type="text"
                      value={formData.medication}
                      onChange={(e) =>
                        setFormData({ ...formData, medication: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      placeholder="Amoxicillin"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Dosage *</label>
                    <input
                      type="text"
                      value={formData.dosage}
                      onChange={(e) =>
                        setFormData({ ...formData, dosage: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      placeholder="250mg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Frequency *</label>
                    <select
                      value={formData.frequency}
                      onChange={(e) =>
                        setFormData({ ...formData, frequency: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      required
                    >
                      <option value="">Select frequency</option>
                      <option value="Once daily">Once daily</option>
                      <option value="Twice daily">Twice daily</option>
                      <option value="Three times daily">Three times daily</option>
                      <option value="Every 12 hours">Every 12 hours</option>
                      <option value="Every 8 hours">Every 8 hours</option>
                      <option value="As needed">As needed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Duration *</label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) =>
                        setFormData({ ...formData, duration: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                      placeholder="7 days"
                      required
                    />
                  </div>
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
                    placeholder="Special instructions, warnings, or additional information..."
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
                  >
                    <Save className="w-5 h-5" />
                    Save Prescription
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    <Save className="w-5 h-5" />
                    Save as Template
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl text-[#7c982d] mb-2">34</div>
              <div className="text-gray-600">Total Prescriptions</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl text-green-500 mb-2">12</div>
              <div className="text-gray-600">Active</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl text-blue-500 mb-2">22</div>
              <div className="text-gray-600">Completed</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl text-purple-500 mb-2">8</div>
              <div className="text-gray-600">This Week</div>
            </div>
          </div>

          {/* Recent Prescriptions */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl text-gray-900">Recent Prescriptions</h2>
            </div>

            {/* MOBILE VIEW — CARD LAYOUT */}
            <div className="p-4 space-y-4 ">
              {recentPrescriptions.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 p-4 rounded-xl shadow-sm bg-white"
                >
                  <div className="flex justify-between">
                    <p className="text-sm text-gray-500">{item.date}</p>
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        item.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1">
                    <p><span className="font-semibold">Patient:</span> {item.patient}</p>
                    <p><span className="font-semibold">Owner:</span> {item.owner}</p>
                    <p><span className="font-semibold">Medication:</span> {item.medication}</p>
                    <p><span className="font-semibold">Dosage:</span> {item.dosage}</p>
                    <p><span className="font-semibold">Duration:</span> {item.duration}</p>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button className="p-2 text-[#7c982d] hover:bg-[#1EBFA5]/10 rounded">
                      <Printer className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-[#7c982d] hover:bg-[#1EBFA5]/10 rounded">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP VIEW — TABLE */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead className="bg-gray-50 sticky top-0 z-10">
                  <tr>
                    <th className="px-6 py-4 text-left text-gray-700">Date</th>
                    <th className="px-6 py-4 text-left text-gray-700">Patient</th>
                    <th className="px-6 py-4 text-left text-gray-700">Owner</th>
                    <th className="px-6 py-4 text-left text-gray-700">Medication</th>
                    <th className="px-6 py-4 text-left text-gray-700">Dosage</th>
                    <th className="px-6 py-4 text-left text-gray-700">Duration</th>
                    <th className="px-6 py-4 text-left text-gray-700">Status</th>
                    <th className="px-6 py-4 text-left text-gray-700">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {recentPrescriptions.map((prescription) => (
                    <tr key={prescription.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-600">{prescription.date}</td>
                      <td className="px-6 py-4 text-gray-900">{prescription.patient}</td>
                      <td className="px-6 py-4 text-gray-600">{prescription.owner}</td>
                      <td className="px-6 py-4 text-gray-900">{prescription.medication}</td>
                      <td className="px-6 py-4 text-gray-600">{prescription.dosage}</td>
                      <td className="px-6 py-4 text-gray-600">{prescription.duration}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            prescription.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {prescription.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            className="p-2 text-[#7c982d] hover:bg-[#7c982d]/10 rounded transition"
                            title="Print"
                          >
                            <Printer className="w-4 h-4" />
                          </button>

                          <button
                            className="p-2 text-[#7c982d] hover:bg-[#7c982d]/10 rounded transition"
                            title="Send"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}