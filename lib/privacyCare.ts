// Privacy Care for online stores: the three parts, the bundle and the Stripe links, in one place so the page, the homepage card and the tests agree.
// Prices are AUD, no GST charged. Links are the live Stripe payment links (privacy-monthly-care = the bundle, privacy-policy-map-rewrite = the one-off).
export const PRIVACY_CARE = {
  oneOff: 490,
  policyUpdates: 99,
  riskChecks: 49,
  bundle: 149,
  minMonths: 3,
  deliveryDays: 5,
  links: {
    bundle: "https://buy.stripe.com/3cI4gzbJPbC9dla0Hc1RD0H",
    mapRewrite: "https://buy.stripe.com/5kQdR96pv21zepe1Lg1RD0I",
  },
} as const;

export const PRIVACY_CARE_PARTS = [
  {
    n: 1,
    name: "Checkout and shopper data map, plus a policy rewrite",
    price: "AU$490 one-off",
    body: "We map what your store collects from shoppers, from the checkout form to analytics, email tools and payment apps, then rewrite your privacy policy so it says what actually happens.",
  },
  {
    n: 2,
    name: "Policy updates that follow your store",
    price: "AU$99 a month",
    body: "When you add an app, change a payment provider or start collecting something new, your policy is updated to match.",
  },
  {
    n: 3,
    name: "Change-triggered risk checks and Australian privacy law watch",
    price: "AU$49 a month",
    body: "A check runs when something about your store changes, and you get a plain note when Australian privacy law changes in a way that touches a store like yours.",
  },
] as const;
