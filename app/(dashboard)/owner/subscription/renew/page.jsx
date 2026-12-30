"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Script from "next/script";

export default function RenewSubscriptionPage() {
  const router = useRouter();
  const [plan, setPlan] = useState("yearly");
  const [loading, setLoading] = useState(false);

  const plans = {
    monthly: { amount: 1000, label: "Monthly" },
    yearly: { amount: 10000, label: "Yearly", savings: 2000 },
  };

  const current = plans[plan];

  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payment/create-order`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();
      if (!data.success) {
        alert("Order create failed");
        setLoading(false);
        return;
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Onligro Salon",
        description: `${current.label} Subscription - ₹${current.amount}`,
        order_id: data.orderId,
        handler: async function (response) {
          const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payment/verify`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan,
            }),
          });

          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            alert("Payment successful! Subscription extended.");
            router.push("/owner/dashboard");
          } else {
            alert("Payment verification failed");
          }
        },
        theme: { color: "#4A148C" },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Renew Subscription</h1>
            <p className="text-gray-500 mt-1">Choose your plan</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setPlan("monthly")}
              className={`p-4 rounded-xl border-2 transition text-left ${
                plan === "monthly"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-blue-300"
              }`}
            >
              <p className="text-xs text-gray-500 font-medium">Monthly</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹1,000</p>
              <p className="text-xs text-gray-400 mt-1">per month</p>
            </button>

            <button
              onClick={() => setPlan("yearly")}
              className={`p-4 rounded-xl border-2 transition text-left relative ${
                plan === "yearly"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-blue-300"
              }`}
            >
              <div className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                SAVE ₹2,000
              </div>
              <p className="text-xs text-gray-500 font-medium">Yearly</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹10,000</p>
              <p className="text-xs text-gray-400 mt-1">per year</p>
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#4A148C] to-[#3A0F70] rounded-2xl p-6 text-white mb-6 shadow-lg">
            <p className="text-purple-100 text-sm mb-1">Amount to Pay</p>
            <p className="text-4xl font-bold">₹{current.amount.toLocaleString()}</p>
            <p className="text-purple-100 text-xs mt-2">
              {plan === "yearly" ? "Save ₹2,000 with annual plan" : "Monthly plan"}
            </p>
          </div>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg transition bg-gradient-to-r from-[#4A148C] to-[#3A0F70] hover:from-[#3A0F70] hover:to-[#2A0A50] disabled:opacity-50"
          >
            {loading ? "Processing..." : `💳 Pay ₹${current.amount.toLocaleString()} with Razorpay`}
          </button>

          <p className="text-center text-xs text-gray-400 mt-4">
            Secure payment via UPI, Card, Netbanking
          </p>
        </div>
      </div>
    </>
  );
}