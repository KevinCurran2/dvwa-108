import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-brand-700">CleanSlate</h1>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-5xl font-bold tracking-tight text-gray-900">
          Take Control of Your
          <span className="text-brand-600"> Digital Footprint</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          CleanSlate finds mentions of you across the internet and helps you
          remove them. Protect your privacy with automated GDPR and CCPA
          removal requests.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-lg bg-brand-600 px-8 py-3 text-lg font-semibold text-white hover:bg-brand-700"
          >
            Start Free Scan
          </Link>
          <Link
            href="#pricing"
            className="rounded-lg border border-gray-300 px-8 py-3 text-lg font-semibold text-gray-700 hover:bg-gray-50"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="text-center text-3xl font-bold text-gray-900">
            How It Works
          </h3>
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Scan",
                description:
                  "Enter your name and we search across the web to find every mention of you.",
              },
              {
                step: "2",
                title: "Review",
                description:
                  "See all discovered mentions in your dashboard. Choose which ones to remove.",
              },
              {
                step: "3",
                title: "Remove",
                description:
                  "We send legal removal requests (GDPR/CCPA) and track them to completion.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700">
                  {item.step}
                </div>
                <h4 className="mt-4 text-xl font-semibold">{item.title}</h4>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="text-center text-3xl font-bold text-gray-900">
            Simple Pricing
          </h3>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                features: [
                  "1 scan per month",
                  "Track up to 10 mentions",
                  "Manual removal guides",
                ],
                cta: "Get Started",
                highlighted: false,
              },
              {
                name: "Basic",
                price: "$9.99",
                period: "/month",
                features: [
                  "10 scans per month",
                  "Track up to 100 mentions",
                  "Email removal templates",
                  "Basic dashboard",
                ],
                cta: "Start Basic",
                highlighted: false,
              },
              {
                name: "Pro",
                price: "$29.99",
                period: "/month",
                features: [
                  "Unlimited scans",
                  "Unlimited mention tracking",
                  "Automated removal requests",
                  "Priority support",
                  "GDPR & CCPA templates",
                  "Google delisting requests",
                ],
                cta: "Go Pro",
                highlighted: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 ${
                  plan.highlighted
                    ? "border-brand-600 bg-brand-50 shadow-lg"
                    : "border-gray-200 bg-white"
                }`}
              >
                <h4 className="text-lg font-semibold">{plan.name}</h4>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-brand-600">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`mt-8 block rounded-lg py-3 text-center font-semibold ${
                    plan.highlighted
                      ? "bg-brand-600 text-white hover:bg-brand-700"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} CleanSlate. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <Link href="#" className="hover:text-gray-900">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-900">Terms of Service</Link>
            <Link href="#" className="hover:text-gray-900">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
