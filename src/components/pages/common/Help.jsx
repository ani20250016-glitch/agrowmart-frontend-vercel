import React, { useState } from "react";
import { Search, Plus, Minus, MessageCircle, Mail } from "lucide-react";

export default function Help() {
  const [activeFAQ, setActiveFAQ] = useState(0);
  const [search, setSearch] = useState("");

  const faqs = [
    {
      question: "How do I set up my vendor account?",
      answer:
        "To set up your account, navigate to the 'Settings' page from the main dashboard. Complete all fields in the 'Profile Information' and 'Payment Details' sections. Ensure your business license is uploaded for verification.",
    },
    {
      question: "How do I list a new product?",
      answer:
        "Go to the 'Products' tab and click 'Add New Product'. Fill in the product details such as name, category, price, and upload high-quality images before submitting.",
    },
    {
      question: "Where can I see my order history and payment status?",
      answer:
        "Navigate to the 'Orders' section to view your order history. Payment statuses are shown next to each order along with transaction details.",
    },
    {
      question: "What should I do if I have a technical issue?",
      answer:
        "If you encounter any issues, try refreshing the page or clearing your browser cache. If the problem persists, contact our support team via live chat or email.",
    },
  ];

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[bg-gray-50] flex flex-col items-start px-4 py-10 sm:px-8 lg:px-16 font-sans">
      {/* Header */}
      <div className="w-full max-w-5xl text-left mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Help & Support
        </h1>
        <p className="text-[#7c982d] font-medium mb-6">
          How can we help you today?
        </p>

        {/* Full-width Search Bar */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c982d]" />
          <input
            type="text"
            placeholder="Search for help..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#7c982d80] focus:border-[#7c982d80] outline-none text-gray-700 shadow-sm"
          />
        </div>
      </div>

      {/* FAQs */}
      <div className="w-full max-w-5xl mb-12">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl p-5 shadow-sm transition border ${
                activeFAQ === index
                  ? "bg-[#fff] border-[bg-gray-50]"
                  : "bg-white border-gray-200 hover:border-[#7c982d80]"
              }`}
            >
              <button
                className="flex justify-between items-center w-full text-left"
                onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
              >
                <span className="text-sm sm:text-base font-semibold text-gray-800">
                  {faq.question}
                </span>
                {activeFAQ === index ? (
                  <Minus className="text-gray-500 w-5 h-5" />
                ) : (
                  <Plus className="text-gray-500 w-5 h-5" />
                )}
              </button>

              {activeFAQ === index && (
                <p className="mt-3 text-sm sm:text-base text-[#7c982d] leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}

          {filteredFaqs.length === 0 && (
            <p className="text-gray-500 text-center italic">
              No results found.
            </p>
          )}
        </div>
      </div>

      {/* ✅ Contact Section */}
      <div className="w-full max-w-5xl">
        <h2 className="text-xl font-bold text-gray-800 mb-6 text-left">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 min-[900px]:grid-cols-2 gap-6 justify-center">
          {/* Live Chat */}
          <div className="max-w-sm mx-auto w-full bg-white rounded-2xl p-6 border border-[bg-gray-50] shadow-sm flex flex-col items-center text-center justify-between hover:shadow-md transition">
            <div>
              <div className="flex flex-col items-center mb-3">
                <div className="p-3 bg-[#7c982d] rounded-full mb-2 flex items-center justify-center">
                  <MessageCircle className="text-[#fff] w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-800">
                  Live Chat
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4 max-w-xs">
                Need immediate assistance? Chat with our support team.
              </p>
            </div>
            <button className="w-full flex items-center justify-center gap-2 border border-[#7c982d] text-[#7c982d] hover:bg-[#7c982d] hover:text-white font-semibold py-2 rounded-lg transition text-sm">
              <MessageCircle className="w-4 h-4" />
              Start Chat
            </button>
          </div>

          {/* Email Support */}
          <div className="max-w-sm mx-auto w-full bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center justify-between hover:shadow-md transition">
            <div>
              <div className="flex flex-col items-center mb-3">
                <div className="p-3 bg-[#7c982d] rounded-full mb-2 flex items-center justify-center">
                  <Mail className="text-[#fff] w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-800">
                  Email Support
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4 max-w-xs">
                Have a detailed question? Send us an email and we'll get back to
                you.
              </p>
            </div>
            <button className="w-full flex items-center justify-center gap-2 border border-[#7c982d] text-[#7c982d] hover:bg-[#7c982d] hover:text-white font-semibold py-2 rounded-lg transition text-sm">
              <Mail className="w-4 h-4" />
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
