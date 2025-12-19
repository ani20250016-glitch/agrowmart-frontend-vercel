import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Smartphone,
  TrendingUp,
  Users,
  Shield,
  Cloud,
  Bot,
  ShoppingCart,
  Stethoscope,
  Package,
  Globe,
  Zap,
  ArrowRight,
} from "lucide-react";

import heroBg from "../../../assets/img4.jpeg"; // Local hero background
import farmIcon from "../../../assets/im1.png";
import user1 from "../../../assets/farmer1.png";
import user2 from "../../../assets/farmer2.png";
import user3 from "../../../assets/farmer3.png";
import user4 from "../../../assets/farmer4.png";

import bg1 from "../../../assets/bg1.jpeg";
import bg2 from "../../../assets/bg2.jpeg";
import bg3 from "../../../assets/bg3.jpeg";
import bg4 from "../../../assets/bg4.jpeg";
import bg5 from "../../../assets/bg5.jpeg";
import bg6 from "../../../assets/bg6.jpeg";

import aiPlannerImg from "../../../assets/icon6.jpeg";
import weatherImg from "../../../assets/icon6.jpeg";
import veggiesImg from "../../../assets/icon6.jpeg";
import vetImg from "../../../assets/icon4.jpeg";
import kisanImg from "../../../assets/icon5.jpeg";
import globeImg from "../../../assets/icon6.jpeg";

import middleImage from "../../../assets/img6.jpeg";
import Logo from "../../../assets/AgLogo.png";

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
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} />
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

// Button component
function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// Card component
function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm p-6 transition hover:shadow-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const features = [
    {
      img: aiPlannerImg,
      title: "AI Crop Planner",
      description:
        "AI that scans fields, detects diseases, and saves your harvest.",
      color: "bg-blue-50 text-blue-600",
      bgImage: bg1,
    },
    {
      img: weatherImg,
      title: "Weather Forecast",
      description: "Accurate weather insights to plan your day smarter.",
      color: "bg-blue-50 text-blue-600",
      bgImage: bg2,
    },
    {
      img: veggiesImg,
      title: "10 Min Veggies",
      description:
        "Where freshness meets convenience — farm-fresh veggies in minutes!",
      color: "bg-blue-50 text-blue-600",
      bgImage: bg3,
    },
    {
      img: vetImg,
      title: "Animal Doctor",
      description: "Connect with veterinary experts for your livestock",
      color: "bg-purple-50 text-purple-600",
      bgImage: bg4,
    },
    {
      img: kisanImg,
      title: "Kisan Products",
      description:
        "Quality agricultural products at fair prices from farm to home.",
      color: "bg-blue-50 text-blue-600",
      bgImage: bg5,
    },
    {
      img: globeImg,
      title: "Agrow International",
      description: "Transforming local produce into world-class exports.",
      color: "bg-pink-50 text-pink-600",
      bgImage: bg6,
    },
  ];

  const stats = [
    { icon: Users, label: "Active Farmers", value: "50,000+" },
    { icon: ShoppingCart, label: "Daily Orders", value: "10,000+" },
    { icon: TrendingUp, label: "Growth Rate", value: "200%" },
    { icon: Shield, label: "Trust Score", value: "4.8/5" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative text-white overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-70"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <span className="text-sm min-[771px]:text-[18px] flex items-center gap-1">
                <img src={farmIcon} alt="farm" className="w-10 h-10" />
                India #1 Farm-to-Table Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-6xl mb-6"
            >
              You Grow, <br />
              <span className="text-[#7c982d]">We Deliver</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg lg:text-xl text-white/90 mb-8 max-w-xl"
            >
              Empowering farmers with digital tools, fair pricing, and direct
              market access. Join thousands of farmers transforming agriculture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/vendor-registration">
                <Button className="bg-white border border-black text-[#b1b000] hover:bg-gray-100 w-full sm:w-auto">
                  <Smartphone className="w-5 h-5" /> Get Started Free{" "}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>

            {/* User Avatars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[user1, user2, user3, user4].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`User ${i + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center border-2 border-white text-xs font-medium text-white">
                  +99
                </div>
              </div>
              <div>
                <p className="text-sm text-white/90">
                  Trusted by 50,000+ farmers
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Video Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:-mt-50 mt-0"
          >
            <div className="relative max-w-7xl max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="./src/assets/video2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-[bg-gray-50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center ">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-[#7c982d] rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 bg-[bg-gray-50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl text-gray-900 mb-4">
              Powerful Features for Modern Farming
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything you need to grow, manage, and sell your produce
              efficiently
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Card
                  className="relative text-white shadow-lg overflow-hidden"
                  style={{
                    backgroundImage: `url(${feature.bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Transparent green overlay */}
                  <div className="absolute inset-0 bg-black opacity-60"></div>

                  {/* Card content */}
                  <div className="relative z-10 pt-24">
                    <h3 className="text-white mb-2 font-bold text-2xl">
                      {feature.title}
                    </h3>

                    <p className="text-white">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/features">
              <Button className="bg-white border border-black hover:bg-gray-100 text-[#b1b000] gap-2">
                View All Features <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mid Image Section */}
      <section className="relative py-10 bg-[bg-gray-50]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Image wrapper with overlay */}
            <div className="relative ">
              <img
                src={middleImage}
                alt="Modern Farming"
                className="w-full h-[550px] object-cover rounded-2xl"
              />
              {/* Overlay only on image */}
              <div className="absolute inset-0 bg-black opacity-60 rounded-2xl"></div>

              {/* Centered logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src={Logo}
                  alt="Logo"
                  className="w-98  lg:w-90 object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="w-full bg-[bg-gray-50] py-12 px-24">
        <section className="mx-12 py-12 bg-white border-2 border-[bg-gray-50] text-center text-black rounded-xl backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl mb-6">
              Ready to Transform Your Farming Business?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of farmers who are already growing their income
              with AgrowMart
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center  ">
              <Link to="/vendor-registration">
                <Button className="bg-white border border-black text-[#b1b000] hover:bg-gray-100 gap-2">
                  <Smartphone className="w-5 h-5" /> Register as Vendor
                </Button>
              </Link>
              <Link to="/contact">
                <Button className="border border-black text-black hover:bg-white/10 gap-2">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
