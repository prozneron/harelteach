import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "הראל מזור: מורה פרטי למתמטיקה ומדעים",
  description:
    "הראל מזור — מורה פרטי למתמטיקה ומדעים. שיעורים לכיתות א-ח, כולל שיעור העשרה במתמטיקה, מדעים וביולוגיה.",
  icons: {
    icon: asset("/logo.svg"),
    apple: asset("/logo.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
