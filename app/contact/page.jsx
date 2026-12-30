export const metadata = {
  title: "Contact Us - Onligro",
  description: "Contact Onligro for support, sales, and general inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-500 mb-8">We're here to help. Reach out to us anytime.</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Email</h2>
            <p>rajaprofessional181261@gmail.com</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Phone / WhatsApp</h2>
            <p>+91 90384 59931</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Business Address</h2>
            <p>Onligro (MD Ahmad Raja)<br />Kolkata, West Bengal, India</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Support Hours</h2>
            <p>Monday to Saturday, 10:00 AM – 7:00 PM IST</p>
          </section>
        </div>
      </div>
    </main>
  );
}