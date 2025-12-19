import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award } from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

// ==== IMAGES ====
import farmBg from "../../../assets/img4.jpeg";

// Our Story Section Images
import img1 from "../../../assets/img9.jpeg";
import img2 from "../../../assets/img8.jpeg";
import img3 from "../../../assets/img10.jpeg";
import img4 from "../../../assets/img11.jpeg";

// CEO Photo
import CEO from "../../../assets/about/CEO.jpeg";

// ==== TEAM PHOTOS  ====
import aakanksha from "../../../assets/about/aakanksha.png";
import aman from "../../../assets/about/aman.jpeg";
import ankita from "../../../assets/about/ankita.png";
import deepti from "../../../assets/about/deepti.png";
import durgesh from "../../../assets/about/durgesh.jpg";
import karishma from "../../../assets/about/karishma.jpg";
import prajakta from "../../../assets/about/prajakta.png";
import suvarna from "../../../assets/about/suvarna.jpg";
import vaibhav from "../../../assets/about/vaibhav.png";
import vaishnavi from "../../../assets/about/vaishnavi.png";
import vishal from "../../../assets/about/vishal.png";

// Card Component
function Card({ className, children, ...props }) {
  return (
    <div
      className={`bg-white flex flex-col gap-4 rounded-xl shadow-md p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Image With Fallback
const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4=";

function ImageWithFallback({ src, alt, className, style, ...rest }) {
  const [didError, setDidError] = useState(false);

  return didError ? (
    <div
      className={`bg-gray-200 flex items-center justify-center ${className}`}
      style={style}
    >
      <img src={ERROR_IMG_SRC} alt="Failed" className="w-16 h-16 opacity-40" />
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setDidError(true)}
      {...rest}
    />
  );
}

export default function AboutPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    contactNumber: "",
    email: "",
    address: "",
    pincode: "",
    cvFileName: "",
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "cv" && files?.[0]) {
      setFormData((prev) => ({ ...prev, cvFileName: files[0].name }));
    } else if (id === "contactNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, contactNumber: digits }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(
        "service_5y7y3q8",
        "template_39keykc",
        formData,
        "c54tm_1y8VfEHgt9v"
      )
      .then(() => {
        toast.success("Application submitted successfully!");
        setShowModal(false);
        setFormData({
          fullName: "",
          gender: "",
          contactNumber: "",
          email: "",
          address: "",
          pincode: "",
          cvFileName: "",
        });
        document.getElementById("cv").value = "";
      })
      .catch(() => toast.error("Submission failed."));
  };

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To empower farmers with technology and fair market access, creating a sustainable agricultural ecosystem.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "A world where every farmer has the tools and knowledge to thrive in the digital age.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description:
        "Integrity, innovation, and commitment to rural development and farmer welfare.",
    },
    {
      icon: Award,
      title: "Our Promise",
      description:
        "Fair pricing, transparent transactions, and dedicated support for every member of our community.",
    },
  ];

  const teamMembers = [
    { name: "Karishma Patil", role: "Full Stack Developer", image: karishma },
    { name: "Suvarna Najan", role: "Junior Developer", image: suvarna },
    { name: "Durgesh Khairnar", role: "Application Developer", image: durgesh },
    { name: "Prajakta Darade", role: "Full Stack Developer", image: prajakta },
    { name: "Ankita Deshmukh", role: "Full Stack Developer", image: ankita },
    { name: "Vishal Sapkal", role: "Full Stack Developer", image: vishal },
    { name: "Aakanksha Patil", role: "Full Stack Developer", image: aakanksha },
    { name: "Vaibhav Sonawane", role: "Application Developer", image: vaibhav },
    { name: "Deepti Kadam", role: "Full Stack Developer", image: deepti },
    {
      name: "Vaishnavi Bhavsar",
      role: "Full Stack Developer",
      image: vaishnavi,
    },
    { name: "Aman Shaikh", role: "UI/UX Developer", image: aman },
    {
      name: "Join AgrowMart",
      role: "Cultivate your talent with us — let's grow something great together",
      image:
        "https://images.unsplash.com/photo-1605810230434-7631f1c0c6b3?auto=format&fit=crop&w=600&q=80",
      join: true,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 lg:py-32 text-center"
        style={{ backgroundImage: `url(${farmBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-70 z-0"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto px-4 z-10"
        >
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            About AgrowMart
          </h1>
          <p className="text-xl text-white/90">
            Bridging the gap between farmers and markets through technology,
            trust, and transparency
          </p>
        </motion.div>
      </section>

      {/* Our Story Section  */}
      <section className="py-20 bg-[#f6ffd9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                AgrowMart began with a simple dream — to empower the hands that
                feed our nation. We believe that every farmer deserves
                transparency, fair pricing, and access to technology that can
                help them thrive in a digital world.
              </p>
              <p>
                What started as a vision to simplify agricultural trade has now
                grown into a platform that connects farmers, buyers, and
                agri-businesses under one digital roof. By combining innovation
                with empathy, we’re transforming age-old challenges into
                opportunities for growth.
              </p>
              <p>
                At AgrowMart, we don’t just facilitate transactions — we nurture
                trust, build long-term partnerships, and drive sustainable
                change. Our mission is to ensure that the people who grow our
                food can live with dignity, stability, and prosperity in every
                season.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <ImageWithFallback
                src={img1}
                alt="Farming"
                className="rounded-2xl w-full h-48 object-cover"
              />
              <ImageWithFallback
                src={img2}
                alt="Agriculture"
                className="rounded-2xl w-full h-64 object-cover"
              />
            </div>
            <div className="space-y-4 pt-8">
              <ImageWithFallback
                src={img3}
                alt="Technology"
                className="rounded-2xl w-full h-64 object-cover"
              />
              <ImageWithFallback
                src={img4}
                alt="Community"
                className="rounded-2xl w-full h-48 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-10 bg-[#f6ffd9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our core principles guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-[#809c1a] rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-2 font-semibold">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <div className="bg-[#f6ffd9] py-10 px-4 sm:px-6 md:px-10 lg:px-24">
        <section className="bg-white border border-[#f6ffd9] rounded-3xl p-6 md:p-12 mx-4 md:mx-10 shadow-md">
          {/* Grid Wrapper */}
          <div className="grid grid-row-1 md:grid-cols-2 gap-10 items-center">
            {/* Image Section */}
            <div className="flex justify-center md:justify-start">
              <img
                src={CEO}
                alt="Avishkar Rajabhau Bansode"
                className="rounded-2xl shadow-xl w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-96 object-cover"
              />
            </div>

            {/* Text Section */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-3">
                Meet Avishkar Rajabhau Bansode
              </h2>

              <p className="uppercase tracking-wide text-sm text-[#6b3a3a] font-semibold mb-6">
                founder & CEO AgrowMart India
              </p>

              <p className="text-[#3b2b2b] leading-relaxed text-sm sm:text-base">
                At Agrowmart Naturals, our vision is to connect farmers and
                consumers with pure, natural, and trustworthy products. We
                believe in empowering farmers, promoting sustainable
                agriculture, and delivering quality that reaches every home with
                care. Our journey is driven by a commitment to bring nature's
                best closer to you.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Team Section */}
      <div className="bg-[#f6ffd9] py-10 px-4 sm:px-6 md:px-10 lg:px-24">
        <section className="bg-[#f6ffd9] py-16 px-0">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-[#000] mb-12">
              Our Team
            </h2>
            <div className="grid grid-rows-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className={`rounded-3xl shadow-lg overflow-hidden bg-[#809c1a] relative group transition-all duration-500 hover:scale-105 ${
                    member.join
                      ? "bg-[#4B0D22] text-white flex flex-col justify-center items-center"
                      : ""
                  }`}
                >
                  {!member.join && (
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-80  object-position rounded-t-3xl"
                    />
                  )}
                  <div
                    className={`p-4 absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white ${
                      member.join
                        ? "static bg-none text-center p-6 flex flex-col items-center"
                        : ""
                    }`}
                  >
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <p
                      className={`text-sm ${
                        member.join ? "mt-2 text-[#EBDDC9]" : "text-gray-200"
                      }`}
                    >
                      {member.role}
                    </p>
                    {member.join && (
                      <button
                        onClick={() => setShowModal(true)}
                        className="mt-4 bg-[#fff] text-[#809c1a] px-4 py-2 rounded-full font-semibold hover:bg-[#809c1a] hover:text-[#fff] border hover:border-[#fff] transition"
                      >
                        Join Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50 overflow-hidden bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white w-[90%] md:w-[70%] lg:w-[60%] rounded-2xl shadow-xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-4 text-gray-600 hover:text-black text-2xl font-bold"
              >
                ×
              </button>
              <h2 className="text-center text-xl md:text-4xl font-bold text-[#000] font-serif mb-6">
                Join the Team
              </h2>
              <form onSubmit={handleSubmit} className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  <div className="md:col-span-2 border-b border-gray-400">
                    <label
                      htmlFor="fullName"
                      className="text-sm font-medium text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 placeholder:text-gray-500 focus:outline-none"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="border-b border-gray-400">
                    <label
                      htmlFor="gender"
                      className="text-sm font-medium text-gray-700"
                    >
                      Gender
                    </label>
                    <select
                      required
                      id="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 text-gray-500 focus:outline-none"
                    >
                      <option value="">Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="border-b border-gray-400">
                    <label
                      htmlFor="contactNumber"
                      className="text-sm font-medium text-gray-700"
                    >
                      Contact Number
                    </label>
                    <input
                      required
                      type="tel"
                      id="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 placeholder:text-gray-500 focus:outline-none"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="md:col-span-2 border-b border-gray-400">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-700"
                    >
                      Email ID
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 placeholder:text-gray-500 focus:outline-none"
                      placeholder="Enter email"
                    />
                  </div>
                  <div className="md:col-span-2 border-b border-gray-400">
                    <label
                      htmlFor="address"
                      className="text-sm font-medium text-gray-700"
                    >
                      Address
                    </label>
                    <input
                      required
                      type="text"
                      id="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 placeholder:text-gray-500 focus:outline-none"
                      placeholder="Enter your address"
                    />
                  </div>
                  <div className="border-b border-gray-400">
                    <label
                      htmlFor="pincode"
                      className="text-sm font-medium text-gray-700"
                    >
                      Pincode
                    </label>
                    <input
                      required
                      type="text"
                      id="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      className="w-full border-0 bg-transparent p-0 pt-1 pb-2 placeholder:text-gray-500 focus:outline-none"
                      placeholder="Enter pincode"
                    />
                  </div>
                  <input
                    type="button"
                    value="Share CV"
                    onClick={() =>
                      window.open(
                        "https://mail.google.com/mail/?view=cm&fs=1&to=contact@agrowmartindia.com",
                        "_blank"
                      )
                    }
                    className="cursor-pointer px-4 py-2 bg-[#809c1a] text-white rounded-lg"
                  />

                  <div className="md:col-span-2 text-center mt-2">
                    <button
                      type="submit"
                      className="bg-[#809c1a] text-white font-bold py-3 px-12 rounded-full hover:bg-opacity-90 transition-colors"
                    >
                      Submit Application
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
