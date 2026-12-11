import {
  PaperPlaneTilt,
  Broadcast,
  ClockCountdown,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const icons = [PaperPlaneTilt, Broadcast, ClockCountdown, UsersThree];

export function Stats() {
  return (
    <section className="stats" id="stats">
      <div className="container stats__inner">
        <div className="stats__intro">
          <div className="heading-row">
            <h2 className="stats__title">{ua.stats.title}</h2>
            <span className="section-tag section-tag--light">{ua.stats.tag}</span>
          </div>
          <p className="stats__subtitle">{ua.stats.subtitle}</p>
          <a
            href={ua.brand.botUrl}
            className="btn btn--accent"
            target="_blank"
            rel="noreferrer"
          >
            {ua.stats.cta}
          </a>
        </div>

        <div className="stats__grid">
          {ua.stats.items.map((item, index) => {
            const Icon = icons[index] ?? PaperPlaneTilt;
            return (
              <article key={item.label} className="stats-card">
                <div className="stats-card__icon" aria-hidden>
                  <Icon size={28} weight="duotone" />
                </div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
