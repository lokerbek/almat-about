import Nav from "./Nav";
import Footer from "./Footer";

// Общая оболочка всех страниц: навигация сверху, футер снизу.
// subpath — путь страницы без языкового префикса, нужен для переключателя RU / EN.
export default function Shell({ profile, t, subpath = "", children }) {
  return (
    <>
      <Nav name={profile.name} contacts={profile.contacts} t={t} subpath={subpath} />
      {children}
      <Footer profile={profile} t={t} subpath={subpath} />
    </>
  );
}
