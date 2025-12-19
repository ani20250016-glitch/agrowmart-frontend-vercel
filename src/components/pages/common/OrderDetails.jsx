//src/pages/OrderDetails.jsx

import React, { useRef } from "react";
import { CheckCircle, Truck, Package, Printer, RefreshCw } from "lucide-react";
import strawberry from "../../../assets/tomato.png";
import avacados from "../../../assets/tomato.png";
import tomatos from "../../../assets/tomato.png";

const OrderDetails = () => {
  const printRef = useRef();

  const handlePrint = () => {
    const originalContents = document.body.innerHTML;
    const printContents = printRef.current.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  const handleStatusRefresh = () => {
    window.location.reload();
  };

  return (
    <div
      className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-10 lg:p-12"
      ref={printRef}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 break-words">
            Order #AGW-12345
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Order placed on: August 12, 2024
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
            Processing
          </button>

          <button
            onClick={handleStatusRefresh}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-xs sm:text-sm"
          >
            <RefreshCw size={16} /> Update Status
          </button>

          {/* <button className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-xs sm:text-sm">
            <Printer size={16} /> Print Invoice
          </button> */}
          <button
            onClick={handlePrint}
            className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-xs sm:text-sm"
          >
            <Printer size={16} /> Print Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Section */}
        <div className="md:col-span-1 space-y-6">
          {/* Customer Details */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
              Customer Details
            </h2>
            <p className="text-green-600 font-medium text-sm sm:text-base">
              Jane Doe
            </p>
            <p className="text-gray-600 text-xs sm:text-sm">
              jane.doe@example.com
            </p>
            <p className="text-gray-600 text-xs sm:text-sm">
              +1 (555) 123-4567
            </p>
          </div>

          {/* Shipping Info */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
              Shipping Information
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm break-words">
              123 Green Valley Rd, Farmville, CA 90210
            </p>
            <p className="text-gray-800 text-xs sm:text-sm mt-2">
              <span className="font-medium">Delivery Method:</span> Standard
              Ground Shipping
            </p>
            <p className="text-gray-800 text-xs sm:text-sm">
              <span className="font-medium">Estimated Delivery:</span> August
              18, 2024
            </p>
          </div>

          {/* Payment Info */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
              Payment Details
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              Credit Card ending in 1234
            </p>
            <p className="text-gray-600 text-xs sm:text-sm">
              <span className="font-medium">Billing Address:</span> Same as
              shipping address
            </p>
            <p className="mt-2">
              <span className="text-green-700 bg-green-100 px-2 py-1 rounded-full text-xs sm:text-sm font-medium">
                Paid
              </span>
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="md:col-span-2 space-y-6">
          {/* Order Items */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
              Order Items (3)
            </h2>

            <div className="divide-y divide-gray-100">
              {/* Item 1 */}
              <OrderItem
                image={avacados}
                title="Organic Hass Avocados"
                sku="AV-HSS-01"
                qty="4"
                price="2.50"
                total="10.00"
              />

              {/* Item 2 */}
              <OrderItem
                image={strawberry}
                title="Fresh Strawberries (1lb)"
                sku="STB-FR-05"
                qty="2"
                price="5.00"
                total="10.00"
              />

              {/* Item 3 */}
              <OrderItem
                image={tomatos}
                title="Heirloom Tomatoes"
                sku="TOM-HR-12"
                qty="5"
                price="3.00"
                total="15.00"
              />
            </div>

            {/* Totals */}
            <div className="mt-4 border-t border-gray-100 pt-3 text-right text-xs sm:text-sm text-gray-700">
              <p>Subtotal: $35.00</p>
              <p>Shipping: $5.00</p>
              <p>Taxes (8%): $2.80</p>
              <p className="font-semibold text-gray-900 text-sm sm:text-base mt-2">
                Total: $42.80
              </p>
            </div>
          </div>

          {/* Order Status */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
              Order Status
            </h2>
            <div className="flex items-center w-full gap-4 sm:justify-between">
              <StatusStep
                icon={<CheckCircle className="text-green-600" size={20} />}
                label="Order Placed"
                date="Aug 12"
              />

              <Connector active />

              <StatusStep
                icon={<Package className="text-yellow-500" size={20} />}
                label="Processing"
                date="Aug 12"
              />

              <Connector />

              <StatusStep
                icon={<Truck className="text-gray-400" size={20} />}
                label="Shipped"
              />

              <Connector />

              <StatusStep
                icon={<CheckCircle className="text-gray-400" size={20} />}
                label="Delivered"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderItem = ({ image, title, sku, qty, price, total }) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 gap-3">
    <div className="flex items-center gap-3 w-full sm:w-auto">
      <img
        src={image}
        alt={title}
        className="w-12 h-12 rounded-md object-cover"
      />
      <div>
        <p className="font-medium text-gray-800 text-sm sm:text-base">
          {title}
        </p>
        <p className="text-gray-500 text-xs sm:text-sm">SKU: {sku}</p>
      </div>
    </div>

    <div className="text-right text-xs sm:text-sm w-full sm:w-auto">
      <p className="text-gray-700">
        ${price} × {qty}
      </p>
      <p className="font-medium text-gray-900">${total}</p>
    </div>
  </div>
);

const StatusStep = ({ icon, label, date }) => (
  <div className="flex flex-col items-center text-center">
    <div className="flex items-center gap-2">{icon}</div>
    <p className="text-gray-700 text-xs sm:text-sm">{label}</p>
    {date && <p className="text-[10px] text-gray-500 mt-1">{date}</p>}
  </div>
);

const Connector = ({ active }) => (
  <div
    className={`hidden sm:block flex-1 border-t-2 mx-2 ${
      active ? "border-green-500" : "border-gray-200"
    }`}
  ></div>
);

export default OrderDetails;
