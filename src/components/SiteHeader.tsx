"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { ua } from "@/content/ua";

const links = [
  { href: "/#about", label: ua.nav.about },
  { href: "/#features", label: ua.nav.features },
  { href: "/auto-channel", label: ua.nav.autoChannel },
  { href: "/for-business", label: ua.nav.business },
  { href: "/#pricing", label: ua.nav.pricing },
  { href: "/instructions", label: ua.nav.instructions },
  { href: "/#contacts", label: ua.nav.contacts },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const drawer =
    mounted &&
    createPortal(
      <div
        className={`site-header__drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="site-header__drawer-bar">
          <Link href="/" className="nav__logo" onClick={() => setOpen(false)}>
            <Image
              src={ua.brand.logo}
              alt={ua.brand.name}
              width={44}
              height={44}
              priority
            />
            <span>{ua.brand.name}</span>
          </Link>
          <button
            type="button"
            className="site-header__menu-btn site-header__menu-btn--drawer"
            aria-label="Закрити меню"
            onClick={() => setOpen(false)}
          >
            <X size={22} weight="bold" />
          </button>
        </div>

        <nav className="site-header__drawer-nav">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="site-header__drawer-link"
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__drawer-foot">
          <a
            href={ua.brand.botUrl}
            className="site-header__drawer-cta"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            {ua.nav.cta}
            <ArrowUpRight size={18} weight="bold" />
          </a>
          <p className="site-header__drawer-label">{ua.brand.botUsername}</p>
        </div>
      </div>,
      document.body,
    );

  return (
    <header
      className={`site-header ${mounted && scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
    >
      <div className="container site-header__inner">
        <Link href="/" className="nav__logo" onClick={() => setOpen(false)}>
          <Image
            src={ua.brand.logo}
            alt={ua.brand.name}
            width={44}
            height={44}
            priority
          />
          <span>{ua.brand.name}</span>
        </Link>

        <ul className="nav__links">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>

        <div className="site-header__right">
          <a
            href={ua.brand.botUrl}
            className="btn btn--light nav__cta"
            target="_blank"
            rel="noreferrer"
          >
            {ua.nav.cta}
            <span className="btn__icon">
              <ArrowUpRight size={14} weight="bold" />
            </span>
          </a>
          <a
            href={ua.brand.botUrl}
            className="site-header__bot"
            target="_blank"
            rel="noreferrer"
          >
            Бот
            <ArrowUpRight size={14} weight="bold" />
          </a>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </div>

      {drawer}
    </header>
  );
}
