import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Broadcast,
  CheckCircle,
  Eye,
  MagicWand,
  PlugsConnected,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const stepIcons = [PlugsConnected, Eye, Broadcast, MagicWand];

const pipeline = [
  { label: "Джерела", meta: "Threads + TG", state: "live" },
  { label: "Черга", meta: "12 постів", state: "wait" },
  { label: "Підтвердження", meta: "1 тап", state: "action" },
  { label: "Публікація", meta: "18:30", state: "done" },
];

export function Editorial() {
  const sources = ua.editorial.sources;

  return (
    <section className="band band--editorial editorial" id="editorial">
      <div className="band__glow" aria-hidden />
      <div className="container band__inner">
        <div className="editorial__top">
          <div className="band__copy editorial__copy">
            <div className="heading-row">
              <h2 className="band__title">{ua.editorial.title}</h2>
              <span className="section-tag section-tag--light">
                {ua.editorial.tag}
              </span>
            </div>
            <p className="band__subtitle">{ua.editorial.subtitle}</p>
            <Link
              href={ua.editorial.ctaHref}
              className="btn btn--light band__cta"
            >
              {ua.editorial.cta}
              <span className="btn__icon">
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </Link>
          </div>

          <aside className="editorial-board" aria-label="Потік контенту">
            <div className="editorial-board__head">
              <span className="editorial-board__live" aria-hidden />
              <div>
                <strong>Потік контенту</strong>
                <p>Threads + Telegram → черга → тап → пост</p>
              </div>
              <span className="editorial-board__chip">онлайн</span>
            </div>

            <ol className="editorial-board__pipe">
              {pipeline.map((item, i) => (
                <li
                  key={item.label}
                  className={`editorial-board__step is-${item.state}`}
                >
                  <span className="editorial-board__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.meta}</span>
                  </div>
                  {i < pipeline.length - 1 ? (
                    <ArrowRight
                      className="editorial-board__arrow"
                      size={14}
                      weight="bold"
                      aria-hidden
                    />
                  ) : (
                    <CheckCircle
                      className="editorial-board__check"
                      size={18}
                      weight="fill"
                      aria-hidden
                    />
                  )}
                </li>
              ))}
            </ol>

            <div className="editorial-board__card">
              <div className="editorial-board__card-meta">
                <span>Черга · #12</span>
                <span>сьогодні</span>
              </div>
              <p>
                Міст відкрили після ремонту. Рух уже відновлено — водіїв просять
                бути уважними.
              </p>
              <div className="editorial-board__actions">
                <span className="is-primary">Опублікувати</span>
                <span>Змінити</span>
                <span>Пропустити</span>
              </div>
            </div>

            <div className="editorial-board__foot">
              <span>Публікації за розкладом</span>
              <strong>навіть офлайн</strong>
            </div>
          </aside>
        </div>

        <div className="editorial-sources">
          <div className="editorial-sources__copy">
            <p className="editorial-sources__eyebrow">{sources.eyebrow}</p>
            <h3 className="editorial-sources__title">{sources.title}</h3>
            <p className="editorial-sources__text">{sources.text}</p>
          </div>
          <ul className="editorial-sources__list">
            {sources.items.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="editorial-steps">
          {ua.editorial.steps.map((step, i) => {
            const Icon = stepIcons[i] ?? PlugsConnected;
            return (
              <article key={step.title} className="editorial-step">
                <div className="editorial-step__top">
                  <span className="editorial-step__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="editorial-step__icon" aria-hidden>
                    <Icon size={22} weight="duotone" />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
