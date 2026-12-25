import Hero from "../components/pages/free-track-preview/Hero";

export const metadata = {
  title: "Mixing & Mastering Preview · €15",
  alternates: {
    canonical: "https://www.slstudio.pro/free-track-preview",
    languages: {
      en: "https://www.slstudio.pro/free-track-preview",
      pl: "https://www.slstudio.pro/pl/darmowy-fragment",
      "x-default": "https://www.slstudio.pro/free-track-preview",
    },
  },
  description:
    "Send your track and receive a 30–60 second mixing or mastering preview for €15. Rough demos, phone recordings and stems are welcome. No obligation to book the full project.",
  keywords: [
    "mixing preview",
    "mastering preview",
    "track preview",
    "send your track for mixing",
    "mix demo",
    "mixing mastering Warsaw",
  ],
  openGraph: {
    title: "Mixing & Mastering Preview · €15 | SL Studio",
    description:
      "Send your track and hear a processed preview for €15 before you book the full job. No obligation to book the full project.",
    type: "website",
    url: "https://www.slstudio.pro/free-track-preview",
    images: [
      {
        url: "https://www.slstudio.pro/images/Serhii-Lazariev-02.webp",
        alt: "Track preview from SL Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mixing & Mastering Preview · €15 | SL Studio",
    description:
      "Hear a 30–60 second processed preview of your own track for €15 before deciding anything.",
    images: ["https://www.slstudio.pro/images/Serhii-Lazariev-02.webp"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Mixing and Mastering Preview · €15",
  description:
    "A 30–60 second processed preview of the client's own track for €15, including an honest assessment and exact quote for the full job.",
  url: "https://www.slstudio.pro/free-track-preview",
  serviceType: "Audio mixing and mastering preview",
  areaServed: ["Warsaw", "Poland", "Worldwide"],
  offers: {
    "@type": "Offer",
    price: "15",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
  },
  provider: {
    "@type": "ProfessionalService",
    name: "SL Studio",
    url: "https://www.slstudio.pro/",
    email: "serhii@slstudio.pro",
    founder: {
      "@type": "Person",
      name: "Serhii Lazariev",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Warsaw",
      addressCountry: "PL",
    },
  },
};


export default function FreeTrackPreviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Hero />
    </>
  );
}
