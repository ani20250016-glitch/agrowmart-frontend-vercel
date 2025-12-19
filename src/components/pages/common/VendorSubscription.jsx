import { useState } from "react";
import { ArrowLeft, Check, AlertCircle, Mail, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ✅ Original UPI icons (put these files in /public/icons/)
const UPI_OPTIONS = [
  { id: "gpay", name: "Google Pay", icon: "/icons/gpay.png" },
  { id: "paytm", name: "Paytm", icon: "/icons/paytm.png" },
  { id: "phonepe", name: "PhonePe", icon: "/icons/phonepe.png" },
  { id: "bhim", name: "BHIM", icon: "/icons/bhim.png" },
  { id: "amazonpay", name: "Amazon Pay", icon: "/icons/amazonpay.png" },
  { id: "other", name: "Other UPI ID", icon: null },
];

export default function VendorSubscription() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    phone: "",
    paymentMethod: "card",
    selectedUPI: "",
    upiId: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ OTP states
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validate = () => {
    const e = {};

    if (!formData.businessName.trim()) e.businessName = "Required";
    if (!formData.email.includes("@")) e.email = "Invalid email";
    if (!/^[0-9]{10}$/.test(formData.phone)) e.phone = "10 digits required";

    if (formData.paymentMethod === "card") {
      if (!/^[0-9]{16}$/.test(formData.cardNumber)) e.cardNumber = "16 digits";
      if (!/^[0-9]{2}\/[0-9]{2}$/.test(formData.expiry)) e.expiry = "MM/YY";
      if (!/^[0-9]{3,4}$/.test(formData.cvv)) e.cvv = "3-4 digits";
    } else {
      if (!formData.selectedUPI) e.selectedUPI = "Select a UPI option";
      if (formData.selectedUPI === "other" && !formData.upiId.includes("@"))
        e.upiId = "Enter valid UPI ID";
    }

    if (!formData.agreeTerms) e.agreeTerms = "Required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const completePayment = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      alert("✅ Subscription Activated Successfully!");
      setIsSubmitting(false);
      setShowOtp(false);
    }, 1200);
  };

  const verifyOtp = () => {
    if (otp !== "1234") {
      setOtpError("Invalid OTP — demo OTP is 1234");
      return;
    }
    completePayment();
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (formData.paymentMethod === "card") {
      setShowOtp(true);
      return;
    }

    completePayment();
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* ✅ OTP SCREEN */}
      {showOtp ? (
        <div className="bg-white p-8 rounded-3xl shadow text-center space-y-4">
          <h2 className="text-xl font-bold">Enter OTP</h2>
          <p className="text-gray-600 text-sm">
            OTP sent to your mobile number
          </p>

          <input
            className="w-full px-4 py-3 text-center border rounded-xl"
            maxLength={4}
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
            }
          />

          {otpError && (
            <p className="text-red-600 text-sm flex justify-center items-center gap-1">
              <AlertCircle className="w-4 h-4" /> {otpError}
            </p>
          )}

          <button
            onClick={verifyOtp}
            className="w-full py-3 bg-black text-white rounded-full hover:bg-gray-800"
          >
            Verify OTP
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="p-3 rounded-full hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Vendor Subscription</h1>
          </div>

          {/* PLAN CARD */}
          <div className="bg-white p-6 border-2 border-green-700 rounded-3xl">
            <h2 className="text-center text-2xl font-bold">Pro Vendor Plan</h2>
            <p className="text-center mt-2 text-4xl font-bold">
              ₹399 <span className="text-lg">/month</span>
            </p>

            <div className="mt-4 space-y-2">
              {[
                "Unlimited Listings",
                "Analytics Dashboard",
                "Priority Support",
                "Top Ranking Boost",
                "Custom Storefront",
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-green-50 p-3 rounded-xl"
                >
                  <div className="w-6 h-6 bg-green-600 rounded-full text-white flex justify-center items-center">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BUSINESS INFO */}
          <div className="bg-white p-6 rounded-2xl border space-y-4">
            <h3 className="font-bold">Business Information</h3>

            <InputField
              label="Business Name"
              value={formData.businessName}
              onChange={(v) => handleChange("businessName", v)}
              placeholder="My Store"
              error={errors.businessName}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Email"
                icon={Mail}
                value={formData.email}
                onChange={(v) => handleChange("email", v)}
                placeholder="example@mail.com"
                error={errors.email}
              />

              <InputField
                label="Phone"
                icon={Phone}
                value={formData.phone}
                onChange={(v) =>
                  handleChange("phone", v.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="9876543210"
                error={errors.phone}
              />
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="bg-white p-6 rounded-2xl border space-y-4">
            <h3 className="font-bold">Payment Method</h3>

            <div className="flex gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="pay"
                  checked={formData.paymentMethod === "card"}
                  onChange={() => handleChange("paymentMethod", "card")}
                />
                Card
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="pay"
                  checked={formData.paymentMethod === "upi"}
                  onChange={() => handleChange("paymentMethod", "upi")}
                />
                UPI
              </label>
            </div>

            {/* CARD */}
            {formData.paymentMethod === "card" && (
              <div className="space-y-4">
                <InputField
                  label="Card Number"
                  value={formData.cardNumber}
                  onChange={(v) =>
                    handleChange(
                      "cardNumber",
                      v.replace(/\D/g, "").slice(0, 16)
                    )
                  }
                  placeholder="1234567812345678"
                  error={errors.cardNumber}
                />

                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Expiry"
                    value={formData.expiry}
                    onChange={(v) => {
                      let t = v.replace(/\D/g, "").slice(0, 4);
                      if (t.length >= 2) t = t.slice(0, 2) + "/" + t.slice(2);
                      handleChange("expiry", t);
                    }}
                    placeholder="MM/YY"
                    error={errors.expiry}
                  />

                  <InputField
                    label="CVV"
                    value={formData.cvv}
                    onChange={(v) =>
                      handleChange("cvv", v.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="123"
                    error={errors.cvv}
                  />
                </div>
              </div>
            )}

            {/* UPI */}
            {formData.paymentMethod === "upi" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {UPI_OPTIONS.map((u) => (
                    <label
                      key={u.id}
                      className={`border rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer ${
                        formData.selectedUPI === u.id
                          ? "border-green-600 bg-green-50"
                          : "border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        className="sr-only"
                        checked={formData.selectedUPI === u.id}
                        onChange={() => handleChange("selectedUPI", u.id)}
                      />

                      {u.icon ? (
                        <img
                          src={u.icon}
                          className="w-10 h-10 object-contain"
                          alt={u.name}
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      )}

                      <span className="text-xs">{u.name}</span>
                    </label>
                  ))}
                </div>

                {errors.selectedUPI && <ErrorMsg msg={errors.selectedUPI} />}

                {formData.selectedUPI === "other" && (
                  <InputField
                    label="Enter UPI ID"
                    value={formData.upiId}
                    onChange={(v) => handleChange("upiId", v)}
                    placeholder="yourname@bank"
                    error={errors.upiId}
                  />
                )}
              </div>
            )}
          </div>

          {/* TERMS + SUBMIT */}
          <div className="bg-white p-6 border rounded-2xl space-y-4">
            <label className="flex gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={(e) => handleChange("agreeTerms", e.target.checked)}
              />
              I agree to Terms & Privacy Policy
            </label>

            {errors.agreeTerms && <ErrorMsg msg={errors.agreeTerms} />}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-full text-white bg-black hover:bg-gray-900"
            >
              {isSubmitting ? "Processing..." : "Subscribe ₹399/month"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// ✅ Reusable Components
function InputField({
  label,
  icon: Icon,
  value,
  onChange,
  error,
  placeholder,
}) {
  return (
    <div className="space-y-1 text-sm">
      <label className="font-medium">{label}</label>
      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        )}

        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border rounded-xl ${
            Icon ? "pl-10" : ""
          } ${error ? "border-red-500" : "border-gray-300"}`}
        />
      </div>

      {error && <ErrorMsg msg={error} />}
    </div>
  );
}

function ErrorMsg({ msg }) {
  return (
    <p className="text-xs text-red-600 flex items-center gap-1">
      <AlertCircle className="w-3 h-3" /> {msg}
    </p>
  );
}
