import type { Metadata } from "next";
import "./globals.css";
import { NavigationShell } from "@/components/NavigationShell";

export const metadata: Metadata = {
  title: "Phenomenology Research Atlas | Merleau-Ponty & Symbolic Efficacy",
  description:
    "Digital humanities research platform investigating the efficacy of religious symbols through Maurice Merleau-Ponty's phenomenology of embodiment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <NavigationShell>{children}</NavigationShell>
      </body>
    </html>
  );
}
