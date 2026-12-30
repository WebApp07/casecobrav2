/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["utfs.io"],
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/shipping-policy", destination: "/shipping", permanent: true },
      { source: "/shipping-returns", destination: "/shipping", permanent: true },
      { source: "/return-policy", destination: "/refund-policy", permanent: true },
      { source: "/returns", destination: "/refund-policy", permanent: true },
      { source: "/refund", destination: "/refund-policy", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
    ];
  },
};

export default nextConfig;
