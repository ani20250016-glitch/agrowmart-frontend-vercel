/**
 * Navbar Component
 * Main navigation bar with role-based dashboard links and authentication state
 */

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, User, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./Button";
import { useVendor } from "../../context/VendorContext";

import logo from "../../assets/Logo1.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, vendor, logout, getUserDashboard } = useVendor();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className="sticky top-0 z-50 bg-[#f6fce2] border-b border-gray-100 shadow-sm 
             font-[Helvetica Neue] text-[clamp(0.8125rem, 0.75rem + 0.3vw, 15px)] 
             tracking-tight text-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="h-14 flex items-center">
              <img
                src={logo}
                alt="AgrowMart Logo"
                className="h-full w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation (shows above 770px) */}
          <div className="hidden min-[771px]:flex items-center gap-8 ml-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm min-[771px]:text-[16px] font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-[#809c1a]"
                    : "text-gray-600 hover:text-[#809c1a]"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[6px] left-0 right-0 h-0.5 bg-[#809c1a]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Buttons (above 770px) */}
          <div className="hidden min-[771px]:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to={getUserDashboard()}>
                  <Button
                    variant="outline"
                    className="border-[#809c1a] text-[#809c1a] hover:bg-[#809c1a] hover:text-white"
                  >
                    <User className="w-4 h-4 mr-2" />
                    {vendor?.name || "Dashboard"}
                  </Button>
                </Link>
                <Button
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/vendor-login">
                  <Button
                    variant="outline"
                    className="border-[#809c1a] text-[#809c1a] hover:bg-[#809c1a] hover:text-white"
                  >
                    Vendor Login
                  </Button>
                </Link>
                <Link to="/vendor-registration">
                  <Button className="bg-[#809c1a] text-white border border-transparent hover:bg-[#fff] hover:text-[#809c1a] hover:border-[#809c1a] transition-all duration-300">
                    Become a Vendor
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle Button (visible below 770px) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="min-[771px]:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (below 770px) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="min-[771px]:hidden border-t border-gray-100 bg-white"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-3 rounded-lg ${
                    isActive(link.path)
                      ? "bg-[#809c1a] text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 space-y-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      to={getUserDashboard()}
                      onClick={() => setIsOpen(false)}
                    >
                      <Button className="w-full bg-[#809c1a] hover:bg-[#2d6b30] text-white">
                        Dashboard
                      </Button>
                    </Link>
                    <Button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                        navigate("/");
                      }}
                      variant="outline"
                      className="w-full "
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/vendor-login" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Vendor Login
                      </Button>
                    </Link>
                    <Link
                      to="/vendor-registration"
                      onClick={() => setIsOpen(false)}
                    >
                      <Button className="w-full bg-[#809c1a] hover:bg-[#2d6b30] text-white mt-2 py-2 px-4 rounded">
                        Become a Vendor
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
