"use client";

// ** import components
import CookieBanner from "@/components/cookie-banner";
import GoogleAnalytics from "@/components/google-analytics";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold text-center">Cookie Consent</h1>
      <GoogleAnalytics GA_MEASUREMENT_ID="G-CGSCXEL2WQ" />
      <CookieBanner />
    </main>
  );
}
