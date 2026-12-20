import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IBPS & Banking Exams Hub (ibps.nextsem.online) | Syllabus, Notifications & PYQs — NextSem Academy",
  description:
    "IBPS PO, Clerk, RRB, SBI PO/Clerk & RBI Assistant: Official Syllabus, Notifications, Previous Year Question Papers & Daily Timetable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
