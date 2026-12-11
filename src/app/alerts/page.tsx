import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Buildings,
  House,
  GraduationCap,
  Newspaper,
  MapPin,
  TextAa,
  SlidersHorizontal,
  Siren,
} from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { ua } from "@/content/ua";

export const metadata: Metadata = {
  title: `${ua.pages.alerts.title} · SkyPost`,
  description: ua.pages.alerts.description,
};

const audienceIcons = [Buildings, House, GraduationCap, Newspaper];
const setupIcons = [MapPin, TextAa, SlidersHorizontal];

export default function AlertsPage() {
  const page = ua.pages.alerts;

  return (
    <PageShell>
      <section className="subpage__hero subpage__hero--rich">
        <div className="container subpage__hero-grid">
          <div>
            <div className="heading-row">
              <h1>{page.title}</h1>
              <span className="section-tag section-tag--light">
                {ua.alertsHome.tag}
              </span>
            </div>
            <p>{page.how}</p>
            <div className="subpage__hero-actions">
              <a
                href={ua.brand.botUrl}
                className="btn btn--accent"
                target="_blank"
                rel="noreferrer"
              >
                {page.cta}
                <span className="btn__icon btn__icon--dark">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </a>
              <Link href="/instructions" className="btn btn--ghost-light">
                Інструкція
              </Link>
            </div>
          </div>
          <div className="subpage__hero-media">
            <Image
              src="/media/telegram/skypost-neon-3.png"
              alt="Налаштування SkyPost"
              width={424}
              height={887}
              className="subpage__phone"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="band band--editorial">
        <div className="band__glow" aria-hidden />
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title">Як виглядає в каналі</h2>
              <span className="section-tag section-tag--light">ПРИКЛАДИ</span>
            </div>
            <p className="band__subtitle">
              Текст, емодзі й підпис — у вашому стилі. Бот лише публікує вчасно.
            </p>
          </div>

          <div className="alert-examples">
            {ua.alertsHome.examples.map((example) => (
              <p key={example} className="alert-example">
                <Siren size={20} weight="duotone" className="alert-example__icon" />
                {example}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--about">
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">
                Для місцевих каналів
              </h2>
              <span className="section-tag section-tag--dark">
                {page.audienceTitle.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="band__grid band__grid--4">
            {page.audience.map((item, i) => {
              const Icon = audienceIcons[i] ?? Buildings;
              return (
                <article key={item} className="band-card band-card--light">
                  <div
                    className="band-card__icon band-card__icon--light"
                    aria-hidden
                  >
                    <Icon size={26} weight="duotone" />
                  </div>
                  <h3>{item}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band--start">
        <div className="band__glow band__glow--cyan" aria-hidden />
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title">Підключити за хвилину</h2>
              <span className="section-tag section-tag--light">
                {page.setupTitle.toUpperCase()}
              </span>
            </div>
          </div>

          <ol className="start-list">
            {page.setup.map((item, i) => {
              const Icon = setupIcons[i] ?? MapPin;
              return (
                <li key={item}>
                  <span className="start-list__icon" aria-hidden>
                    <Icon size={22} weight="duotone" />
                  </span>
                  <div>
                    <strong>{String(i + 1).padStart(2, "0")}</strong>
                    <p>{item}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="subpage__footer-row">
            <p className="band__subtitle" style={{ margin: 0 }}>
              Працює разом із джерелами, контент-планом і mirror.
            </p>
            <a
              href={ua.brand.botUrl}
              className="btn btn--light"
              target="_blank"
              rel="noreferrer"
            >
              {page.cta}
              <span className="btn__icon">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
