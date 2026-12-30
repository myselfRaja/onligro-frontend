export const metadata = {
  title: "Terms & Conditions - Onligro",
  description: "Terms and conditions for using Onligro salon management software.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms & Conditions</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">1. Service Description</h2>
            <p>Onligro provides salon management software (SaaS) for salon owners to manage billing, appointments, customers, staff, and inventory.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">2. Subscription & Payment</h2>
            <p>Our service is available on a monthly (₹1,000) and yearly (₹10,000) subscription basis. Payments are processed securely via Razorpay. Subscription auto-renews unless cancelled.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">3. User Responsibilities</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">4. Data Privacy</h2>
            <p>We take your data privacy seriously. Your salon data is stored securely and not shared with third parties. See our Privacy Policy for details.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">5. Termination</h2>
            <p>We reserve the right to terminate accounts that violate these terms or engage in fraudulent activity.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">6. Contact</h2>
            <p>For any questions regarding these terms, contact us at rajaprofessional181261@gmail.com.</p>
          </section>
        </div>
      </div>
    </main>
  );
}