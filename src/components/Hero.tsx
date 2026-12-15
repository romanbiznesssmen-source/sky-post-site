import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { OpenAIIcon, TelegramIcon, ThreadsIcon } from "@/components/BrandIcons";
import { ua } from "@/content/ua";

export function Hero() {
  return (
    <section className="hero hero--landing" id="hero">
      <div className="hero__atmosphere" aria-hidden>
        <div className="hero__mesh" />
        <div className="hero__glow" />
        <div className="hero__glow hero__glow--soft" />
        <div className="hero__glow hero__glow--cyan" />
        <div className="hero__grid" />
        <div className="hero__stars" />
      </div>

      <div className="container hero__layout">
        <div className="hero__content">
          <div className="hero__heading">
            <div className="hero__title-wrap">
              <p className="hero__brand-mark">{ua.hero.title}</p>
              <h1 className="hero__title">
                <span className="hero__title-line">SKY</span>
                <span className="hero__title-line hero__title-line--accent">
                  POST
                </span>
              </h1>
            </div>
          </div>
          <p className="hero__headline">{ua.hero.headline}</p>
          <p className="hero__offer">{ua.hero.offer}</p>
          <div className="hero__brands" aria-label="Інтеграції">
            <span className="glass-chip">
              <ThreadsIcon size={14} title="" />
              Threads
            </span>
            <span className="glass-chip">
              <TelegramIcon size={14} title="" />
              Telegram
            </span>
            <span className="glass-chip">
              <OpenAIIcon size={14} title="" />
              OpenAI
            </span>
          </div>
          <div className="hero__actions">
            <a
              href={ua.brand.botUrl}
              className="btn btn--accent hero__cta"
              target="_blank"
              rel="noreferrer"
            >
              {ua.hero.cta}
              <span className="btn__icon btn__icon--dark">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
            <a href="#editorial" className="btn btn--ghost hero__ghost-btn">
              {ua.hero.secondaryCta}
            </a>
          </div>
          <ul className="hero__trust">
            {ua.hero.trust.map((item) => (
              <li key={item} className="glass-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__phone">
          <div className="hero__orb" aria-hidden />
          <div className="hero__ring" aria-hidden />
          <Image
            src={ua.brand.logo}
            alt=""
            width={280}
            height={280}
            className="hero__cloud"
          />
          <Image
            src="/media/hero/phone-skypost.png"
            alt="SkyPost бот у Telegram"
            width={1096}
            height={1436}
            className="hero__phone-img"
            priority
          />
        </div>
      </div>

      <a href="#editorial" className="hero__scroll" aria-label="Прокрутити вниз">
        <ArrowDown size={18} weight="bold" />
      </a>
    </section>
  );
}
