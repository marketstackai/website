// Pages that sold the retired consulting offer. Every one now lands on the home
// page. /audit/report is deliberately absent: past leads have emailed links to it.
const RETIRED_PATHS = [
  "/audit",
  "/audit/start",
  "/audit/dev",
  "/services",
  "/services/:slug(ai-receptionist|ai-conversational|lead-reactivation|reviews|quotes|booking-recovery|agentic-workflows|seo|websites|document-processing|geo)",
  "/home-services",
  "/real-estate",
  "/professional-services",
  "/e-commerce",
  "/tech-gtm",
  "/lenders",
  "/land-clearing",
  "/surveying",
  "/soil-science",
  "/manufactured-homes",
  "/builders",
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      ...RETIRED_PATHS.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
