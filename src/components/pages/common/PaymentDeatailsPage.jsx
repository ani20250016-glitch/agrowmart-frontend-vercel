import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

const initialWalletData = [
  { title: "Available Balance", amount: 1250.0 },
  { title: "Pending Balance", amount: 350.0 },
  { title: "Recent Earnings", amount: 2100.0 },
];

const initialTransactionHistory = [
  {
    date: "2024-07-20",
    type: "Credit",
    description: "Order #12345",
    amount: 150.0,
    status: "Completed",
  },
  {
    date: "2024-07-19",
    type: "Debit",
    description: "Withdrawal",
    amount: 100.0,
    status: "Completed",
  },
  {
    date: "2024-07-18",
    type: "Credit",
    description: "Order #67890",
    amount: 200.0,
    status: "Completed",
  },
  {
    date: "2024-07-17",
    type: "Credit",
    description: "Order #11223",
    amount: 100.0,
    status: "Completed",
  },
  {
    date: "2024-07-16",
    type: "Credit",
    description: "Order #44556",
    amount: 120.0,
    status: "Completed",
  },
];

const initialWithdrawalStatus = [
  {
    date: "2024-07-19",
    amount: 100.0,
    status: "Completed",
    method: "Bank Account",
  },
  {
    date: "2024-07-10",
    amount: 200.0,
    status: "Completed",
    method: "Bank Account",
  },
  {
    date: "2024-06-25",
    amount: 150.0,
    status: "Completed",
    method: "Bank Account",
  },
];

const PaymentsInformation = () => {
  const [walletData, setWalletData] = useState(initialWalletData);
  const [transactionHistory, setTransactionHistory] = useState(
    initialTransactionHistory
  );
  const [withdrawalStatus, setWithdrawalStatus] = useState(
    initialWithdrawalStatus
  );

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [message, setMessage] = useState("");

  const withdrawSectionRef = useRef(null);
  const amountInputRef = useRef(null);

  const showMessage = (msg, color) => {
    setMessage({ text: msg, color });
    setTimeout(() => setMessage(""), 2500);
  };

  const handleWithdrawScroll = () => {
    withdrawSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => amountInputRef.current?.focus(), 500);
  };

  const handleWithdrawalRequest = () => {
    const amount = parseFloat(withdrawAmount);

    if (!amount || amount <= 0) {
      return showMessage("Enter a valid withdrawal amount!", "red");
    }
    if (!paymentMethod) {
      return showMessage("Please select a payment method!", "red");
    }
    if (amount > walletData[0].amount) {
      return showMessage("Insufficient Balance!", "red");
    }

    const updatedWallet = [...walletData];
    updatedWallet[0].amount -= amount;
    setWalletData(updatedWallet);

    const newTransaction = {
      date: new Date().toISOString().split("T")[0],
      type: "Debit",
      description: "Withdrawal",
      amount: amount,
      status: "Pending",
    };
    setTransactionHistory([newTransaction, ...transactionHistory]);

    const newWithdraw = {
      date: new Date().toISOString().split("T")[0],
      amount: amount,
      status: "Pending",
      method:
        paymentMethod === "bank" ? "Bank Account" : paymentMethod.toUpperCase(),
    };
    setWithdrawalStatus([newWithdraw, ...withdrawalStatus]);

    setWithdrawAmount("");
    setPaymentMethod("");

    // Processing message
    showMessage("Withdrawal request submitted! Processing...", "green");

    // Simulate payment approval
    setTimeout(() => {
      setWithdrawalStatus((prev) => {
        const updated = [...prev];
        updated[0].status = "Completed";
        return updated;
      });

      setTransactionHistory((prev) => {
        const updated = [...prev];
        updated[0].status = "Completed";
        return updated;
      });

      showMessage("Withdrawal approved successfully!", "green");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {message?.text && (
          <div
            className={`mb-4 p-3 rounded-md text-white`}
            style={{ backgroundColor: message.color }}
          >
            {message.text}
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Payments</h1>
        <p className="text-gray-600 mb-8">
          Manage your earnings, payments, and withdrawals
        </p>

        {/* Wallet Overview */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">
            Wallet / Balance Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {walletData.map((wallet, idx) => (
              <div
                key={idx}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <p className="text-sm text-gray-500 mb-2">{wallet.title}</p>
                <p className="text-2xl font-bold">
                  ${wallet.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleWithdrawScroll}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Withdraw Now
            </button>
          </div>
        </section>

        {/* Transaction History */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
          <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full table-auto text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-gray-600">Date</th>
                    <th className="p-3 text-gray-600">Type</th>
                    <th className="p-3 text-gray-600">Description</th>
                    <th className="p-3 text-gray-600">Amount</th>
                    <th className="p-3 text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionHistory.map((trx, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-100">
                      <td className="p-3 text-gray-600">{trx.date}</td>
                      <td className="p-3">{trx.type}</td>
                      <td className="p-3 text-gray-600">{trx.description}</td>
                      <td className="p-3 font-medium">
                        ${trx.amount.toFixed(2)}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            trx.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {trx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Withdraw Section */}
        <section ref={withdrawSectionRef} className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Withdrawal Section</h2>

          <div className="max-w-md space-y-4">
            <div>
              <label className="block text-sm mb-1">Amount to Withdraw</label>
              <input
                ref={amountInputRef}
                type="number"
                placeholder="Enter amount"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="border w-full p-2 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="border w-full p-2 rounded-md"
              >
                <option value="">Select method</option>
                <option value="bank">Bank Account</option>
                <option value="paypal">PayPal</option>
                <option value="stripe">Stripe</option>
              </select>
            </div>

            <button
              onClick={handleWithdrawalRequest}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Request Withdrawal
            </button>
          </div>
        </section>

        {/* Withdrawal Status */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Withdrawal Status</h2>
          <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full table-auto text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-gray-600">Date</th>
                    <th className="p-3 text-gray-600">Amount</th>
                    <th className="p-3 text-gray-600">Status</th>
                    <th className="p-3 text-gray-600">Payment Method</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawalStatus.map((w, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-100">
                      <td className="p-3 text-gray-600">{w.date}</td>
                      <td className="p-3 font-medium">
                        ${w.amount.toFixed(2)}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            w.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {w.status}
                        </span>
                      </td>
                      <td className="p-3">{w.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PaymentsInformation;
