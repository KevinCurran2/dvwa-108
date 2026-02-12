import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-10-28.acacia",
  typescript: true,
});

export const PLANS = {
  BASIC: {
    name: "Basic",
    priceId: process.env.STRIPE_PRICE_ID_BASIC || "",
    price: 9.99,
    features: [
      "10 scans per month",
      "Track up to 100 mentions",
      "Email removal templates",
      "Basic dashboard",
    ],
  },
  PRO: {
    name: "Pro",
    priceId: process.env.STRIPE_PRICE_ID_PRO || "",
    price: 29.99,
    features: [
      "Unlimited scans",
      "Unlimited mention tracking",
      "Automated removal requests",
      "Priority support",
      "GDPR & CCPA templates",
      "Google delisting requests",
    ],
  },
};
