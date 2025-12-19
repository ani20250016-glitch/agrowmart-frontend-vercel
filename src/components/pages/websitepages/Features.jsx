// src/pages/Features.jsx
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Bot,
  Cloud,
  Zap,
  Stethoscope,
  Package,
  Globe,
  Gavel,
  Mic,
  Camera,
  Bell,
  TrendingUp,
  Shield,
  CheckCircle,
} from "lucide-react";

import farmBg from "../../../assets/img4.jpeg";

import bg1 from "../../../assets/bg1.jpeg";
import bg2 from "../../../assets/bg2.jpeg";
import bg3 from "../../../assets/bg3.jpeg";
import bg4 from "../../../assets/bg4.jpeg";
import bg5 from "../../../assets/bg5.jpeg";
import bg6 from "../../../assets/bg6.jpeg";

// Image with fallback component
const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

function ImageWithFallback({ src, alt, className, style, ...rest }) {
  const [didError, setDidError] = useState(false);

  return didError ? (
    <div
      className={`inline-block bg-gray-100 ${className ?? ""}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img
          src={ERROR_IMG_SRC}
          alt="Error loading image"
          {...rest}
          data-original-url={src}
        />
      </div>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={() => setDidError(true)}
    />
  );
}

// Simple Card component
function Card({ className, children, ...props }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm p-6 border ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default function Features() {
  const features = [
    {
      title: "AI Crop Planner",
      description:
        "Scan & Detect crop diseases using advanced AI and machine learning",
      bgImage: bg1,
      benefits: [
        "Disease detection with 95% accuracy",
        "Personalized treatment recommendations",
        "Crop health monitoring",
        "Yield prediction analytics",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Weather Forecast & Alerts",
      description:
        "Real-time weather updates and alerts for better farm planning",
      bgImage: bg2,
      benefits: [
        "7-day accurate forecasts",
        "Rainfall predictions",
        "Extreme weather alerts",
        "Irrigation scheduling",
      ],
      color: "from-cyan-500 to-cyan-600",
    },
    {
      title: "10 Min Veggies",
      description:
        "Ultra-fast delivery of fresh vegetables directly from farms",
      bgImage: bg3,
      benefits: [
        "Farm-to-doorstep in 10 minutes",
        "100% fresh produce guarantee",
        "Direct farmer pricing",
        "Zero middlemen markup",
      ],
      color: "from-green-500 to-green-600",
    },
    {
      title: "Animal Doctor",
      description:
        "Connect with certified veterinary experts for livestock care",
      bgImage: bg4,
      benefits: [
        "24/7 vet consultation",
        "Emergency services",
        "Vaccination reminders",
        "Health records management",
      ],
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Kisan Product",
      description:
        "Empowering farmers with quality agricultural solutions and innovations.",
      bgImage: bg5,
      benefits: [
        "High-quality seeds and fertilizers",
        "Tested and trusted by thousands of farmers",
        "Boosts crop yield and soil health",
        "Affordable and eco-friendly solutions",
      ],
      color: "from-yellow-500 to-green-500",
    },
    {
      title: "Agrow International",
      description:
        "Connecting global agriculture through innovation, sustainability, and trust.",
      bgImage: bg6,
      benefits: [
        "Global sourcing and export of agri-products",
        "Sustainable farming partnerships worldwide",
        "Cutting-edge research and development",
        "Committed to greener agricultural practices",
      ],
      color: "from-blue-500 to-teal-500",
    },
  ];

  const additionalFeatures = [
    {
      icon: Camera,
      title: "Image Recognition",
      description: "Identify crops, pests, and diseases",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Timely alerts for orders and updates",
    },
    {
      icon: TrendingUp,
      title: "Market Analytics",
      description: "Real-time price trends and insights",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Safe and encrypted transactions",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center text-white py-20 lg:py-32 text-center"
        style={{ backgroundImage: `url(${farmBg})` }}
      >
        {/* Overlay (behind the text) */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-70 z-0"></div>

        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-6xl mb-6 font-bold">
              App Features
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-white/90">
              Comprehensive tools and services designed to empower farmers and
              transform agriculture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-[bg-gray-50]">
        <div className="max-w-7xl mx-auto px-8 space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">
                  {feature.title}
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  {feature.description}
                </p>
                <div className="space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-6 h-6 text-[#7c982d] flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <ImageWithFallback
                    src={feature.bgImage}
                    alt={feature.title}
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl"
                  />

                  <div
                    className={`absolute inset-0 bg-gradient-to-tr ${feature.color} opacity-20`}
                  ></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-[bg-gray-50]">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl text-gray-900 mb-4">
              And Much More...
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Additional features to enhance your farming experience
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="text-center border border-[bg-gray-50] shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-green-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-[#7c982d]" />
                  </div>
                  <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
