import {
  Check,
  RocketLaunch,
  Lightning,
  Buildings,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const planVisual = {
  free: {
    icon: RocketLaunch,
    channels: "1",
    channelsLabel: "канал",
    tone: "start",
  },
  pro: {
    icon: Lightning,
    channels: "5",
    channelsLabel: "каналів",
    tone: "pro",
    badge: "Популярний",
  },
  agency: {
    icon: Buildings,
    channels: "20",
    channelsLabel: "каналів",
    tone: "agency",
  },
} as const;

export function Pricing() {
  return (
    <section className="pricing surface-light" id="pricing">
      <div className="container pricing__inner">
        <header className="pricing__head">
          <div className="heading-row">
            <h2 className="pricing__title">{ua.pricing.title}</h2>
            <span className="section-tag section-tag--dark">{ua.pricing.tag}</span>
          </div>
          <p className="pricing__subtitle">{ua.pricing.subtitle}</p>
          <p className="pricing__note">{ua.pricing.note}</p>
        </header>

        <div className="pricing__grid">
          {ua.pricing.plans.map((plan) => {
            const visual = planVisual[plan.id as keyof typeof planVisual];
            const Icon = visual.icon;

            return (
              <article
                key={plan.id}
                className={`pricing-card pricing-card--${visual.tone} ${
                  plan.featured ? "is-featured" : ""
                }`}
              >
                <div className="pricing-card__shell">
                  {"badge" in visual && visual.badge ? (
                    <span className="pricing-card__badge">
                      <Sparkle size={12} weight="fill" />
                      {visual.badge}
                    </span>
                  ) : null}

                  <div className="pricing-card__top">
                    <div className="pricing-card__icon" aria-hidden>
                      <Icon size={26} weight="duotone" />
                    </div>
                    <div className="pricing-card__metric">
                      <strong>{visual.channels}</strong>
                      <span>{visual.channelsLabel}</span>
                    </div>
                  </div>

                  <div className="pricing-card__head">
                    <h3>{plan.name}</h3>
                    <div className="pricing-card__price">
                      <strong>{plan.price}</strong>
                      <span>{plan.period}</span>
                    </div>
                    <p>{plan.description}</p>
                  </div>

                  <ul className="pricing-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <span className="pricing-card__check">
                          <Check size={14} weight="bold" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={
                      plan.id === "agency"
                        ? ua.brand.supportUrl
                        : ua.brand.botUrl
                    }
                    className={`btn ${
                      plan.featured ? "btn--accent" : "pricing-card__cta"
                    }`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {plan.cta}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
