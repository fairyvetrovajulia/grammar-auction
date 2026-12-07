import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Grammar Auction", description: "Classroom grammar auction game" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
