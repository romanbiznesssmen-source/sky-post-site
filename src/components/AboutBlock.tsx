import Image from "next/image";
import {
  ShieldCheck,
  Sparkle,
  Lightning,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const valueIcons = [ShieldCheck, Sparkle, Lightning];

export function AboutBlock() {
  return (
    <section className="band band--about" id="about">
      <div className="container band__inner">
        <div className="band__header band__header--about">
          <div className="band__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">{ua.about.title}</h2>
              <span className="section-tag section-tag--dark">{ua.about.tag}</span>
            </div>
            <p className="band__subtitle band__subtitle--dark">{ua.about.text}</p>
          </div>
          <div className="band__collage" aria-hidden>
            <Image
              src="/media/everyone/business/desk.jpg"
              alt=""
              width={420}
              height={320}
              className="band__collage-main"
            />
            <Image
              src="/media/connects/skypost/chan-1.jpg"
              alt=""
              width={160}
              height={160}
              className="band__collage-float"
            />
          </div>
        </div>

        <div className="band__grid band__grid--3">
          {ua.about.values.map((item, i) => {
            const Icon = valueIcons[i] ?? ShieldCheck;
            return (
              <article key={item.title} className="band-card band-card--light band-card--rich">
                <div className="band-card__icon band-card__icon--light" aria-hidden>
                  <Icon size={28} weight="duotone" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
