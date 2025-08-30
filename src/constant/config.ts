export const siteConfig = {
  title: 'Next.js + Tailwind CSS + TypeScript Starter',
  description:
    'A starter for Next.js, Tailwind CSS, and TypeScript with Absolute Import, Seo, Link component, pre-configured with Husky',
  /** Without additional '/' on the end, e.g. https://theodorusclarence.com */
  url: 'https://tsnext-tw.thcl.dev',
};

// Feature flags - easily toggleable functionality
export const featureFlags = {
  cart: false, // Set to true to enable cart functionality
  checkout: false, // Set to true to enable checkout process
  userAuth: false, // Set to true to enable user authentication
} as const;
