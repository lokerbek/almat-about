import { fontVariables } from "@/styles/fonts";
import NotFoundPage from "@/components/NotFoundPage";
import "./globals.css";

// Адрес не совпал ни с одним роутом. У сайта два root layout, поэтому
// эта страница сама подключает стили и шрифты и рисует <html>.
export const metadata = {
  title: "404",
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={fontVariables}>
      <body>
        <NotFoundPage />
      </body>
    </html>
  );
}
