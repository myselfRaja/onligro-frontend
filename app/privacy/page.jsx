export const metadata = {
  title: "Privacy Policy - Onligro",
  description: "Privacy policy for Onligro salon management software.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>We collect information you provide directly, such as your name, email, phone number, salon details, and customer records entered by you into the platform.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">2. How We Use Your Information</h2>
            <p>We use your information to provide and improve our services, process payments, communicate with you, and ensure the security of your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">3. Data Security</h2>
            <p>We implement industry-standard security measures to protect your data. Your salon data is stored securely and is not shared with third parties.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">4. Payment Information</h2>
            <p>Payment processing is handled by Razorpay. We do not store your card or bank details on our servers.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">5. Your Rights</h2>
            <p>You can request access to, correction of, or deletion of your personal data by contacting us at support@onligro.com.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">6. Contact</h2>
            <p>For privacy-related questions, contact us at rajaprofessional181261@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}