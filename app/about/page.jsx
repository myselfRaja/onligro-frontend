export const metadata = {
  title: "About Onligro",
  description:
    "Onligro is a time-saving salon management platform built for salon owners to manage billing, appointments, customers, and inventory.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            About <span className="text-indigo-600">Onligro</span>
          </h1>
          <div className="w-24 h-1.5 bg-indigo-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl md:text-2xl font-medium text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Simplifying salon management for modern salon owners
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-16 border border-gray-100">
          <div className="flex items-start mb-6">
            <div className="flex-shrink-0 p-3 bg-indigo-100 rounded-xl mr-4">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Onligro is a salon management platform built for salon owners to
                manage billing, appointments, customers, staff, and inventory — all
                in one place. We eliminate manual paperwork and streamline daily
                operations so salon owners can focus on what they do best.
              </p>
            </div>
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-3"></span>
              The Problem We Solve
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Many local salons still rely on manual registers, paper bills, and
              memory to track customers, dues, and appointments. This leads to lost
              records, missed follow-ups, and revenue leakage — especially for small
              salon owners who cannot afford expensive enterprise software.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-3"></span>
              Our Solution
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Onligro gives salon owners a simple, fast, and affordable digital
              system — billing, customer history, due tracking, staff management,
              and loyalty points. Designed to work for both tech-savvy and
              traditional users.
            </p>
          </div>
        </div>

        {/* Founder Section — SIRF EK */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            About the Founder
          </h2>

          <div className="max-w-md mx-auto">
            <div className="bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mb-6 shadow-md">
                  <span className="text-3xl font-bold text-white">AR</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Ahmad Raja</h3>
                <p className="text-lg font-medium text-indigo-600 mt-1">Founder</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <svg className="w-5 h-5 text-indigo-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  <span className="font-medium text-gray-800">Product & Vision</span>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Built Onligro from the ground up — designing, developing, and
                  maintaining the platform with a focus on real salon owners'
                  needs and everyday operations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Focus */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Our Current Focus
          </h2>

          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 md:p-10 text-white">
            <h3 className="text-2xl font-bold mb-6">Real-World Testing Phase</h3>
            <p className="text-lg mb-8 leading-relaxed">
              The platform is currently in active use by real salon owners. We are
              continuously learning from real usage patterns and refining the
              product based on direct feedback.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-2">01</div>
                <h4 className="font-bold text-lg mb-2">Simple Billing</h4>
                <p className="text-sm opacity-90">Fast bills with due, points, and wallet support</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-2">02</div>
                <h4 className="font-bold text-lg mb-2">Customer Tracking</h4>
                <p className="text-sm opacity-90">Full history, visits, dues, and loyalty</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-2">03</div>
                <h4 className="font-bold text-lg mb-2">Learn Before Scaling</h4>
                <p className="text-sm opacity-90">Understand real usage before expansion</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-10 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Join Us in Simplifying Salon Management
          </h3>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Whether you're a salon owner looking to streamline billing, manage
            customers, or track dues — Onligro is built with you in mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Back to Home
            </a>
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-indigo-600 font-medium rounded-xl border border-indigo-300 hover:bg-indigo-50 transition-colors duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}