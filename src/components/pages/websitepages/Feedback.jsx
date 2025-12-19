// src/pages/FeedbackSupport.jsx
import React, { useState } from "react";
import { Upload } from "lucide-react";

export default function FeedbackSupport() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-[bg-gray-50] px-4 sm:px-6 lg:px-8 flex flex-col sm:justify-center sm:items-center">
      <div className="bg-white shadow-lg rounded-xl p-6 sm:p-10 w-full max-w-lg lg:max-w-2xl mt-6 sm:mt-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 text-center sm:text-left">
          Feedback & Support
        </h2>
        <p className="text-gray-500 mb-6 text-sm sm:text-base text-center sm:text-left">
          Use this form to share feedback, suggest a feature, or report a
          problem.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Subject */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter a brief subject"
              className="w-full border border-gray-300 rounded-md px-3 py-2 sm:px-4 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#7c982d80]"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your feedback, suggestion, or issue here..."
              rows="5"
              className="w-full border border-gray-300 rounded-md px-3 py-2 sm:px-4 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#7c982d80]"
              required
            ></textarea>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
              Attach a Screenshot (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-md p-4 sm:p-6 text-center hover:bg-gray-50 transition">
              <label className="cursor-pointer text-[#7c982d] font-medium w-full">
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.gif"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="flex flex-col items-center">
                  <Upload size={28} className="text-gray-400 mb-1" />
                  <span className="text-sm sm:text-base">
                    Click to upload or drag and drop
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  PNG, JPG, GIF up to 10MB
                </p>
              </label>
              {file && (
                <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium">
                  {file.name}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{ backgroundColor: "#7c982d" }}
            className="w-full hover:bg-green-700 text-white font-semibold py-2.5 sm:py-3 rounded-lg shadow-md transition text-sm sm:text-base"
          >
            Send Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
