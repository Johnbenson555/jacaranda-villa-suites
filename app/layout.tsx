import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400","500","600","700"], style: ["normal","italic"], variable: "--font-cormorant" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-jakarta" });
export const metadata: Metadata = { title: "Jacaranda Villa & Suites | Quiet Luxury Stays in Benin City", description: "Boutique serviced villas and garden suites off Auchi Road, Benin City." };
export default function RootLayout({ children }: LayoutProps<"/">) { return (<html lang="en" className={[cormorant.variable, jakarta.variable, "h-full", "antialiased"].join(" ")}><body className="min-h-full flex flex-col bg-background text-foreground">{children}</body></html>); }