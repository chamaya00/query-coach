import type { Metadata } from "next";
import "./globals.css";

const title = "Level Up SQL - AI SQL Coaching";
const description =
  "Level up your SQL expertise with practice questions and personalized feedback from an AI SQL coaching agent";

// Link previews (LinkedIn, Slack, iMessage, X) need absolute URLs, so
// metadataBase turns app/opengraph-image.png into
// https://levelupsql.com/opengraph-image.png in the og:image tag.
export const metadata: Metadata = {
  metadataBase: new URL("https://levelupsql.com"),
  title,
  description,
  authors: [{ name: "Charles Amaya", url: "https://www.linkedin.com/in/charlesamaya" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Level Up SQL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
