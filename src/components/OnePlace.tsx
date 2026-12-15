import {
  PencilSimple,
  CalendarBlank,
  ArrowsLeftRight,
  Broadcast,
  ClockCountdown,
  CurrencyCircleDollar,
} from "@phosphor-icons/react/dist/ssr";
import { OpenAIIcon, ThreadsIcon } from "@/components/BrandIcons";
import { ua } from "@/content/ua";

const iconMap = {
  pencil: PencilSimple,
  calendar: CalendarBlank,
  mirror: ArrowsLeftRight,
  channels: Broadcast,
  clock: ClockCountdown,
  tariff: CurrencyCircleDollar,
} as const;

const cardMeta: Record<string, { dark?: boolean; big?: boolean }> = {
  c1: {},
  c2: { dark: true },
  c3: {},
  c4: { dark: true, big: true },
  c5: {},
  c6: { dark: true },
  c7: { big: true },
  c8: { dark: true },
};

function FeatureCard({
  card,
  className = "",
}: {
  card: (typeof ua.onePlace.cards)[number];
  className?: string;
}) {
  const Icon = iconMap[card.icon as keyof typeof iconMap];
  const meta = cardMeta[card.id] ?? {};
  const brand =
    card.id === "c3" ? "threads" : card.id === "c5" ? "openai" : null;

  return (
    <a
      href={ua.brand.botUrl}
      target="_blank"
      rel="noreferrer"
      className={[
        "card",
        `card--${card.id}`,
        meta.dark ? "card--dark" : "card--light",
        meta.big ? "card--big" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="card__visual" aria-hidden>
        <div className="card__orb">
          <span className="card__orb-shine" />
          {brand === "threads" ? (
            <ThreadsIcon size={34} title="" className="card__orb-icon" />
          ) : brand === "openai" ? (
            <OpenAIIcon size={34} title="" className="card__orb-icon" />
          ) : Icon ? (
            <Icon size={40} weight="duotone" className="card__orb-icon" />
          ) : null}
        </div>
        <span className="card__chip">{card.chip}</span>
      </div>
      <h3 className="card__title">{card.title}</h3>
      <p className="card__count">{card.text}</p>
    </a>
  );
}

export function OnePlace() {
  const topRow = ua.onePlace.cards.slice(0, 4);
  const bottomRow = ua.onePlace.cards.slice(4);

  return (
    <section className="one-place screen" id="one-place">
      <div
        className="one-place__bg"
        style={{ backgroundImage: "url('/media/one-place/background-one-place.jpg')" }}
        aria-hidden
      />

      <div className="one-place__stage">
        <div className="one-place__desktop">
          {ua.onePlace.cards.map((card) => (
            <FeatureCard key={card.id} card={card} />
          ))}
        </div>

        <div className="one-place__center">
          <h2 className="one-place__title">
            {ua.onePlace.titleLine1}
            <br />
            {ua.onePlace.titleLine2}{" "}
            <span>{ua.onePlace.titleAccent}</span>
          </h2>
          <p className="one-place__subtitle">{ua.onePlace.subtitle}</p>
          <a
            href={ua.brand.botUrl}
            className="btn btn--accent one-place__cta"
            target="_blank"
            rel="noreferrer"
          >
            {ua.onePlace.cta}
          </a>
        </div>

        <div className="one-place__mobile">
          <div className="one-place__marquee one-place__marquee--left">
            <div className="one-place__track">
              {[...topRow, ...topRow].map((card, i) => (
                <FeatureCard
                  key={`top-${card.id}-${i}`}
                  card={card}
                  className="card--marquee"
                />
              ))}
            </div>
          </div>
          <div className="one-place__marquee one-place__marquee--right">
            <div className="one-place__track">
              {[...bottomRow, ...bottomRow].map((card, i) => (
                <FeatureCard
                  key={`bot-${card.id}-${i}`}
                  card={card}
                  className="card--marquee"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
