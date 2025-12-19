import {
  User,
  Mail,
  Phone,
  MapPin,
  Award,
  Calendar,
  Upload,
  Camera,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    licenseNumber: "",
    education: "",
    address: "",
    bio: "",
  });

  // -----------------------------------------------------------
  // 🚀 FETCH DATA FROM API (GET)
  // -----------------------------------------------------------
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctor/profile");
        setProfileData(res.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // -----------------------------------------------------------
  // 🚀 UPDATE PROFILE DATA (PUT)
  // -----------------------------------------------------------
  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await axios.put(
        "http://localhost:5000/api/doctor/profile-update",
        profileData
      );

      console.log("Saved:", res.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setSaving(false);
    }
  };

  // -----------------------------------------------------------
  // LOADING STATE
  // -----------------------------------------------------------
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl text-gray-600">
        Loading Profile...
      </div>
    );
  }

  const stats = [
    {
      label: "Total Patients",
      value: "1,247",
      icon: User,
      color: "bg-blue-500",
    },
    {
      label: "Appointments",
      value: "2,543",
      icon: Calendar,
      color: "bg-green-500",
    },
    {
      label: "Prescriptions",
      value: "1,892",
      icon: Briefcase,
      color: "bg-purple-500",
    },
    {
      label: "Years Experience",
      value: profileData.experience || "10+",
      icon: Award,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div className="flex-1">
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">My Profile</h1>
            <p className="text-gray-600">
              View and manage your professional profile
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* ----------------------------------------------------------------------
                PROFILE SIDEBAR
            ---------------------------------------------------------------------- */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6">
                {/* Profile Avatar */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#7c982d] to-[#b2d138] rounded-full flex items-center justify-center">
                      <User className="w-16 h-16 text-white" />
                    </div>

                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
                      <Camera className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  <h2 className="text-2xl text-gray-900 mt-4">
                    {profileData.fullName}
                  </h2>
                  <p className="text-gray-600">{profileData.specialization}</p>
                  <div className="flex items-center gap-2 mt-2 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{profileData.address?.split(",")[0]}</span>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-gray-900 mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    {stats.map((stat, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center`}
                          >
                            <stat.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-gray-700">{stat.label}</span>
                        </div>
                        <span className="text-gray-900">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="w-full mt-6 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
                >
                  {isEditing ? "Cancel Editing" : "Edit Profile"}
                </button>
              </div>
            </div>

            {/* ----------------------------------------------------------------------
                MAIN CONTENT
            ---------------------------------------------------------------------- */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Info Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl text-gray-900">
                    Personal Information
                  </h2>
                </div>

                {/* PERSONAL INPUTS */}
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* FULL NAME */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Full Name
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <User className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.fullName}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                fullName: e.target.value,
                              })
                            }
                            className="flex-1 bg-transparent focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-900">
                            {profileData.fullName}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <Mail className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                email: e.target.value,
                              })
                            }
                            className="flex-1 bg-transparent focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-900">
                            {profileData.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* PHONE */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <Phone className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => {
                              // Allow only numbers and max 10 digits
                              const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                              if (value.length <= 10) {
                                setProfileData({
                                  ...profileData,
                                  phone: value,
                                });
                              }
                            }}
                            className="flex-1 bg-transparent focus:outline-none"
                            placeholder="Enter 10-digit number"
                          />
                        ) : (
                          <span className="text-gray-900">
                            {profileData.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* SPECIALIZATION */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Specialization
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <Briefcase className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <select
                            value={profileData.specialization}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                specialization: e.target.value,
                              })
                            }
                            className="flex-1 bg-transparent focus:outline-none"
                          >
                            <option>General Practice</option>
                            <option>Surgery</option>
                            <option>Cardiology</option>
                            <option>Dentistry</option>
                            <option>Dermatology</option>
                            <option>Emergency Care</option>
                          </select>
                        ) : (
                          <span className="text-gray-900">
                            {profileData.specialization}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ADDRESS */}
                  <div>
                    <label className="block text-gray-700 mb-2">Address</label>
                    <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.address}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              address: e.target.value,
                            })
                          }
                          className="flex-1 bg-transparent focus:outline-none"
                        />
                      ) : (
                        <span className="text-gray-900">
                          {profileData.address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* ----------------------------------------------------------------------
                  PROFESSIONAL DETAILS
              ---------------------------------------------------------------------- */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl text-gray-900">
                    Professional Details
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* LICENSE NUMBER */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        License Number
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <Award className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.licenseNumber}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                licenseNumber: e.target.value,
                              })
                            }
                            className="flex-1 bg-transparent focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-900">
                            {profileData.licenseNumber}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* EXPERIENCE */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Years of Experience
                      </label>
                      <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.experience}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                experience: e.target.value,
                              })
                            }
                            className="flex-1 bg-transparent focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-900">
                            {profileData.experience}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* EDUCATION */}
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Education
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                      <GraduationCap className="w-5 h-5 text-gray-400" />
                      {isEditing ? (
                        <input
                          type="text"
                          value={profileData.education}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              education: e.target.value,
                            })
                          }
                          className="flex-1 bg-transparent focus:outline-none"
                        />
                      ) : (
                        <span className="text-gray-900">
                          {profileData.education}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* ----------------------------------------------------------------------
                  BIO SECTION
              ---------------------------------------------------------------------- */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#7c982d]/10 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-[#7c982d]" />
                  </div>
                  <h2 className="text-2xl text-gray-900">Professional Bio</h2>
                </div>

                {isEditing ? (
                  <textarea
                    value={profileData.bio}
                    onChange={(e) =>
                      setProfileData({ ...profileData, bio: e.target.value })
                    }
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  />
                ) : (
                  <p className="text-gray-700 leading-relaxed">
                    {profileData.bio}
                  </p>
                )}
              </div>

              {/* ----------------------------------------------------------------------
                  SAVE BUTTONS
              ---------------------------------------------------------------------- */}
              {isEditing && (
                <div className="flex gap-4">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex-1 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
