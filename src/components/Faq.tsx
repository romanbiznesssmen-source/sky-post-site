import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

export function Faq() {
  return (
    <section className="band band--faq faq" id="faq">
      <div className="container faq__inner">
        <header className="faq__head">
          <div className="heading-row">
            <h2 className="faq__title">{ua.faq.title}</h2>
            <span className="section-tag section-tag--dark">{ua.faq.tag}</span>
          </div>
          <p className="faq__lead">
            Короткі відповіді про публікації, джерела, права бота й підписку.
          </p>
        </header>

        <div className="faq-list">
          {ua.faq.items.map((item, i) => (
            <details key={item.q} className="faq-item" open={i === 0}>
              <summary>
                <span className="faq-item__index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="faq-item__q">{item.q}</span>
                <span className="faq-item__chev" aria-hidden>
                  <CaretDown size={16} weight="bold" />
                </span>
              </summary>
              <div className="faq-item__body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
