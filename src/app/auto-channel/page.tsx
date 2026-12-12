import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  PlugsConnected,
  Eye,
  Broadcast,
  MagicWand,
  HandPointing,
  Gauge,
  RocketLaunch,
  Funnel,
  Prohibit,
  Hash,
} from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { AiRewrite } from "@/components/AiRewrite";
import { ua } from "@/content/ua";

export const metadata: Metadata = {
  title: `${ua.pages.autoChannel.title} · SkyPost`,
  description: ua.pages.autoChannel.description,
};

const stepIcons = [PlugsConnected, Eye, Broadcast, MagicWand];
const modeIcons = [HandPointing, Gauge, RocketLaunch];
const filterIcons = [Hash, Prohibit, Funnel];

export default function AutoChannelPage() {
  const page = ua.pages.autoChannel;

  return (
    <PageShell>
      <section className="subpage__hero subpage__hero--rich">
        <div className="container subpage__hero-grid">
          <div>
            <div className="heading-row">
              <h1>{page.title}</h1>
              <span className="section-tag section-tag--light">
                {ua.editorial.tag}
              </span>
            </div>
            <p>{page.problem}</p>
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
              <a href="#flow" className="btn btn--ghost-light">
                Як це працює
              </a>
            </div>
          </div>
          <div className="subpage__hero-media">
            <Image
              src="/media/telegram/skypost-neon-2.png"
              alt="Черга підтвердження в SkyPost"
              width={428}
              height={886}
              className="subpage__phone"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="band band--editorial" id="flow">
        <div className="band__glow" aria-hidden />
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title">Редакція в кишені</h2>
              <span className="section-tag section-tag--light">ПОТІК</span>
            </div>
            <p className="band__subtitle">{page.key}</p>
          </div>

          <div className="editorial-sources editorial-sources--in-page">
            <div className="editorial-sources__copy">
              <p className="editorial-sources__eyebrow">
                {ua.editorial.sources.eyebrow}
              </p>
              <h3 className="editorial-sources__title">
                {ua.editorial.sources.title}
              </h3>
              <p className="editorial-sources__text">
                {ua.editorial.sources.text}
              </p>
            </div>
            <ul className="editorial-sources__list">
              {ua.editorial.sources.items.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="band__grid band__grid--4 editorial-sources__follow">
            {ua.editorial.steps.map((step, i) => {
              const Icon = stepIcons[i] ?? PlugsConnected;
              return (
                <article key={step.title} className="band-card band-card--rich">
                  <div className="band-card__icon" aria-hidden>
                    <Icon size={28} weight="duotone" />
                  </div>
                  <span className="band-card__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band--about">
        <div className="container band__inner">
          <div className="band__header band__header--about">
            <div className="band__copy">
              <div className="heading-row">
                <h2 className="band__title band__title--dark">
                  Контроль над потоком
                </h2>
                <span className="section-tag section-tag--dark">
                  {page.filtersTitle.toUpperCase()}
                </span>
              </div>
              <p className="band__subtitle band__subtitle--dark">
                Відсікайте зайве ще до черги — лишайте лише те, що потрібно
                каналу.
              </p>
            </div>
            <div className="band__collage">
              <Image
                src="/media/everyone/business/desk.jpg"
                alt=""
                width={640}
                height={400}
                className="band__collage-main"
              />
              <Image
                src="/media/connects/skypost/chan-1.jpg"
                alt=""
                width={160}
                height={160}
                className="band__collage-float"
              />
            </div>
          </div>

          <div className="band__grid band__grid--3">
            {page.filters.map((item, i) => {
              const Icon = filterIcons[i] ?? Funnel;
              return (
                <article key={item} className="band-card band-card--light">
                  <div
                    className="band-card__icon band-card__icon--light"
                    aria-hidden
                  >
                    <Icon size={26} weight="duotone" />
                  </div>
                  <h3>{item}</h3>
                  <p>Налаштовується в боті разом із джерелами й розкладом.</p>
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
              <h2 className="band__title">{ua.modes.title}</h2>
              <span className="section-tag section-tag--light">{ua.modes.tag}</span>
            </div>
            <p className="band__subtitle">{ua.modes.note}</p>
          </div>

          <div className="band__grid band__grid--3">
            {ua.modes.items.map((item, i) => {
              const Icon = modeIcons[i] ?? HandPointing;
              return (
                <article key={item.title} className="band-card band-card--rich">
                  <div className="band-card__icon" aria-hidden>
                    <Icon size={28} weight="duotone" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AiRewrite note={page.responsibility} showInstructions />
    </PageShell>
  );
}
