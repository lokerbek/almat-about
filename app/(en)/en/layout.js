import { fontVariables } from "@/styles/fonts";
import { profile } from "@/data/profile.en";
import "../../globals.css";

export const metadata = {
  title: `${profile.name} ${profile.handle}`,
  description: profile.hero.lead,
  alternates: { languages: { ru: "/" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
