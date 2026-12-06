// Stop Next.js sending anonymous build telemetry. Set here (not in a .env file) so it ships with the repo
// and changes nothing outside this folder.
process.env.NEXT_TELEMETRY_DISABLED = "1";

/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true, poweredByHeader: false };
export default nextConfig;
