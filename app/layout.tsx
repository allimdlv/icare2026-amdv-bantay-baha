import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bantay-Baha | Flood-Control Accountability and Readiness Monitor",
  description: "Offline province triage board: unspent LDRRMF money and flood-control works missing from the public registry.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
