import React, { useEffect, useState, useCallback } from "react";
import { PencilLine, Lock, Camera } from "lucide-react";
import apiClient from "../../../api/apiClient";
const api = apiClient; // Alias for backward compatibility

const Card = ({ children, title, icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    {title && (
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          {icon} {title}
        </h3>
        <div className="flex items-center text-sm text-[#7c982d] font-medium">
          <PencilLine size={16} className="mr-1" /> Edit
        </div>
      </div>
    )}
    {children}
  </div>
);

const Input = ({
  label,
  value,
  onChange,
  fullWidth = false,
  type = "text",
}) => (
  <div className={fullWidth ? "md:col-span-2" : ""}>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      type={type}
      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7c982d] focus:border-[#7c982d] transition"
      value={value || ""}
      onChange={onChange}
    />
  </div>
);

const MyProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    bankName: "",
    accountHolderName: "",
    bankAccountNumber: "",
    photoUrl: null,
    createdAt: null,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [profileCompleteness, setProfileCompleteness] = useState(0);

  const onChange = (field) => (e) => {
    setProfile((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const calculateCompleteness = useCallback((data) => {
    const fields = [
      data.name,
      data.businessName,
      data.phone,
      data.email,
      data.address,
      data.city,
      data.state,
      data.bankName,
      data.accountHolderName,
      data.bankAccountNumber,
    ];
    const filled = fields.filter((f) => f && f.trim() !== "").length;
    const total = fields.length + (data.photoUrl ? 1 : 0);
    const percent =
      total > 0
        ? Math.round(((filled + (data.photoUrl ? 1 : 0)) / 11) * 100)
        : 0;
    setProfileCompleteness(percent);
  }, []);

  // Load profile from /api/auth/me
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const resp = await api.get("/auth/me");
        const user = resp.data;
        setProfile({
          name: user.name || "",
          businessName: user.businessName || "",
          phone: user.phone || "",
          email: user.email || "",
          address: user.address || "",
          city: user.city || "",
          state: user.state || "",
          postalCode: user.postalCode || "",
          country: user.country || "India",
          bankName: user.bankName || "",
          accountHolderName: user.accountHolderName || "",
          bankAccountNumber: user.bankAccountNumber || "",
          photoUrl: user.photoUrl || null,
          createdAt: user.createdAt,
        });
        if (user.photoUrl) setPhotoPreview(user.photoUrl);
        calculateCompleteness(user);
      } catch (err) {
        console.warn("Failed to load profile:", err);
        alert("Please login again.");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [calculateCompleteness]); // Save profile using PUT

  // Save profile using PUT
  // MyProfile.js मध्ये 'saveProfile' फंक्शन बदला
  // ✅ Corrected function to send multipart/form-data (API matching change)
  const saveProfile = async () => {
    setSaving(true);
    try {
      // 1. Create FormData object
      const formData = new FormData(); // 2. Append all profile fields as strings (for @RequestParam)
      formData.append("name", profile.name || "");
      formData.append("businessName", profile.businessName || "");
      formData.append("email", profile.email || ""); // Clean phone number as the backend service expects it (e.g. +91...)
      formData.append("phone", profile.phone?.replace(/[^0-9+]/g, "") || "");
      formData.append("address", profile.address || "");
      formData.append("city", profile.city || "");
      formData.append("state", profile.state || "");
      formData.append("postalCode", profile.postalCode || "");
      formData.append("country", profile.country || "");
      formData.append("bankName", profile.bankName || "");
      formData.append("accountHolderName", profile.accountHolderName || "");
      formData.append("bankAccountNumber", profile.bankAccountNumber || ""); // Append profile completion status
      const isCompleted = profileCompleteness > 90 ? "true" : "false";
      formData.append("profile_completed", isCompleted); // 3. Append photo file if selected (for @RequestPart(name = "photo_url"))

      if (photoFile) {
        // Backend expects "photo_url" for the MultipartFile
        formData.append("photo_url", photoFile);
      } // 4. Send the PUT request using FormData

      const resp = await api.put("/auth/update-profile", formData);
      setProfile((prev) => ({ ...prev, ...resp.data }));
      calculateCompleteness(resp.data);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Save failed:", err.response || err);
      alert(
        err.response?.data?.message ||
          "Failed to save profile. Check network tab for details."
      );
    } finally {
      setSaving(false);
    }
  };

  const onSelectPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (photoPreview?.startsWith("blob:")) URL.revokeObjectURL(photoPreview);
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const uploadPhoto = async () => {
    if (!photoFile) return;
    setUploadingPhoto(true);
    try {
      const form = new FormData();
      form.append("photo", photoFile);
      const resp = await api.post("/auth/upload-photo", form);
      const newUrl = resp.data.photoUrl;
      setPhotoPreview(newUrl);
      setProfile((p) => ({ ...p, photoUrl: newUrl }));
      calculateCompleteness({ ...profile, photoUrl: newUrl });
      alert("Photo uploaded!");
    } catch (err) {
      alert("Photo upload failed");
    } finally {
      setUploadingPhoto(false);
      setPhotoFile(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[bg-gray-50] flex items-center justify-center">
        <div className="text-2xl font-bold text-gray-700">
          Loading Profile...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[bg-gray-50] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
        <p className="text-gray-600 mb-8">
          Manage your account and business details
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="space-y-6">
            <Card>
              <div className="flex flex-col items-center text-center">
                <div className="relative w-32 h-32 mb-4">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#b2d138] to-yellow-300 flex items-center justify-center text-5xl font-bold text-white shadow-lg">
                      {profile.businessName?.[0] || profile.name?.[0] || "A"}
                    </div>
                  )}
                  <label className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition cursor-pointer">
                    <Camera className="text-white" size={28} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onSelectPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {profile.businessName || "Your Business"}
                </h2>
                <p className="text-sm text-gray-500">
                  Member since{" "}
                  {new Date(profile.createdAt || Date.now()).getFullYear()}
                </p>

                {photoFile && (
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={uploadPhoto}
                      disabled={uploadingPhoto}
                      className="px-5 py-2 bg-[#7c982d] text-white rounded-lg hover:bg-yellow-500 disabled:opacity-50"
                    >
                      {uploadingPhoto ? "Uploading..." : "Upload Photo"}
                    </button>
                    <button
                      onClick={() => {
                        setPhotoFile(null);
                        setPhotoPreview(profile.photoUrl);
                      }}
                      className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </Card>

            <Card title="Profile Completeness">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Completion</span>
                  <span className="font-bold text-[#7c982d]">
                    {profileCompleteness}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-[#7c982d] h-3 rounded-full transition-all duration-700"
                    style={{ width: `${profileCompleteness}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500">
                  Complete your profile to attract more buyers!
                </p>
              </div>
            </Card>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card title="Personal & Business Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  value={profile.name}
                  onChange={onChange("name")}
                />
                <Input
                  label="Business Name"
                  value={profile.businessName}
                  onChange={onChange("businessName")}
                />
                <Input
                  label="Phone Number"
                  value={profile.phone}
                  onChange={onChange("phone")}
                  type="tel"
                />
                <Input
                  label="Email Address"
                  value={profile.email}
                  onChange={onChange("email")}
                  type="email"
                />
              </div>
            </Card>

            <Card title="Address Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="Street Address"
                  value={profile.address}
                  onChange={onChange("address")}
                  fullWidth
                />
                <Input
                  label="City"
                  value={profile.city}
                  onChange={onChange("city")}
                />
                <Input
                  label="State"
                  value={profile.state}
                  onChange={onChange("state")}
                />
                <Input
                  label="Postal Code"
                  value={profile.postalCode}
                  onChange={onChange("postalCode")}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7c982d]"
                    value={profile.country}
                    onChange={onChange("country")}
                  >
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card title="Bank Details" icon={<Lock size={18} />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="Bank Name"
                  value={profile.bankName}
                  onChange={onChange("bankName")}
                  fullWidth
                />
                <Input
                  label="Account Holder Name"
                  value={profile.accountHolderName}
                  onChange={onChange("accountHolderName")}
                />
                <Input
                  label="Account Number"
                  value={profile.bankAccountNumber}
                  onChange={onChange("bankAccountNumber")}
                />
              </div>
            </Card>

            <div className="flex justify-end pt-6">
              <button
                onClick={saveProfile}
                disabled={saving}
                className="px-8 py-3.5 bg-[#7c982d] text-white font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? "Saving Changes..." : "Save All Changes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
