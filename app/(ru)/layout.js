import { fontVariables } from "@/styles/fonts";
import { profile } from "@/data/profile";
import "../globals.css";

export const metadata = {
  title: `${profile.name} ${profile.handle}`,
  description: profile.hero.lead,
  alternates: { languages: { en: "/en" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
