export const metadata = {
  title: "Refund Policy - Onligro",
  description: "Refund and cancellation policy for Onligro salon management software.",
};

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Refund & Cancellation Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">1. Subscription Refunds</h2>
            <p>We offer a 7-day refund policy for new subscriptions. If you are not satisfied with the service within 7 days of payment, contact us at support@onligro.com for a full refund.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">2. Cancellation</h2>
            <p>You can cancel your subscription at any time from your dashboard. Cancellation will stop future billing, but refunds for the current billing period are subject to the 7-day policy above.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">3. How to Request a Refund</h2>
            <p>To request a refund, email us at support@onligro.com with your registered email and payment details. Refunds will be processed within 7-10 working days.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">4. Non-Refundable Cases</h2>
            <p>Refunds are not available for subscriptions that have been active for more than 7 days or if the account has been used extensively.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">5. Contact</h2>
            <p>For refund-related queries, contact us at rajaprofessional181261@gmail.com.</p>
          </section>
        </div>
      </div>
    </main>
  );
}