import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  ChatCircleDots,
  Newspaper,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const footerLinks = [
  { href: "/#about", label: ua.footer.links.about },
  { href: "/#features", label: ua.footer.links.features },
  { href: "/for-business", label: ua.footer.links.business },
  { href: "/instructions", label: ua.footer.links.instructions },
  { href: "/#contacts", label: ua.footer.links.contacts },
  { href: "/privacy", label: ua.footer.links.privacy },
];

export function Footer() {
  return (
    <footer className="footer surface-dark" id="contacts">
      <div className="footer__shell">
        <div className="footer__glow" aria-hidden />

        <div className="container footer__inner">
          <div className="footer__cta">
            <div className="footer__cta-copy">
              <Link href="/" className="footer__brand">
                <Image
                  src={ua.brand.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="footer__brand-logo"
                />
                <span>{ua.brand.name}</span>
              </Link>

              <h2 className="footer__cta-title">{ua.footer.ctaTitle}</h2>
              <p className="footer__tagline">{ua.footer.ctaText}</p>

              <div className="footer__cta-actions">
                <a
                  href={ua.brand.botUrl}
                  className="btn btn--accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  {ua.nav.cta}
                  <span className="btn__icon btn__icon--dark">
                    <ArrowUpRight size={16} weight="bold" />
                  </span>
                </a>
                <a
                  href={ua.brand.botUrl}
                  className="btn btn--ghost"
                  target="_blank"
                  rel="noreferrer"
                >
                  {ua.brand.botUsername}
                </a>
              </div>
            </div>

            <a
              href={ua.brand.botUrl}
              className="footer__qr"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/media/footer/qr.png"
                alt={`QR-код ${ua.brand.botUsername}`}
                width={112}
                height={112}
                className="footer__qr-code"
              />
              <div className="footer__qr-text">
                <strong>{ua.footer.botTitle}</strong>
                <p>{ua.footer.botText}</p>
              </div>
            </a>
          </div>

          <div className="footer__contacts">
            <a
              href={ua.brand.supportUrl}
              className="footer__contact"
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer__contact-icon" aria-hidden>
                <ChatCircleDots size={20} weight="duotone" />
              </span>
              <span>
                <small>{ua.footer.supportLabel}</small>
                <strong>{ua.brand.supportUsername}</strong>
              </span>
            </a>
            <a
              href={ua.brand.newsUrl}
              className="footer__contact"
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer__contact-icon" aria-hidden>
                <Newspaper size={20} weight="duotone" />
              </span>
              <span>
                <small>{ua.footer.newsLabel}</small>
                <strong>{ua.brand.newsUsername}</strong>
              </span>
            </a>
          </div>

          <div className="footer__bar">
            <p className="footer__slogan">{ua.footer.slogan}</p>

            <nav className="footer__links" aria-label="Навігація футера">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <a href="/#hero" className="footer__top" aria-label="Нагору">
              <ArrowUp size={16} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
