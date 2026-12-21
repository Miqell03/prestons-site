import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { AddedPopup } from "@/components/AddedPopup";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider, type Pick } from "@/lib/cart";
import { getProducts, inCollection } from "@/lib/shop";
import { SITE } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz", "SOFT"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Preston's Candy & Ice Cream · Sweet Since 1946", template: "%s · Preston's Candy & Ice Cream" },
  description: "Handcrafted chocolates, traditional candies and ice cream from Burlingame, California, since 1946. Order online or visit our shop.",
};
export const viewport: Viewport = { themeColor: "#c61a21", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Store", "LocalBusiness"],
  name: SITE.name,
  telephone: "+1-650-344-3254",
  email: SITE.email,
  openingHours: SITE.openingHours,
  foundingDate: "1946",
  address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.zip, addressCountry: "US" },
  sameAs: [SITE.instagram, SITE.shop],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Suggestions for the cart and "Added to cart" pop-up: one-tap items, bestsellers first
  const products = await getProducts();
  const order = [...inCollection(products, "bestsellers"), ...inCollection(products, "gifts"), ...inCollection(products, "picks"), ...products];
  const picks: Pick[] = order
    .filter((p, i, a) => a.findIndex((x) => x.handle === p.handle) === i)
    .filter((p) => p.variants.length === 1 && p.available && p.handle !== "the-box-club")
    .slice(0, 24)
    .map((p) => ({ variantId: p.variants[0].id, handle: p.handle, title: p.title, variantTitle: "", price: p.variants[0].price, image: p.images[0] ?? "", type: p.type }));

  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <CartProvider picks={picks}>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <AddedPopup />
        </CartProvider>
      </body>
    </html>
  );
}
