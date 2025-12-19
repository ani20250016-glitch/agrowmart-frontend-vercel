import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Logo from "../../assets/Logo1.png";

export default function Footer() {
  return (
    <footer className="bg-[#f6ffd9] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== WHITE CARD ===== */}
        <div className="bg-white rounded-2xl  p-10 md:p-16">
          {/* ===== MAIN FOOTER GRID ===== */}
          <div className="flex flex-wrap md:flex-row justify-start gap-10 lg:gap-16 items-start">
            {/* Brand Section */}
            <div className="flex flex-col items-start space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center">
                  <img
                    src={Logo}
                    alt="Logo"
                    className="w-24 h-24 object-contain"
                  />
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Empowering rural communities with access to fair pricing,
                veterinary services, and digital tools.
              </p>

              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-9 h-9 rounded-full bg-[#7c982d] flex items-center justify-center text-white hover:bg-[#000] hover:text-[#7c982d] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-gray-900 font-semibold mb-4 text-lg">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/features"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    App Features
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* For Vendors */}
            <div>
              <h3 className="text-gray-900 font-semibold mb-4 text-lg">
                For Vendors
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/vendor-registration"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Register as Vendor
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vendor-login"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Vendor Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vendor-dashboard"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="text-gray-600 hover:text-[#7c982d] transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-gray-900 font-semibold mb-4 text-lg">
                Contact Us
              </h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 text-gray-600">
                  <MapPin className="w-5 h-5 text-[#7c982d] flex-shrink-0 mt-0.5" />
                  <span>
                    105-A,
                    <br /> Raichandani 45 Baner Street, <br /> Opposite to Dmart
                    Baner,
                    <br />
                    Pune Maharashtra 411045.
                  </span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-5 h-5 text-[#7c982d] flex-shrink-0" />
                  <span>+91 8007810076</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-[#7c982d] flex-shrink-0" />
                  <span>contact@agrowmartindia.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 mt-10 pt-6 text-center text-gray-600 text-sm">
            <p>
              &copy; {new Date().getFullYear()} AgrowMart. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
