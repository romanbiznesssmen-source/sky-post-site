import Image from "next/image";
import {
  CheckCircle,
  PaperPlaneTilt,
  CopySimple,
  CalendarBlank,
  ArrowsLeftRight,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

const scenarios = [
  {
    ...ua.connects.scenarios[0],
    icon: PaperPlaneTilt,
    leftPhoto: "/media/connects/skypost/post-1.jpg",
    rightPhoto: "/media/connects/skypost/chan-1.jpg",
    leftAvatar: "/media/connects/skypost/chan-2.jpg",
    rightAvatar: "/media/connects/skypost/chan-3.jpg",
  },
  {
    ...ua.connects.scenarios[1],
    icon: CalendarBlank,
    leftPhoto: "/media/connects/skypost/post-2.jpg",
    rightPhoto: "/media/connects/skypost/chan-2.jpg",
    leftAvatar: "/media/connects/skypost/chan-1.jpg",
    rightAvatar: "/media/connects/skypost/chan-3.jpg",
  },
  {
    ...ua.connects.scenarios[2],
    icon: CopySimple,
    leftPhoto: "/media/connects/skypost/post-3.jpg",
    rightPhoto: "/media/connects/skypost/chan-3.jpg",
    leftAvatar: "/media/connects/skypost/chan-1.jpg",
    rightAvatar: "/media/connects/skypost/chan-2.jpg",
  },
] as const;

export function Connects() {
  return (
    <section className="connects screen" id="connects">
      <div className="container connects__inner">
        <div className="connects__left">
          <div className="connects__intro">
            <div className="heading-row">
              <h2 className="connects__title">
                {ua.connects.titleLine1}
                <br />
                {ua.connects.titleLine2}
              </h2>
              <span className="section-tag section-tag--dark">
                {ua.connects.tag}
              </span>
            </div>

            <div className="connects__icons">
              <span>
                <PaperPlaneTilt size={18} weight="fill" />
              </span>
              <span>
                <CopySimple size={18} weight="fill" />
              </span>
              <span className="is-active">
                <ArrowsLeftRight size={18} weight="bold" />
              </span>
            </div>
          </div>

          <div className="connects__copy">
            <p className="connects__lead">{ua.connects.lead}</p>
            <p className="connects__text">{ua.connects.text}</p>
            <p className="connects__footer">{ua.connects.footer}</p>
            <a
              href={ua.brand.botUrl}
              className="btn btn--accent connects__cta"
              target="_blank"
              rel="noreferrer"
            >
              Запустити бота
            </a>
          </div>
        </div>

        <div className="connects__collage">
          {scenarios.map((pair, index) => {
            const BadgeIcon = pair.icon;
            const cards = [
              {
                ...pair.left,
                photo: pair.leftPhoto,
                avatar: pair.leftAvatar,
                side: "left" as const,
              },
              {
                ...pair.right,
                photo: pair.rightPhoto,
                avatar: pair.rightAvatar,
                side: "right" as const,
              },
            ];

            return (
              <div
                key={pair.badge}
                className={`connects__pair connects__pair--${index + 1}`}
              >
                <span className="connects__badge">
                  <BadgeIcon size={16} weight="fill" />
                  {pair.badge}
                </span>
                <span className="connects__flow" aria-hidden>
                  <ArrowsLeftRight size={18} weight="bold" />
                </span>

                {cards.map((card) => (
                  <article
                    key={`${pair.badge}-${card.role}`}
                    className={`connects-card connects-card--${card.side}`}
                  >
                    <div className="connects-card__meta">
                      <Image
                        src={card.avatar}
                        alt=""
                        width={34}
                        height={34}
                        className="connects-card__avatar"
                      />
                      <div className="connects-card__text">
                        <span className="connects-card__role">{card.role}</span>
                        <div className="connects-card__title-row">
                          <strong>{card.title}</strong>
                        </div>
                        <span className="connects-card__detail">{card.detail}</span>
                      </div>
                    </div>
                    <div className="connects-card__photo">
                      <Image src={card.photo} alt="" fill sizes="280px" />
                      <span className="connects-card__status">
                        <CheckCircle size={12} weight="fill" />
                        {pair.badge.replace("!", "")}
                      </span>
                    </div>
                    <p className="connects-card__caption">{card.caption}</p>
                  </article>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
