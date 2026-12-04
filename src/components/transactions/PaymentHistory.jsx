import React from "react";
import "./PaymentHistory.css";

// Razorpay-style payment data — Bank, UPI & customer details
const payments = [
  {
    id: "pay_QA72mX9kLpR3Ns",
    method: "upi",
    methodLabel: "UPI",
    methodIcon: "U",
    iconStyle: { background: "#e8f0ff", color: "#3b5bdb" },
    customerName: "Aarav Sharma",
    phone: "+91 98201 43670",
    detail: "aarav.sharma@okicici",
    date: "30 Jul 2026",
    time: "11:04 AM",
    status: "captured",
    amount: "+₹8,500.00",
  },
  {
    id: "pay_PZ61bW8jKqN2Mr",
    method: "netbanking",
    methodLabel: "Net Banking",
    methodIcon: "H",
    iconStyle: { background: "#e8f8ec", color: "#1a7f4b" },
    customerName: "Priya Mehta",
    phone: "+91 91234 56789",
    detail: "HDFC Bank · A/C ••4812",
    date: "29 Jul 2026",
    time: "03:22 PM",
    status: "captured",
    amount: "+₹24,000.00",
  },
  {
    id: "pay_OY50aV7iJpM1Lq",
    method: "upi",
    methodLabel: "UPI",
    methodIcon: "U",
    iconStyle: { background: "#e8f0ff", color: "#3b5bdb" },
    customerName: "Rohan Verma",
    phone: "+91 87654 32101",
    detail: "rohanv@paytm",
    date: "28 Jul 2026",
    time: "09:15 AM",
    status: "pending",
    amount: "+₹3,750.00",
  },
  {
    id: "pay_NX49zU6hIoL0Kp",
    method: "netbanking",
    methodLabel: "Net Banking",
    methodIcon: "S",
    iconStyle: { background: "#fff3e0", color: "#e65100" },
    customerName: "Sneha Pillai",
    phone: "+91 99887 76655",
    detail: "SBI Bank · A/C ••7234",
    date: "27 Jul 2026",
    time: "05:40 PM",
    status: "captured",
    amount: "+₹61,200.00",
  },
  {
    id: "pay_MW38yT5gHnK9Jo",
    method: "card",
    methodLabel: "Debit Card",
    methodIcon: "K",
    iconStyle: { background: "#fce4ec", color: "#c2185b" },
    customerName: "Karthik Rajan",
    phone: "+91 70012 34567",
    detail: "Kotak ••• 5571 · Visa",
    date: "26 Jul 2026",
    time: "12:55 PM",
    status: "captured",
    amount: "+₹15,999.00",
  },
  {
    id: "pay_LV27xS4fGmJ8In",
    method: "upi",
    methodLabel: "UPI",
    methodIcon: "U",
    iconStyle: { background: "#e8f0ff", color: "#3b5bdb" },
    customerName: "Anjali Nair",
    phone: "+91 81234 09876",
    detail: "anjali.nair@ybl",
    date: "25 Jul 2026",
    time: "10:10 AM",
    status: "failed",
    amount: "₹5,200.00",
  },
  {
    id: "pay_KU16wR3eFlI7Hm",
    method: "netbanking",
    methodLabel: "Net Banking",
    methodIcon: "A",
    iconStyle: { background: "#e3f2fd", color: "#1565c0" },
    customerName: "Vikram Desai",
    phone: "+91 94444 55566",
    detail: "Axis Bank · A/C ••0198",
    date: "24 Jul 2026",
    time: "08:30 AM",
    status: "captured",
    amount: "+₹42,500.00",
  },
  {
    id: "pay_JT05vQ2dEkH6Gl",
    method: "card",
    methodLabel: "Credit Card",
    methodIcon: "I",
    iconStyle: { background: "#f3e5f5", color: "#7b1fa2" },
    customerName: "Meena Krishnan",
    phone: "+91 76543 21098",
    detail: "ICICI ••• 9923 · MasterCard",
    date: "23 Jul 2026",
    time: "02:18 PM",
    status: "captured",
    amount: "+₹9,840.00",
  },
];

const statusConfig = {
  captured: { label: "Captured", cls: "completed" },
  pending: { label: "Pending", cls: "pending" },
  failed: { label: "Failed", cls: "failed" },
};

function PaymentHistory() {
  return (
    <div className="paymentCard">
      {/* Fixed header — stays put */}
      <div className="paymentHeader">
        <div className="headerLeft">
          <h2>Payment History</h2>
          <span className="poweredBy">via Razorpay</span>
        </div>
        <div className="buttons">
          <button className="exportBtn">Export CSV</button>
          <button className="transferBtn">New Transfer</button>
        </div>
      </div>

      {/* Scrollable table area */}
      <div className="tableWrapper">
        {/* Sticky column header inside scrollable area */}
        <div className="tableHeader">
          <span>CUSTOMER</span>
          <span>PAYMENT ID</span>
          <span>STATUS</span>
          <span>AMOUNT</span>
        </div>

        {/* Scrollable rows */}
        <div className="tableBody">
          {payments.map((p) => {
            const { label, cls } = statusConfig[p.status];
            return (
              <div className="tableRow" key={p.id}>
                {/* Customer column */}
                <div className="asset">
                  <div className="assetIcon" style={p.iconStyle}>
                    {p.methodIcon}
                  </div>
                  <div className="customerInfo">
                    <h4>{p.customerName}</h4>
                    <p className="phone">{p.phone}</p>
                    <p className="detail">{p.detail}</p>
                  </div>
                </div>

                {/* Payment ID + date */}
                <div className="payIdCol">
                  <h4 className="payId">{p.id}</h4>
                  <p>{p.date}</p>
                  <p className="timeText">{p.time}</p>
                </div>

                {/* Status */}
                <span className={cls}>{label}</span>

                {/* Amount */}
                <h4 className={`amount ${p.status === "failed" ? "amountFailed" : ""}`}>
                  {p.amount}
                </h4>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed footer — stays put */}
      <div className="viewAll">View All 1,248 Transactions</div>
    </div>
  );
}

export default PaymentHistory;