import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

export function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="footer__shell">
        <a href="#hero" className="footer__top" aria-label="Нагору">
          <ArrowUp size={18} weight="bold" />
        </a>

        <div className="footer__content">
          <p className="footer__brand">{ua.brand.name}</p>
          <p className="footer__tagline">{ua.footer.slogan}</p>
        </div>

        <div className="footer__bottom">
          <a
            href={ua.brand.botUrl}
            className="footer__qr"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/media/footer/qr.png"
              alt={`QR-код ${ua.brand.botUsername}`}
              width={92}
              height={92}
              className="footer__qr-code"
            />
            <div>
              <strong>{ua.footer.botTitle}</strong>
              <p>{ua.footer.botText}</p>
            </div>
          </a>

          <div className="footer__meta">
            <a
              href={ua.brand.supportUrl}
              target="_blank"
              rel="noreferrer"
            >
              {ua.footer.supportLabel}: {ua.brand.supportUsername}
            </a>
            <a href={ua.brand.newsUrl} target="_blank" rel="noreferrer">
              {ua.footer.newsLabel}: {ua.brand.newsUsername}
            </a>
          </div>

          <nav className="footer__links">
            <Link href="#about">{ua.footer.links.about}</Link>
            <Link href="#features">{ua.footer.links.features}</Link>
            <Link href="#business">{ua.footer.links.business}</Link>
            <Link href="#contacts">{ua.footer.links.contacts}</Link>
            <Link href="#contacts">{ua.footer.links.privacy}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
