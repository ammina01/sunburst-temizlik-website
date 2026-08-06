import "./globals.css";

export const metadata = {
  title: "Sunburst Temizlik | Cleaning & Garden Services in Northern Cyprus",
  description: "Professional indoor cleaning and outdoor garden maintenance services across Northern Cyprus. Contact Sunburst Temizlik for a personalised quote.",
  keywords: ["Northern Cyprus cleaning", "KKTC cleaning services", "house cleaning Cyprus", "garden maintenance KKTC", "Girne cleaning", "Lefkoşa cleaning"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Sunburst Temizlik | Home & Garden Care Across KKTC",
    description: "Professional cleaning and garden maintenance for homes and properties across Northern Cyprus.",
    type: "website",
    locale: "en_CY"
  }
};

export default function RootLayout({ children }) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Sunburst Temizlik",
    description: "Professional cleaning and garden maintenance services across Northern Cyprus.",
    telephone: "+905338639693",
    areaServed: ["Lefkoşa", "Girne", "Gazimağusa", "İskele", "Güzelyurt", "Lefke"],
    sameAs: [
      "https://instagram.com/sunburst.ltd1",
      "https://facebook.com/search/top?q=Sunburst%20Trading"
    ]
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        {children}
      </body>
    </html>
  );
}
