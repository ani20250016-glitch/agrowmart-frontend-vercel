import React from "react";

export default function TermsAndConditions() {
  return (
    <section className="bg-[bg-gray-50] py-12 md:px-8 lg:px-24 text-gray-800">
      {/* ---------- Header ---------- */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-3">
          Terms & Conditions
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Welcome to{" "}
          <span className="font-semibold text-[#7c982d]">AgrowMerchant</span>.
          Please read these terms carefully before registering or using our
          platform. By accessing or listing products on AgrowMerchant, you agree
          to abide by these Terms and Conditions.
        </p>
      </div>

      {/* ---------- Main Content ---------- */}
      <div className="bg-white rounded-2xl shadow-md border border-[bg-gray-50] p-6 md:p-10 space-y-8 leading-relaxed">
        {/* 1. Acceptance */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            1. Acceptance of Terms
          </h2>
          <p>
            By registering as a merchant or using the services provided by
            <span className="font-medium"> AgrowMerchant</span>(
            <span className="font-medium">www.agrowmerchant.com</span>), you
            acknowledge that you have read, understood, and agreed to these
            Terms and Conditions, our Privacy Policy, and any additional
            policies issued by AgrowMerchant. If you do not agree, please
            discontinue using our platform.
          </p>
        </div>

        {/* 2. About AgrowMerchant */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            2. About AgrowMerchant
          </h2>
          <p>
            AgrowMerchant is an online agricultural marketplace platform that
            enables verified merchants to list, promote, and sell agricultural
            products such as fertilizers, seeds, equipment, and crop protection
            materials to buyers. AgrowMerchant acts as an intermediary
            facilitating transactions between merchants and customers but does
            not produce or own the products listed on the platform.
          </p>
        </div>

        {/* 3. Merchant Eligibility */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            3. Merchant Registration and Eligibility
          </h2>
          <p>
            To become a registered merchant on AgrowMerchant, you must provide
            accurate business details, including name, registration certificate
            (if applicable), GST information, contact details, and a valid
            payment method. AgrowMerchant reserves the right to approve or
            reject merchant applications at its discretion.
          </p>
        </div>

        {/* 4. Product Listings */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            4. Product Listings and Content
          </h2>
          <p>
            Merchants are solely responsible for the accuracy, legality, and
            authenticity of product listings, descriptions, and pricing.
            Misleading information, false advertising, or sale of prohibited
            agricultural products is strictly prohibited. AgrowMerchant reserves
            the right to remove or suspend listings that violate these terms or
            applicable agricultural regulations.
          </p>
        </div>

        {/* 5. Pricing, Payments, and Commissions */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            5. Pricing, Payments, and Commission
          </h2>
          <p>
            Merchants are responsible for setting their product prices.
            AgrowMerchant may charge a service commission on each successful
            order, as communicated during onboarding. Payments will be processed
            to the merchant’s registered bank account after deduction of
            applicable platform fees and taxes. Any disputes regarding payments
            must be reported within 7 working days of transaction completion.
          </p>
        </div>

        {/* 6. Shipping and Fulfillment */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            6. Shipping and Fulfillment
          </h2>
          <p>
            Merchants are responsible for packaging, shipping, and timely
            delivery of orders. If AgrowMerchant provides logistics support,
            merchants must comply with our delivery policies and schedules.
            Repeated delays, order cancellations, or customer complaints may
            result in account suspension.
          </p>
        </div>

        {/* 7. Returns and Refunds */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            7. Returns, Replacements & Refunds
          </h2>
          <p>
            Merchants must adhere to AgrowMerchant’s return and refund policy.
            Products that are damaged, expired, or not matching the listed
            description are eligible for return or refund as per AgrowMerchant’s
            quality standards. The merchant shall bear any associated costs in
            such cases.
          </p>
        </div>

        {/* 8. Merchant Conduct */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            8. Merchant Conduct and Compliance
          </h2>
          <p>
            Merchants agree to comply with all local agricultural,
            environmental, and commercial regulations. The use of AgrowMerchant
            must not involve illegal, unethical, or harmful practices. Merchants
            are expected to maintain professionalism and transparency with
            customers and the platform team.
          </p>
        </div>

        {/* 9. Intellectual Property */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            9. Intellectual Property Rights
          </h2>
          <p>
            Merchants retain ownership of their product content but grant
            AgrowMerchant a non-exclusive, royalty-free license to use,
            reproduce, and display such content for marketing or platform
            purposes. The AgrowMerchant logo, brand assets, and website design
            remain the exclusive property of AgrowMerchant.
          </p>
        </div>

        {/* 10. Account Suspension or Termination */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            10. Account Suspension or Termination
          </h2>
          <p>
            AgrowMerchant reserves the right to suspend or terminate merchant
            accounts for violations of these Terms, fraudulent activity, poor
            performance, or negative customer feedback. Suspended merchants may
            be restricted from reapplying unless explicitly approved by
            AgrowMerchant management.
          </p>
        </div>

        {/* 11. Limitation of Liability */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            11. Limitation of Liability
          </h2>
          <p>
            AgrowMerchant acts solely as an intermediary platform. We are not
            responsible for disputes between merchants and customers, nor for
            product defects or losses arising from misuse. AgrowMerchant shall
            not be held liable for indirect, incidental, or consequential
            damages of any kind.
          </p>
        </div>

        {/* 12. Modification of Terms */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            12. Modification of Terms
          </h2>
          <p>
            AgrowMerchant reserves the right to update or modify these Terms and
            Conditions at any time. Continued use of the platform following such
            changes constitutes acceptance of the revised terms.
          </p>
        </div>

        {/* 13. Contact Information */}
        <div>
          <h2 className="text-xl font-semibold text-[#7c982d] mb-2">
            13. Contact Us
          </h2>
          <p>
            For queries or support related to merchant accounts, payments, or
            policies, please reach out to our support team at{" "}
            <span className="font-medium text-[#7c982d]">
              contact@agrowmartindia.com
            </span>{" "}
            or contact us through the Help Center on our website.
          </p>
        </div>
      </div>
    </section>
  );
}
