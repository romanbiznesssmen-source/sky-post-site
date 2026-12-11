import Link from "next/link";
import {
  ArrowUpRight,
  ChatCircleDots,
  UserPlus,
  PlugsConnected,
  SlidersHorizontal,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const stepIcons = [ChatCircleDots, UserPlus, PlugsConnected, SlidersHorizontal];

export function StartBlock() {
  return (
    <section className="band band--start surface-dark" id="start">
      <div className="band__glow band__glow--cyan" aria-hidden />
      <div className="container band__inner">
        <div className="band__copy band__copy--wide">
          <div className="heading-row">
            <h2 className="band__title band__title--wide">{ua.start.title}</h2>
            <span className="section-tag section-tag--light">{ua.start.tag}</span>
          </div>
          <p className="band__subtitle band__subtitle--wide">
            Чотири кроки в боті — без окремих панелей і довгих налаштувань.
          </p>
          <Link href={ua.start.ctaHref} className="btn btn--light band__cta">
            {ua.start.cta}
            <span className="btn__icon">
              <ArrowUpRight size={16} weight="bold" />
            </span>
          </Link>
        </div>

        <ol className="start-list start-list--full">
          {ua.start.steps.map((step, i) => {
            const Icon = stepIcons[i] ?? ChatCircleDots;
            return (
              <li key={step}>
                <span className="start-list__icon" aria-hidden>
                  <Icon size={22} weight="duotone" />
                </span>
                <div>
                  <strong>{String(i + 1).padStart(2, "0")}</strong>
                  <p>{step}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}