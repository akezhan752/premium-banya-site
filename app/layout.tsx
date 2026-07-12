import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const title = "Премиум — банный комплекс в Астане";
  const description = "Бани на дровах, хамам, бассейн, караоке и бильярд. Круглосуточно, Астана, ул. Айнакол, 20.";

  return {
    title,
    description,
    metadataBase: base,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "ru_KZ",
      images: [{ url: new URL("/og.png", base).toString(), width: 1734, height: 907, alt: "Премиум — банный комплекс в Астане" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og.png", base).toString()],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
