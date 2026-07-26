import "./globals.css";

export const metadata = {
  title: "Sunburst Temizlik | Cleaning & Garden Services in Northern Cyprus",
  description: "Professional indoor cleaning and outdoor garden maintenance services across Northern Cyprus. Contact Sunburst Temizlik for a personalized quote.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
