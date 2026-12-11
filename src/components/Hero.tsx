import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

export function Hero() {
  return (
    <section className="hero screen" id="hero">
      <div className="hero__atmosphere" aria-hidden>
        <div className="hero__mesh" />
        <div className="hero__glow" />
        <div className="hero__glow hero__glow--violet" />
        <div className="hero__glow hero__glow--cyan" />
        <div className="hero__grid" />
        <div className="hero__stars" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__heading">
            <div className="hero__title-wrap">
              <h1 className="hero__title">
                <span className="hero__title-line">SKY</span>
                <span className="hero__title-line hero__title-line--accent">POST</span>
              </h1>
            </div>
          </div>
          <p className="hero__offer">{ua.hero.offer}</p>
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
            <a href="#features" className="hero__ghost">
              Як це працює
            </a>
          </div>
        </div>

        <a href="#one-place" className="scroll-btn" aria-label="Прокрутити вниз">
          <span className="scroll-btn__ring" />
          <Image
            src="/media/hero/button-scroll-white.svg"
            alt=""
            width={62}
            height={62}
          />
        </a>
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
    </section>
  );
}
