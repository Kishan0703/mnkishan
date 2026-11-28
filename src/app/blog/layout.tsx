import type { Metadata } from "next";

const blogUrl = "https://www.kishanmn.dev/blog";
const blogTitle = "Blog";
const blogDescription =
  "Field notes by Kishan MN on AI-assisted development, distributed systems, CI/CD, machine learning, and building production software.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogUrl,
  },
  openGraph: {
    title: `${blogTitle} | Kishan MN`,
    description: blogDescription,
    url: blogUrl,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${blogTitle} | Kishan MN`,
    description: blogDescription,
  },
};

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
