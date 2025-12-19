import React, { useState } from 'react';
import { 
  Wallet, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Download, 
  CreditCard, 
  Building2, 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  IndianRupee 
} from 'lucide-react';

export default function Payments() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('bank');

  // Payment statistics
  const stats = {
    totalEarnings: 245680,
    availableBalance: 45250,
    pendingWithdrawals: 15000,
    thisMonth: 68450
  };

  // Recent payments data
  const [payments, setPayments] = useState([
    {
      id: 'PAY-001',
      date: '2025-11-28',
      patient: 'Max (Golden Retriever)',
      service: 'General Checkup',
      amount: 1500,
      status: 'completed',
      paymentMethod: 'Card'
    },
    {
      id: 'PAY-002',
      date: '2025-11-28',
      patient: 'Bella (Persian Cat)',
      service: 'Vaccination',
      amount: 2200,
      status: 'completed',
      paymentMethod: 'UPI'
    },
    {
      id: 'PAY-003',
      date: '2025-11-27',
      patient: 'Charlie (Labrador)',
      service: 'Surgery Consultation',
      amount: 3500,
      status: 'pending',
      paymentMethod: 'Card'
    },
    {
      id: 'PAY-004',
      date: '2025-11-27',
      patient: 'Luna (Beagle)',
      service: 'Dental Cleaning',
      amount: 2800,
      status: 'completed',
      paymentMethod: 'Cash'
    },
    {
      id: 'PAY-005',
      date: '2025-11-26',
      patient: 'Rocky (German Shepherd)',
      service: 'Follow-up Visit',
      amount: 1200,
      status: 'completed',
      paymentMethod: 'Card'
    },
    {
      id: 'PAY-006',
      date: '2025-11-26',
      patient: 'Whiskers (Siamese Cat)',
      service: 'Emergency Care',
      amount: 5500,
      status: 'failed',
      paymentMethod: 'Card'
    },
    {
      id: 'PAY-007',
      date: '2025-11-25',
      patient: 'Milo (Pug)',
      service: 'Prescription Refill',
      amount: 800,
      status: 'completed',
      paymentMethod: 'UPI'
    },
    {
      id: 'PAY-008',
      date: '2025-11-25',
      patient: 'Oliver (Maine Coon)',
      service: 'Vaccination',
      amount: 2200,
      status: 'completed',
      paymentMethod: 'Card'
    }
  ]);

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const amount = parseFloat(withdrawAmount);
    if (amount > stats.availableBalance) {
      alert('Insufficient balance');
      return;
    }

    // Process withdrawal
    console.log(`Withdrawing ₹${amount} via ${payoutMethod}`);
    
    // In a real app, update stats via API here
    stats.availableBalance -= amount;
    stats.pendingWithdrawals += amount;

    // Add notification (simulated)
    alert(`Withdrawal request of ₹${amount.toLocaleString('en-IN')} submitted successfully! You'll receive it within 2-3 business days.`);

    // Reset form and close modal
    setWithdrawAmount('');
    setPayoutMethod('bank');
    setShowWithdrawModal(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'failed':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
     
      <div className="flex-1">
        
        
        <div className="p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl text-gray-900 mb-2">Payments</h1>
                <p className="text-gray-600">Manage your earnings and withdrawals</p>
              </div>
              <button
                onClick={() => setShowWithdrawModal(true)}
                className="px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition flex items-center justify-center gap-2"
              >
                <Wallet className="w-5 h-5" />
                <span>Withdraw Funds</span>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Earnings */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">₹{stats.totalEarnings.toLocaleString('en-IN')}</div>
              <div className="text-gray-600">Total Earnings</div>
              <div className="text-green-600 mt-2">+12% this month</div>
            </div>

            {/* Available Balance */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#7c982d] rounded-lg flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">₹{stats.availableBalance.toLocaleString('en-IN')}</div>
              <div className="text-gray-600">Available Balance</div>
              <div className="text-[#7c982d] mt-2">Ready to withdraw</div>
            </div>

            {/* Pending Withdrawals */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">₹{stats.pendingWithdrawals.toLocaleString('en-IN')}</div>
              <div className="text-gray-600">Pending Withdrawals</div>
              <div className="text-red-500 mt-2">Processing</div>
            </div>

            {/* This Month */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">₹{stats.thisMonth.toLocaleString('en-IN')}</div>
              <div className="text-gray-600">This Month</div>
              <div className="text-blue-600 mt-2">28 transactions</div>
            </div>
          </div>

          {/* Recent Payments Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-wrap md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl text-gray-900">Recent Payments</h2>
                  <p className="text-gray-600 mt-1">Track all your payment transactions</p>
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  <span>Export</span>
                </button>
              </div>
            </div>

          

            {/*Cards */}
            <div className=" p-4 space-y-4">
              {payments.map((payment) => (
                <div key={payment.id} className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900">{payment.id}</span>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full capitalize text-xs ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      {payment.status}
                    </span>
                  </div>
                  <div>
                    <div className="text-gray-900">{payment.patient}</div>
                    <div className="text-gray-600">{payment.service}</div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-gray-500">Amount</div>
                      <div className="text-gray-900">₹{payment.amount.toLocaleString('en-IN')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-gray-500">Date</div>
                      <div className="text-gray-600">
                        {new Date(payment.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-gray-900">Withdraw Funds</h3>
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <XCircle className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <div className="mb-6">
              <div className="bg-[#7c982d]/10 rounded-lg p-4 mb-6">
                <div className="text-gray-600 mb-1">Available Balance</div>
                <div className="text-3xl text-gray-900">₹{stats.availableBalance.toLocaleString('en-IN')}</div>
              </div>

              {/* Amount Input */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Withdrawal Amount</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <IndianRupee className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7c982d]"
                  />
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => setWithdrawAmount('5000')}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                  >
                    ₹5,000
                  </button>
                  <button
                    onClick={() => setWithdrawAmount('10000')}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                  >
                    ₹10,000
                  </button>
                  <button
                    onClick={() => setWithdrawAmount(stats.availableBalance.toString())}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                  >
                    All
                  </button>
                </div>
              </div>

              {/* Payout Method */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-3">Payout Method</label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#7c982d] transition">
                    <input
                      type="radio"
                      name="payoutMethod"
                      value="bank"
                      checked={payoutMethod === 'bank'}
                      onChange={(e) => setPayoutMethod(e.target.value)}
                      className="text-[#7c982d] focus:ring-[#7c982d]"
                    />
                    <Building2 className="w-6 h-6 text-gray-600" />
                    <div className="flex-1">
                      <div className="text-gray-900">Bank Transfer</div>
                      <div className="text-gray-500">2-3 business days</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#7c982d] transition">
                    <input
                      type="radio"
                      name="payoutMethod"
                      value="upi"
                      checked={payoutMethod === 'upi'}
                      onChange={(e) => setPayoutMethod(e.target.value)}
                      className="text-[#7c982d] focus:ring-[#7c982d]"
                    />
                    <CreditCard className="w-6 h-6 text-gray-600" />
                    <div className="flex-1">
                      <div className="text-gray-900">UPI</div>
                      <div className="text-gray-500">Instant transfer</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleWithdraw}
                className="flex-1 px-6 py-3 bg-[#7c982d] text-white rounded-lg hover:bg-[#b2d138] transition"
              >
                Confirm Withdrawal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}