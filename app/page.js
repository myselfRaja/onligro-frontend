import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import FAQ from "./landing/components/FAQ";
import Features from "./landing/components/Features";
import Footer from "./landing/components/Footer";
import Hero from "./landing/components/Hero";
import HowItWorks from "./landing/components/HowItWorks,";
import Navbar from "./landing/components/Navbar";
import Pricing from "./landing/components/Pricing";
import Testimonials from "./landing/components/Testimonials";
import TrustedBy from "./landing/components/TrustedBy";

async function checkAuth() {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data.user || data.owner;
  } catch (err) {
    return null;
  }
}

export default async function Home() {
  const user = await checkAuth();

  // ✅ Staff → billing page
  if (user?.role === "staff") redirect("/owner/billing");

  // ✅ Owner → dashboard
  if (user?.role === "owner") redirect("/owner/dashboard");

  // ✅ Not logged in — landing page
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}