import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Play,
  WarningCircle,
  ChatCircleDots,
  UserPlus,
  PlugsConnected,
  Funnel,
  MagicWand,
  CalendarBlank,
  Siren,
} from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { ua } from "@/content/ua";

export const metadata: Metadata = {
  title: `${ua.pages.instructions.title} · SkyPost`,
  description: ua.pages.instructions.description,
};

const stepIcons = [
  ChatCircleDots,
  UserPlus,
  PlugsConnected,
  Funnel,
  MagicWand,
  CalendarBlank,
  Siren,
];

export default function InstructionsPage() {
  const page = ua.pages.instructions;

  return (
    <PageShell>
      <section className="subpage__hero subpage__hero--rich">
        <div className="container subpage__hero-grid">
          <div>
            <div className="heading-row">
              <h1>{page.title}</h1>
              <span className="section-tag section-tag--light">ІНСТРУКЦІЯ</span>
            </div>
            <p>{page.intro}</p>
            <div className="subpage__hero-actions">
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
              <a href="#steps" className="btn btn--ghost-light">
                До кроків
              </a>
            </div>
          </div>
          <div className="subpage__hero-media">
            <Image
              src="/media/telegram/skypost-neon-1.png"
              alt="Інтерфейс SkyPost у Telegram"
              width={425}
              height={887}
              className="subpage__phone"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="band band--about" id="videos">
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">{page.videosTitle}</h2>
              <span className="section-tag section-tag--dark">ВІДЕО</span>
            </div>
            <p className="band__subtitle band__subtitle--dark">
              {page.videosLead}
            </p>
          </div>

          <div className="video-grid">
            {page.videos.map((video) => (
              <article key={video.label} className="video-slot video-slot--light">
                <div
                  className="video-slot__frame video-slot__frame--placeholder"
                  role="img"
                  aria-label={`${video.label}: ${page.videosPlaceholder}`}
                >
                  <span className="video-slot__badge">{video.label}</span>
                  <span className="video-slot__play" aria-hidden>
                    <Play size={28} weight="fill" />
                  </span>
                  <span className="video-slot__hint">{page.videosPlaceholder}</span>
                </div>
                <h3>{video.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--start steps-guide" id="steps">
        <div className="band__glow band__glow--cyan" aria-hidden />
        <div className="container band__inner">
          <header className="steps-guide__head">
            <div>
              <div className="heading-row">
                <h2 className="steps-guide__title">Від Start до першого поста</h2>
                <span className="section-tag section-tag--light">КРОКИ</span>
              </div>
              <p className="steps-guide__lead">
                Сім кроків · близько п’яти хвилин · усе в Telegram.
              </p>
            </div>
            <ul className="steps-guide__meta" aria-label="Огляд інструкції">
              <li>
                <strong>07</strong>
                <span>кроків</span>
              </li>
              <li>
                <strong>~5</strong>
                <span>хвилин</span>
              </li>
              <li>
                <strong>TG</strong>
                <span>лише бот</span>
              </li>
            </ul>
          </header>

          <ol className="steps-rail">
            {page.steps.map((step, i) => {
              const Icon = stepIcons[i] ?? ChatCircleDots;
              return (
                <li key={step.title} className="steps-rail__item">
                  <div className="steps-rail__marker" aria-hidden>
                    <span className="steps-rail__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="steps-rail__icon">
                      <Icon size={20} weight="duotone" />
                    </span>
                  </div>
                  <div className="steps-rail__body">
                    <h3>{step.title}</h3>
                    <p>
                      {i === 0 ? (
                        <>
                          Перейдіть до{" "}
                          <a
                            href={ua.brand.botUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            @skypost
                          </a>{" "}
                          і натисніть Start.
                        </>
                      ) : (
                        step.text
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="steps-guide__foot">
            <p>Готово — можна відкрити бота й пройти кроки в реальному часі.</p>
            <a
              href={ua.brand.botUrl}
              className="btn btn--light"
              target="_blank"
              rel="noreferrer"
            >
              Відкрити @skypost
              <span className="btn__icon">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="band band--faq">
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">{page.troublesTitle}</h2>
              <span className="section-tag section-tag--dark">ДОПОМОГА</span>
            </div>
          </div>

          <div className="band__grid band__grid--3">
            {page.troubles.map((item) => (
              <article key={item.title} className="band-card band-card--light">
                <div className="band-card__icon band-card__icon--light" aria-hidden>
                  <WarningCircle size={26} weight="duotone" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="subpage__footer-row">
            <p className="band__subtitle band__subtitle--dark" style={{ margin: 0 }}>
              {page.help}{" "}
              <a href={ua.brand.supportUrl} target="_blank" rel="noreferrer">
                {ua.brand.supportUsername}
              </a>
            </p>
            <div className="subpage__hero-actions">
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
              <Link href="/auto-channel" className="btn btn--ghost-dark">
                Автоканал
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
