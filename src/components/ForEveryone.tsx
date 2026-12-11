import Image from "next/image";
import {
  ArrowUpRight,
  CalendarBlank,
  ChartLineUp,
  Broadcast,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

export function ForEveryone() {
  const { private: priv, business } = ua.everyone;

  return (
    <section className="everyone screen" id="about">
      <div className="container everyone__inner">
        <div className="everyone__header">
          <div>
            <div className="everyone__labels">
              <span className="is-active">{ua.everyone.tag}</span>
            </div>
            <h2 className="everyone__title">
              {ua.everyone.title}
              <br />
              <span>{ua.everyone.titleAccent}</span>
            </h2>
          </div>
          <p className="everyone__script">{ua.everyone.script}</p>
        </div>

        <div className="everyone__grid">
          <article className="everyone-card everyone-card--authors">
            <Image
              src="/media/everyone/private/authors-bg.png"
              alt=""
              fill
              className="everyone-card__bg"
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
            <div className="everyone-card__overlay" />

            <div className="everyone-card__content">
              <h3>{priv.title}</h3>
              <p>{priv.text}</p>
            </div>

            <div className="everyone-card__float everyone-card__float--schedule">
              <Image
                src="/media/everyone/private/phone-post.jpg"
                alt=""
                width={52}
                height={52}
                className="everyone-card__float-photo"
              />
              <div>
                <strong>{priv.mock.status}</strong>
                <span>
                  {priv.mock.channel} · {priv.mock.time}
                </span>
              </div>
              <CalendarBlank size={18} weight="duotone" className="everyone-card__float-icon" />
            </div>

            <a
              href={ua.brand.botUrl}
              className="btn btn--accent everyone-card__btn"
              target="_blank"
              rel="noreferrer"
            >
              {priv.cta}
              <span className="btn__icon btn__icon--dark">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          </article>

          <article className="everyone-card everyone-card--biz" id="business">
            <Image
              src="/media/everyone/business/agency-bg.jpg"
              alt=""
              fill
              className="everyone-card__bg"
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="everyone-card__overlay" />

            <div className="everyone-card__content">
              <h3>{business.title}</h3>
              <p>{business.text}</p>
            </div>

            <div className="everyone-card__widget everyone-card__widget--stats">
              <div className="everyone-card__widget-top">
                <ChartLineUp size={22} weight="duotone" />
              </div>
              <strong>{business.mock.postsWeek}</strong>
              <span>{business.mock.postsLabel}</span>
            </div>

            <div className="everyone-card__widget everyone-card__widget--clients">
              <div className="everyone-card__widget-photo">
                <Image
                  src="/media/everyone/business/desk.jpg"
                  alt=""
                  width={44}
                  height={44}
                />
              </div>
              <Broadcast size={18} weight="duotone" />
              <strong>{business.mock.channels}</strong>
              <span>{business.mock.channelsLabel}</span>
            </div>

            <a
              href={ua.brand.botUrl}
              className="btn btn--accent everyone-card__btn"
              target="_blank"
              rel="noreferrer"
            >
              {business.cta}
              <span className="btn__icon btn__icon--dark">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
