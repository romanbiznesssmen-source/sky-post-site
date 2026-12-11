import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Buildings,
  CalendarBlank,
  Check,
  Copy,
  Signature,
} from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/PageShell";
import { ua } from "@/content/ua";

export const metadata: Metadata = {
  title: `${ua.pages.forBusiness.title} · SkyPost`,
  description: ua.pages.forBusiness.description,
};

const pointIcons = [CalendarBlank, Copy, Signature, Buildings];

export default function ForBusinessPage() {
  const page = ua.pages.forBusiness;

  return (
    <PageShell>
      <section className="subpage__hero subpage__hero--rich">
        <div className="container biz-hero-simple">
          <div className="biz-hero-simple__copy">
            <div className="heading-row">
              <h1>{page.title}</h1>
              <span className="section-tag section-tag--light">БІЗНЕС</span>
            </div>
            <p>{page.problem}</p>
            <p className="biz-hero-simple__lead">{page.lead}</p>
            <div className="subpage__hero-actions">
              <a
                href={ua.brand.supportUrl}
                className="btn btn--accent"
                target="_blank"
                rel="noreferrer"
              >
                {page.cta}
                <span className="btn__icon btn__icon--dark">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </a>
              <Link href="/#pricing" className="btn btn--ghost-light">
                Тарифи
              </Link>
            </div>
          </div>

          <div className="biz-hero-simple__media">
            <Image
              src="/media/everyone/business/agency-bg.jpg"
              alt=""
              width={880}
              height={560}
              className="biz-hero-simple__img"
              priority
            />
          </div>
        </div>
      </section>

      <section className="band band--about">
        <div className="container band__inner">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">
                Один бот — багато каналів
              </h2>
              <span className="section-tag section-tag--dark">МОЖЛИВОСТІ</span>
            </div>
            <p className="band__subtitle band__subtitle--dark">
              {page.description}
            </p>
          </div>

          <div className="biz-features">
            {page.points.map((item, i) => {
              const Icon = pointIcons[i] ?? Buildings;
              return (
                <article key={item.title} className="biz-feature">
                  <span className="biz-feature__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="biz-feature__icon" aria-hidden>
                    <Icon size={26} weight="duotone" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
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
              <h2 className="band__title">Як це працює</h2>
              <span className="section-tag section-tag--light">ПОТІК</span>
            </div>
            <p className="band__subtitle">
              Від одного матеріалу до мережі каналів — без окремих таблиць.
            </p>
          </div>

          <ol className="biz-steps">
            {page.flow.map((item, i) => (
              <li key={item.title}>
                <strong>{String(i + 1).padStart(2, "0")}</strong>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--faq">
        <div className="container band__inner">
          <div className="biz-plan">
            <div className="biz-plan__copy">
              <div className="heading-row">
                <h2 className="band__title band__title--dark">
                  {page.agency.title}
                </h2>
                <span className="section-tag section-tag--dark">AGENCY</span>
              </div>
              <p className="band__subtitle band__subtitle--dark">
                {page.agency.text}
              </p>
              <ul className="biz-plan__list">
                {page.agency.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} weight="bold" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="biz-plan__aside">
              <p className="biz-plan__price">
                <strong>{page.agency.price}</strong>
                <span>{page.agency.period}</span>
              </p>
              <p className="biz-plan__note">
                Скасувати можна будь-коли. Напишіть {ua.brand.supportUsername}.
              </p>
              <div className="biz-plan__actions">
                <a
                  href={ua.brand.supportUrl}
                  className="btn btn--accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  {page.cta}
                  <span className="btn__icon btn__icon--dark">
                    <ArrowUpRight size={16} weight="bold" />
                  </span>
                </a>
                <Link href="/#pricing" className="btn btn--ghost-dark">
                  Усі тарифи
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
