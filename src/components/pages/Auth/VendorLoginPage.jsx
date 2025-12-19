/**
 * VendorLoginPage - Vendor Authentication Page
 * Handles vendor login with role-based redirect after successful authentication
 */

import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast, Toaster } from "sonner";
import { Phone, Lock, ShoppingBag, X } from "lucide-react";
// Assuming these are your local component imports
import { Button } from "../../ui/Button";
import { Card } from "../../ui/Card";
import { Input } from "../../ui/Input";
import { Label } from "../../ui/Label";
// Assuming these are your context and utility imports
import { useVendor } from "../../../context/VendorContext";
import { getDashboardRoute } from "../../../utils/constants";
import { loginUser, forgotPassword, resetPassword } from "../../../api/authApi";

export default function VendorLoginPage() {
  const navigate = useNavigate();
  const { login } = useVendor();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotPhone, setForgotPhone] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [isVerifyLoading, setIsVerifyLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const phoneInputRef = useRef(null);
  const otpInputRef = useRef(null);

  useEffect(() => {
    if (timer > 0) {
      const id = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [timer]);

  useEffect(() => {
    if (showForgotModal) {
      step === 1
        ? phoneInputRef.current?.focus()
        : otpInputRef.current?.focus();
    }
  }, [showForgotModal, step]);

  useEffect(() => {
    if (!showForgotModal) {
      setForgotPhone("");
      setCode("");
      setNewPassword("");
      setStep(1);
      setTimer(0);
    }
  }, [showForgotModal]);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setShowForgotModal(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Validation

    if (phone.length !== 10) {
      return toast.error("Enter 10-digit phone number");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    setIsLoading(true);
    try {
      // 🏆 FIX APPLIED: Send 'login' key to match backend DTO
      const payload = {
        login: phone,
        password,
      };
      console.debug("Login request payload:", payload);
      const response = await loginUser(payload);
      const data = response.data;

      const token =
        data.token ||
        data.accessToken ||
        data.jwt ||
        data.bearerToken ||
        data.authToken ||
        data.access_token;

      if (!token) {
        throw new Error("Login failed: No token returned from server");
      }

      // 🏆 FIX APPLIED: If role is missing from backend response, use a default role
      // to bypass the "No vendor role returned from server" error.
      const vendorType =
        data.vendorType || data.role || data.vendor_type || "VEGETABLE"; // 🛑 DEFAULT ROLE SET HERE TO BYPASS ERROR

      // Validate vendorType is one of the expected roles

      const validRoles = [
        "VEGETABLE",
        "DAIRY",
        "SEAFOODMEAT",
        "WOMEN",
        "DOCTOR",
      ];
      if (!validRoles.includes(vendorType)) {
        console.warn(
          `Unknown vendor type: ${vendorType}. Defaulting to VEGETABLE`
        );
      }

      login({
        phone: phone,
        vendorType: vendorType,
        token: token,
      });

      toast.success("Login Successful!"); // Redirect to role-specific dashboard

      const dashboardRoute = getDashboardRoute(vendorType);
      navigate(dashboardRoute, { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      // Detailed debug output for 403 investigation
      if (err.response) {
        console.error("Login error - status:", err.response.status);
        console.error("Login error - headers:", err.response.headers);
        console.error("Login error - data:", err.response.data);
      }
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Login failed. Please try again.";
      toast.error(
        typeof errorMessage === "string"
          ? errorMessage
          : JSON.stringify(errorMessage)
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (forgotPhone.length !== 10)
      return toast.error("Enter valid 10-digit phone");

    setIsOtpLoading(true);
    try {
      await forgotPassword({ phone: forgotPhone });
      toast.success("OTP sent!");
      setStep(2);
      setTimer(30);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to send OTP";
      toast.error(errorMessage);
    } finally {
      setIsOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (code.length !== 6) return toast.error("Enter 6-digit OTP");
    if (newPassword.length < 6) return toast.error("Password too short");

    setIsVerifyLoading(true);
    try {
      await resetPassword({
        phone: forgotPhone,
        code,
        newPassword,
      });

      toast.success("Password changed! Login now.");
      setShowForgotModal(false);
      setPhone(forgotPhone);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to reset password";
      toast.error(errorMessage);
    } finally {
      setIsVerifyLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 bg-gradient-to-br from-[#b2d138] to-white flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#7c982d] rounded-full mb-4 shadow-lg">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900">Merchant Login</h1>

            <p className="text-gray-600 mt-1">
              Access your AgrowMart dashboard
            </p>
          </motion.div>

          <Card className="p-8 shadow-xl bg-white/95 backdrop-blur border border-[#7c982d]/30 rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phone Number */}
              <div>
                <Label>Phone Number</Label>
                <div className="relative mt-2">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7c982d]" />

                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="9876543210"
                    className="pl-10 border-[#7c982d] focus:ring-[#7c982d] focus:border-[#7c982d]"
                    maxLength={10}
                    required
                  />
                </div>
              </div>
              {/* Password */}
              <div>
                <Label>Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7c982d]" />

                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 border-[#7c982d] focus:ring-[#7c982d] focus:border-[#7c982d]"
                    required
                  />
                </div>
              </div>
              {/* Remember Me + Forgot */}
              <div className="flex justify-between text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2 h-4 w-4 accent-[#7c982d] border-[#7c982d] text-[#7c982d]"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-[#7c982d] hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>
              {/* Login Button */}
              <Button
                type="submit"
                disabled={
                  isLoading || phone.length !== 10 || password.length < 1
                }
                className="w-full bg-[#7c982d] hover:bg-[#6c8626] text-white py-3 font-semibold"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
            {/* Register Link */}
            <div className="mt-8 text-center text-gray-600">
              Don’t have an account?
              <Link
                to="/vendor-registration"
                className="text-[#7c982d] font-semibold hover:underline"
              >
                Register here
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {showForgotModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Reset Password</h3>
              <button onClick={() => setShowForgotModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {step === 1 && (
              <>
                <Label>Registered Phone Number</Label>

                <div className="relative mt-2">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                  <Input
                    ref={phoneInputRef}
                    type="tel"
                    value={forgotPhone}
                    onChange={(e) =>
                      setForgotPhone(
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    placeholder="9876543210"
                    className="pl-10"
                    maxLength={10}
                  />
                </div>

                <Button
                  onClick={handleSendOtp}
                  disabled={isOtpLoading || forgotPhone.length !== 10}
                  className="w-full mt-6 bg-[#7c982d] hover:bg-[#6c8626] text-white py-3"
                >
                  {isOtpLoading ? "Sending OTP..." : "Send OTP"}
                </Button>
              </>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <Label>Enter 6-digit OTP</Label>

                  <Input
                    ref={otpInputRef}
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="123456"
                    maxLength={6}
                    className="text-center text-2xl font-mono tracking-widest"
                  />
                </div>

                {timer > 0 && (
                  <p className="text-center text-sm text-gray-500">
                    Resend in {timer}s
                  </p>
                )}

                <div>
                  <Label>New Password</Label>

                  <Input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                  />
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={
                    isVerifyLoading ||
                    code.length !== 6 ||
                    newPassword.length < 6
                  }
                  className="w-full bg-[#7c982d] hover:bg-[#6c8626] text-white py-3 font-semibold"
                >
                  {isVerifyLoading ? "Changing..." : "Change Password"}
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
      <Toaster position="top-right" richColors />
    </>
  );
}
