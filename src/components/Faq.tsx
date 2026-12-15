import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import {
  BrandIcon,
  type BrandKey,
} from "@/components/BrandIcons";
import { ua } from "@/content/ua";

function brandsInText(text: string): BrandKey[] {
  const value = text.toLowerCase();
  const brands: BrandKey[] = [];
  if (value.includes("thread")) brands.push("threads");
  if (value.includes("telegram") || value.includes("tg")) brands.push("telegram");
  if (value.includes("openai") || value.includes("ai-рерайт") || value.includes("рерайт"))
    brands.push("openai");
  return brands;
}

export function Faq() {
  return (
    <section className="band band--faq faq" id="faq">
      <div className="container faq__inner">
        <header className="faq__head">
          <h2 className="faq__title">{ua.faq.title}</h2>
          <p className="faq__lead">
            Короткі відповіді про публікації, джерела, права бота й підписку.
          </p>
        </header>

        <div className="faq-list">
          {ua.faq.items.map((item, i) => {
            const brands = brandsInText(`${item.q} ${item.a}`);
            return (
              <details key={item.q} className="faq-item glass-light" open={i === 0}>
                <summary>
                  <span className="faq-item__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-item__q">
                    {brands.length > 0 ? (
                      <span className="inline-brands faq-item__brands" aria-hidden>
                        {brands.map((brand) => (
                          <BrandIcon key={brand} brand={brand} size={14} title="" />
                        ))}
                      </span>
                    ) : null}
                    {item.q}
                  </span>
                  <span className="faq-item__chev" aria-hidden>
                    <CaretDown size={16} weight="bold" />
                  </span>
                </summary>
                <div className="faq-item__body">
                  <p>{item.a}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
