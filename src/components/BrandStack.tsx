import { OpenAIIcon, TelegramIcon, ThreadsIcon } from "@/components/BrandIcons";

const brands = [
  {
    key: "threads",
    name: "Threads",
    detail: "джерела контенту",
    Icon: ThreadsIcon,
  },
  {
    key: "telegram",
    name: "Telegram",
    detail: "канали й публікація",
    Icon: TelegramIcon,
  },
  {
    key: "openai",
    name: "OpenAI",
    detail: "AI-рерайт тексту",
    Icon: OpenAIIcon,
  },
] as const;

export function BrandStack() {
  return (
    <section className="brand-stack" aria-label="Інтеграції">
      <div className="container">
        <div className="brand-stack__inner">
          <div className="brand-stack__rail" aria-hidden />
          <p className="brand-stack__label">Працює з</p>
          <ul className="brand-stack__list">
            {brands.map(({ key, name, detail, Icon }) => (
              <li key={key} className="brand-stack__item glass-chip">
                <span className="brand-stack__icon" aria-hidden>
                  <Icon size={18} title="" />
                </span>
                <span className="brand-stack__copy">
                  <strong>{name}</strong>
                  <span>{detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="brand-stack__rail brand-stack__rail--end" aria-hidden />
        </div>
      </div>
    </section>
  );
}
