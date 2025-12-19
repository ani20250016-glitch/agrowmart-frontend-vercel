// src/components/pages/Auth/VendorRegistrationPage.jsx

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast, Toaster } from "sonner";
import { motion } from "framer-motion";
import { Button } from "../../ui/Button";
import { Card } from "../../ui/Card";
import { Input } from "../../ui/Input";
import { Label } from "../../ui/Label";
import { Textarea } from "../../ui/Textarea";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle,
  EyeOff,
  Eye,
  Upload,
} from "lucide-react";

// IMPORTS
import VegetableImg from "../../../assets/farmer.png";
import SeafoodImg from "../../../assets/seafood.png";
import DairyImg from "../../../assets/dairy product.png";
import WomanEmpowermentImg from "../../../assets/womenempowerment.png";
import doctorImg from "../../../assets/doctor.jpeg";

import {
  registerUser,
  sendOtp as sendOtpApi,
  verifyOtp as verifyOtpApi,
} from "../../../api/authApi";

export default function VendorRegistrationPage() {
  const navigate = useNavigate();
  const otpInputRef = useRef(null);

  const [step, setStep] = useState(1);
  const [otpSent, setOtpSent] = useState(false);
  const [code, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const [formData, setFormData] = useState({
    vendorType: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    bankAccount: "",
    ifscCode: "",
    license: "",
    document: null,
  }); // CRITICAL MAPPING: Maps frontend key to backend role name

  const VENDOR_TYPE_MAPPING = {
    vegetable: "VEGETABLE",
    "seafood-meat": "SEAFOODMEAT",
    "dairy-merchant": "DAIRY",
    "woman-empowerment": "WOMEN",
    "doctor-merchant": "DOCTOR",
  };

  const vendorTypes = [
    {
      value: "vegetable",
      label: "Vegetable Vendor",
      icon: (
        <img
          src={VegetableImg}
          alt="Vegetable Vendor"
          className="w-12 h-12 mx-auto"
        />
      ),
    },
    {
      value: "seafood-meat",
      label: "Seafood & Meat Merchant",
      icon: (
        <img
          src={SeafoodImg}
          alt="Seafood & Meat"
          className="w-12 h-12 mx-auto"
        />
      ),
    },
    {
      value: "dairy-merchant",
      label: "Dairy Merchant",
      icon: (
        <img
          src={DairyImg}
          alt="Dairy Merchant"
          className="w-12 h-12 mx-auto"
        />
      ),
    },
    {
      value: "woman-empowerment",
      label: "Woman Empowerment",
      icon: (
        <img
          src={WomanEmpowermentImg}
          alt="Woman Empowerment"
          className="w-12 h-12 mx-auto"
        />
      ),
    },
    {
      value: "doctor-merchant",
      label: "Doctor Merchant",
      icon: (
        <img
          src={doctorImg}
          alt="Doctor Merchant"
          className="w-12 h-12 mx-auto"
        />
      ),
    },
  ];

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.startsWith("91")) value = value.slice(2);
    if (value.length > 10) value = value.slice(0, 10);
    updateFormData("phone", "+91" + value);
  }; // Send OTP

  const handleSendOtp = async () => {
    const phone = formData.phone;
    if (!phone || phone.length !== 13 || !/^\+91\d{10}$/.test(phone)) {
      toast.error("Enter valid 10-digit Indian phone number");
      return;
    }
    setLoading(true);
    try {
      await sendOtpApi({ phone, purpose: "PHONE_VERIFY" });
      setOtpSent(true);
      toast.success("OTP sent to " + phone);
      otpInputRef.current?.focus();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to send OTP";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }; // Verify OTP

  const handleVerifyOtp = async () => {
    if (code.length !== 6) {
      toast.error("Enter 6-digit OTP");
      return;
    }
    setLoading(true);
    try {
      await verifyOtpApi({
        phone: formData.phone,
        code,
        purpose: "PHONE_VERIFY",
      });

      setOtpVerified(true);
      toast.success("Phone number verified successfully!");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Invalid or expired OTP";
      toast.error(errorMessage);
      setOtp("");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "application/pdf",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error("Only JPG, PNG, or PDF files are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    updateFormData("document", file);
    toast.success("Document uploaded: " + file.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Step 1 Validation

    if (step === 1) {
      if (!formData.vendorType) {
        toast.error("Please select a vendor type");
        return;
      } // Go to next step
      setStep(step + 1);
      return;
    } // Step 2 Validation (Handles continuation to Step 3 or final check)

    if (step === 2) {
      if (
        !formData.name ||
        !formData.email ||
        !formData.phone ||
        !formData.address
      ) {
        toast.error("Please fill all personal details");
        return;
      }
      if (!otpVerified) {
        toast.error("Please verify your phone number first");
        return;
      }
      if (password.length < 6) {
        toast.error("Password must be at least 6 characters");
        return;
      } // Go to next step
      setStep(step + 1);
      return;
    } // Step 3 Final Submission

    if (step === 3) {
      if (!formData.bankAccount || !formData.ifscCode) {
        toast.error("Please enter bank details");
        return;
      }
      if (!formData.document) {
        toast.error("Please upload ID proof document");
        return;
      } // Final Registration

      setLoading(true);
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("address", formData.address);
      data.append("password", password); // CRITICAL FIX: Correct vendorType mapping

      data.append("vendorType", VENDOR_TYPE_MAPPING[formData.vendorType]); // Sends 'DAIRY' or 'DOCTOR' etc.

      data.append("bankAccountNumber", formData.bankAccount);
      data.append("ifscCode", formData.ifscCode);
      if (formData.license) data.append("kisanCardNumber", formData.license);
      if (formData.document) data.append("idProof", formData.document);

      try {
        // Submit real registration request to backend
        const response = await registerUser(data);
        toast.success(
          response?.data?.message || "Registration completed successfully!"
        );
        setStep(4);
      } catch (err) {
        const errorMessage =
          err.response?.data?.message || err.message || "Registration failed";
        toast.error(errorMessage);
        console.error("Registration error:", err?.response?.data || err);
      } finally {
        setLoading(false);
      }
      return;
    }
  };

  return (
    <div className="min-h-screen bg-[#f6ffd9] py-8 px-4">
            <Toaster richColors position="top-center" />     {" "}
      <div className="max-w-4xl mx-auto">
                {/* Progress Bar */}       {" "}
        <div className="mb-12 relative">
                   {" "}
          <div className="flex items-center justify-between">
                       {" "}
            {[1, 2, 3, 4].map((s, index) => (
              <div key={s} className="flex items-center flex-1">
                               {" "}
                <div
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                    step >= s
                      ? "bg-[#809c1a] text-white"
                      : "bg-white text-[#809c1a] border-2 border-[#809c1a]"
                  }`}
                >
                                   {" "}
                  {step > s ? <CheckCircle className="w-6 h-6" /> : s}         
                       {" "}
                </div>
                               {" "}
                {index < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > s ? "bg-[#809c1a]" : "bg-gray-300"
                    }`}
                  />
                )}
                             {" "}
              </div>
            ))}
                     {" "}
          </div>
                   {" "}
          <div className="absolute left-0 right-0 -top-5 flex justify-between text-sm font-medium text-center">
                       {" "}
            {["Vendor Type", "Personal Info", "Documents", "Complete"].map(
              (label, i) => (
                <span
                  key={i}
                  className={`flex-1 ${
                    step >= i + 1 ? "text-[#809c1a]" : "text-gray-400"
                  }`}
                >
                                    {label}               {" "}
                </span>
              )
            )}
                     {" "}
          </div>
                 {" "}
        </div>
               {" "}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
                   {" "}
          <Card className="p-6 sm:p-10 bg-white rounded-3xl shadow-2xl border border-gray-100">
                       {" "}
            {step < 4 ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Step 1 */}               {" "}
                {step === 1 && (
                  <div>
                                       {" "}
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                            Choose Your Vendor Type            
                             {" "}
                    </h2>
                                       {" "}
                    <p className="text-gray-600 mb-8">
                                            Select the category that best
                      describes your business                    {" "}
                    </p>
                                       {" "}
                    <div className="grid grid-col lg:grid-cols-2 gap-6">
                                           {" "}
                      {vendorTypes.map((type) => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() =>
                            updateFormData("vendorType", type.value)
                          }
                          className={`p-8 rounded-2xl border-2 text-center transition-all duration-300 transform hover:scale-105 ${
                            formData.vendorType === type.value
                              ? "border-[#809c1a] bg-[#f6ffd9] shadow-lg"
                              : "border-gray-200 hover:border-[#809c1a] hover:shadow-md"
                          }`}
                        >
                                                   {" "}
                          <div className="mb-4">{type.icon}</div>               
                                   {" "}
                          <h3 className="text-lg font-semibold text-gray-800">
                                                        {type.label}           
                                         {" "}
                          </h3>
                                                 {" "}
                        </button>
                      ))}
                                         {" "}
                    </div>
                                     {" "}
                  </div>
                )}
                                {/* Step 2 */}               {" "}
                {step === 2 && (
                  <div className="space-y-6">
                                       {" "}
                    <div>
                                           {" "}
                      <Label htmlFor="name">Full Name *</Label>                 
                         {" "}
                      <div className="relative mt-2">
                                               {" "}
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                               {" "}
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            updateFormData("name", e.target.value)
                          }
                          placeholder="Enter your full name"
                          className="pl-12 focus:ring-[#809c1a]"
                        />
                                             {" "}
                      </div>
                                         {" "}
                    </div>
                                       {" "}
                    <div className="grid sm:grid-cols-2 gap-6">
                                           {" "}
                      <div>
                                               {" "}
                        <Label htmlFor="email">Email Address *</Label>         
                                     {" "}
                        <div className="relative mt-2">
                                                   {" "}
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                   {" "}
                          <Input
                            id="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              updateFormData("email", e.target.value)
                            }
                            placeholder="you@example.com"
                            className="pl-12 focus:ring-[#809c1a]"
                          />
                                                 {" "}
                        </div>
                                             {" "}
                      </div>
                                           {" "}
                      <div>
                                               {" "}
                        <Label htmlFor="password">Password *</Label>           
                                   {" "}
                        <div className="relative mt-2">
                                                   {" "}
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimum 6 characters"
                            className="pr-12 focus:ring-[#809c1a]"
                            minLength={6}
                          />
                                                   {" "}
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                          >
                                                       {" "}
                            {showPassword ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                                                     {" "}
                          </button>
                                                 {" "}
                        </div>
                                             {" "}
                      </div>
                                         {" "}
                    </div>
                                       {" "}
                    <div>
                                           {" "}
                      <Label htmlFor="phone">Phone Number *</Label>             
                             {" "}
                      <div className="relative mt-2 flex items-center">
                                               {" "}
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                               {" "}
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          placeholder="+91 9876543210"
                          className="pl-12 pr-28 focus:ring-[#809c1a]"
                          maxLength={13}
                        />
                                               {" "}
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleSendOtp}
                          disabled={
                            loading ||
                            otpVerified ||
                            formData.phone.length !== 13
                          }
                          className="absolute right-2"
                        >
                                                   {" "}
                          {loading
                            ? "Sending..."
                            : otpSent
                            ? "Resend"
                            : "Send OTP"}
                                                 {" "}
                        </Button>
                                             {" "}
                      </div>
                                           {" "}
                      {otpSent && !otpVerified && (
                        <div className="mt-4 flex gap-3">
                                                   {" "}
                          <Input
                            ref={otpInputRef}
                            type="text"
                            inputMode="numeric"
                            value={code}
                            onChange={(e) =>
                              setOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6)
                              )
                            }
                            placeholder="Enter 6-digit OTP"
                            className="text-center text l font-mono text-xl tracking-wider"
                            maxLength={6}
                          />
                                                   {" "}
                          <Button
                            type="button"
                            onClick={handleVerifyOtp}
                            disabled={loading || code.length !== 6}
                          >
                                                        Verify OTP              
                                       {" "}
                          </Button>
                                                 {" "}
                        </div>
                      )}
                                           {" "}
                      {otpVerified && (
                        <p className="mt-3 text-[#809c1a] font-medium flex items-center gap-2">
                                                   {" "}
                          <CheckCircle className="w-5 h-5" /> Phone verified    
                                                successfully!                  
                               {" "}
                        </p>
                      )}
                                         {" "}
                    </div>
                                       {" "}
                    <div>
                                           {" "}
                      <Label htmlFor="address">Full Address *</Label>           
                               {" "}
                      <div className="relative mt-2">
                                               {" "}
                        <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                                               {" "}
                        <Textarea
                          id="address"
                          required
                          value={formData.address}
                          onChange={(e) =>
                            updateFormData("address", e.target.value)
                          }
                          placeholder="House no., Street, Village/City, District, State, PIN"
                          className="pl-12 min-h-32 resize-none focus:ring-[#809c1a]"
                        />
                                             {" "}
                      </div>
                                         {" "}
                    </div>
                                     {" "}
                  </div>
                )}
                                {/* Step 3 */}               {" "}
                {step === 3 && (
                  <div className="space-y-6">
                                       {" "}
                    <div>
                                           {" "}
                      <Label htmlFor="license">
                                                Kisan Card / License Number
                        (Optional)                      {" "}
                      </Label>
                                           {" "}
                      <Input
                        id="license"
                        value={formData.license || ""}
                        onChange={(e) =>
                          updateFormData("license", e.target.value)
                        }
                        placeholder="Enter license number if any"
                        className="mt-2 focus:ring-[#809c1a]"
                      />
                                         {" "}
                    </div>
                                       {" "}
                    <div>
                                           {" "}
                      <Label htmlFor="document">
                                                Upload ID Proof (Aadhaar, PAN,
                        etc.) *                      {" "}
                      </Label>
                                           {" "}
                      <div className="mt-2">
                                               {" "}
                        <Input
                          id="document"
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={handleFileUpload}
                          className="block w-full text-sm file:mr-4 file:py-3 file:px-4 file:rounded-lg file:border-0 file:bg-[#f6ffd9] file:text-[#809c1a] hover file:cursor-pointer focus:ring-[#809c1a]"
                        />
                                               {" "}
                        {formData.document && (
                          <p className="mt-2 text-sm text-[#809c1a] flex items-center gap-2">
                                                       {" "}
                            <Upload className="w-4 h-4" />                     
                                  {formData.document.name} (                    
                                   {" "}
                            {(formData.document.size / 1024 / 1024).toFixed(2)}{" "}
                                                        MB)                    
                                 {" "}
                          </p>
                        )}
                                             {" "}
                      </div>
                                         {" "}
                    </div>
                                       {" "}
                    <div className="grid sm:grid-cols-2 gap-6">
                                           {" "}
                      <div>
                                               {" "}
                        <Label htmlFor="bankAccount">
                                                    Bank Account Number *      
                                           {" "}
                        </Label>
                                               {" "}
                        <div className="relative mt-2">
                                                   {" "}
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                   {" "}
                          <Input
                            id="bankAccount"
                            required
                            value={formData.bankAccount}
                            onChange={(e) =>
                              updateFormData("bankAccount", e.target.value)
                            }
                            placeholder="1234567890"
                            className="pl-12 focus:ring-[#809c1a]"
                          />
                                                 {" "}
                        </div>
                                             {" "}
                      </div>
                                           {" "}
                      <div>
                                               {" "}
                        <Label htmlFor="ifscCode">IFSC Code *</Label>
                                               {" "}
                        <Input
                          id="ifscCode"
                          required
                          value={formData.ifscCode}
                          onChange={(e) =>
                            updateFormData(
                              "ifscCode",
                              e.target.value.toUpperCase()
                            )
                          }
                          placeholder="SBIN0001234"
                          className="mt-2 uppercase focus:ring-[#809c1a]"
                          maxLength={11}
                        />
                                             {" "}
                      </div>
                                         {" "}
                    </div>
                                     {" "}
                  </div>
                )}
                                {/* Navigation Buttons */}               {" "}
                <div className="flex justify-between items-center pt-8 border-t border-gray-200">
                                   {" "}
                  {step > 1 && (
                    <Button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="px-8 border border-[#809c1a] text-[#809c1a] hover:[#809c1a] hover:text-[#809c1a] transition-all rounded-md px-4 py-2 inline-flex items-center justify-center gap-2"
                    >
                                            Previous                    {" "}
                    </Button>
                  )}
                                   {" "}
                  <Button
                    type="submit"
                    disabled={loading || (step === 1 && !formData.vendorType)}
                    className="ml-auto px-10 py-6 text-lg font-semibold"
                  >
                                       {" "}
                    {loading
                      ? "Please wait..."
                      : step === 3
                      ? "Complete Registration"
                      : "Continue →"}
                                     {" "}
                  </Button>
                                 {" "}
                </div>
                             {" "}
              </form>
            ) : (
              /* Success Screen */
              <div className="text-center py-16">
                               {" "}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                                   {" "}
                  <CheckCircle className="w-24 h-24 text-[#809c1a] mx-auto mb-6" />
                                 {" "}
                </motion.div>
                               {" "}
                <h2 className="text-4xl font-bold text-[#809c1a] mb-4">
                                    Congratulations!                {" "}
                </h2>
                               {" "}
                <p className="text-xl text-gray-700 mb-8">
                                    Your vendor account has been created
                  successfully! Please wait for admin approval
                  before logging in.                {" "}
                </p>
                               {" "}
                <Button
                  onClick={() => navigate("/vendor-login")}
                  size="lg"
                  className="px-12 py-6 text-lg"
                >
                                    Go to Login                {" "}
                </Button>
                             {" "}
              </div>
            )}
                     {" "}
          </Card>
                   {" "}
          <div className="mt-6 text-center">
                       {" "}
            <p className="text-gray-700 text-lg">
                            Already have an account?              {" "}
              <button
                onClick={() => navigate("/vendor-login")}
                className="text-[#809c1a] font-semibold hover:underline"
              >
                                Login here              {" "}
              </button>
                         {" "}
            </p>
                     {" "}
          </div>
                 {" "}
        </motion.div>
             {" "}
      </div>
         {" "}
    </div>
  );
}
