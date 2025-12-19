import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function DoctorSearchResults() {
  const query = useQuery();
  const searchTerm = query.get("query");

  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!searchTerm) return;

    // Example: simulate search results
    const allData = [
      { type: "Dashboard", name: "Dashboard Overview" },
      { type: "Appointments", name: "Appointment with John Doe" },
      { type: "Patients", name: "Patient Sarah Johnson" },
      { type: "Prescriptions", name: "Prescription #1234" },
      { type: "Settings", name: "Profile Settings" },
      { type: "Notifications", name: "New appointment reminder" },
    ];

    // Filter results containing search term
    const filtered = allData.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setResults(filtered);
  }, [searchTerm]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Search results for "{searchTerm}"
      </h2>

      {results.length === 0 ? (
        <p className="text-gray-500">No results found.</p>
      ) : (
        <ul className="space-y-2">
          {results.map((item, idx) => (
            <li
              key={idx}
              className="p-3 bg-white border rounded hover:bg-gray-50 cursor-pointer"
            >
              <span className="font-medium">{item.type}:</span> {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
