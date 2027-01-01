"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, CreditCard, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function SubscriptionPage() {
  const router = useRouter();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/owner/subscription-status`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStatus(data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!status) {
    return (
      <div className="p-6">
        <p className="text-gray-500">Unable to load subscription status</p>
      </div>
    );
  }

  const daysLeft = status.daysLeft ?? 0;
  const isExpired = status.status === "expired";
  const isActive = daysLeft > 0;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Subscription</h1>
      <p className="text-gray-500 mb-8">Manage your Onligro subscription</p>

      {/* Status Card */}
      <div
        className={`rounded-2xl p-6 mb-6 ${
          isExpired
            ? "bg-red-50 border-2 border-red-200"
            : daysLeft <= 7
            ? "bg-orange-50 border-2 border-orange-200"
            : "bg-green-50 border-2 border-green-200"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                isExpired
                  ? "bg-red-100"
                  : daysLeft <= 7
                  ? "bg-orange-100"
                  : "bg-green-100"
              }`}
            >
              {isExpired ? (
                <AlertCircle className="w-7 h-7 text-red-600" />
              ) : (
                <CheckCircle className="w-7 h-7 text-green-600" />
              )}
            </div>
            <div>
              <p
                className={`text-sm font-medium ${
                  isExpired
                    ? "text-red-600"
                    : daysLeft <= 7
                    ? "text-orange-600"
                    : "text-green-600"
                }`}
              >
                {isExpired ? "Expired" : "Active"}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {isExpired
                  ? "Subscription expired"
                  : `${daysLeft} day${daysLeft !== 1 ? "s" : ""} remaining`}
              </p>
              {status.subscriptionEndDate && (
                <p className="text-sm text-gray-500 mt-1">
                  Expires on:{" "}
                  {new Date(status.subscriptionEndDate).toLocaleDateString(
                    "en-IN",
                    { day: "numeric", month: "long", year: "numeric" }
                  )}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {isActive && (
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  daysLeft <= 7 ? "bg-orange-500" : "bg-green-500"
                }`}
                style={{
                  width: `${Math.min(100, (daysLeft / 30) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Plan Details */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <CreditCard className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-sm text-gray-500">Current Plan</p>
          <p className="text-lg font-bold text-gray-900 mt-1">
            {isExpired ? "None" : "Active Subscription"}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-sm text-gray-500">Days Remaining</p>
          <p className="text-lg font-bold text-gray-900 mt-1">
            {isExpired ? "0" : daysLeft}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
            <Calendar className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-sm text-gray-500">Expiry Date</p>
          <p className="text-lg font-bold text-gray-900 mt-1">
            {status.subscriptionEndDate
              ? new Date(status.subscriptionEndDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "N/A"}
          </p>
        </div>
      </div>

      {/* Advance Payment Note */}
      {isActive && daysLeft <= 7 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>💡 Tip:</strong> You can pay now to extend your subscription.
            Your new plan will automatically start after your current subscription expires.
          </p>
        </div>
      )}

      {/* Renew Button */}
      <button
        onClick={() => router.push("/owner/subscription/renew")}
        className="w-full py-4 bg-gradient-to-r from-[#4A148C] to-[#3A0F70] text-white rounded-xl font-bold text-lg shadow-lg hover:from-[#3A0F70] hover:to-[#2A0A50] transition"
      >
        {isExpired ? "🔄 Renew Subscription" : "⚡ Extend Subscription"}
      </button>

      <p className="text-center text-sm text-gray-400 mt-4">
        Advance payment is stacked — your new plan starts after the current one ends.
      </p>
    </div>
  );
}