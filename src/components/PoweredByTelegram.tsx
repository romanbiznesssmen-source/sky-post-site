"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  CursorClick,
  DeviceMobile,
  ChatsCircle,
} from "@phosphor-icons/react";
import { TelegramIcon } from "@/components/BrandIcons";
import { ua } from "@/content/ua";

const featureIcons = [CursorClick, DeviceMobile, ChatsCircle];

export function PoweredByTelegram() {
  const [active, setActive] = useState(0);
  const slides = ua.telegram.steps;

  const prev = () => setActive((v) => (v === 0 ? slides.length - 1 : v - 1));
  const next = () => setActive((v) => (v === slides.length - 1 ? 0 : v + 1));

  return (
    <section className="telegram screen" id="features">
      <div className="telegram__frame">
        <div className="telegram__glow" aria-hidden />

        <div className="container telegram__inner">
          <div className="telegram__left">
            <div className="telegram__brand glass-chip">
              <span className="brand-mark brand-mark--telegram" aria-hidden>
                <TelegramIcon size={16} title="" />
              </span>
              <span>Telegram Bot API</span>
            </div>
            <h2 className="telegram__title">{ua.telegram.title}</h2>
            <p className="telegram__subtitle">{ua.telegram.subtitle}</p>

            <div className="telegram__features">
              {ua.telegram.features.map((f, i) => {
                const Icon = featureIcons[i] ?? CursorClick;
                return (
                  <article key={f.title} className="telegram-card glass-panel">
                    <div className="telegram-card__icon">
                      {i === 0 ? (
                        <TelegramIcon size={22} title="" />
                      ) : (
                        <Icon size={28} weight="duotone" />
                      )}
                    </div>
                    <div className="telegram-card__body">
                      <h3 className="telegram-card__title">{f.title}</h3>
                      <p className="telegram-card__text">{f.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <a
              href={ua.brand.botUrl}
              className="btn btn--light"
              target="_blank"
              rel="noreferrer"
            >
              {ua.telegram.cta}
              <span className="btn__icon">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          </div>

          <div className="telegram__phone">
            <Image
              key={slides[active].phone}
              src={slides[active].phone}
              alt="SkyPost у Telegram"
              width={425}
              height={887}
              priority={active === 0}
              unoptimized
            />
          </div>

          <div className="telegram__steps">
            <div className="telegram__rail">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`telegram__step ${i === active ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="telegram__dot" />
                  <span className="telegram__step-body">
                    <strong>
                      {String(i + 1).padStart(2, "0")} {slide.title}
                    </strong>
                    <span>{slide.text}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="telegram__controls">
              <button type="button" onClick={prev} aria-label="Попередній слайд">
                <Image
                  src="/media/telegram/button-left.svg"
                  alt=""
                  width={44}
                  height={44}
                />
              </button>
              <span>
                {active + 1} / {slides.length}
              </span>
              <button type="button" onClick={next} aria-label="Наступний слайд">
                <Image
                  src="/media/telegram/button-right.svg"
                  alt=""
                  width={44}
                  height={44}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
