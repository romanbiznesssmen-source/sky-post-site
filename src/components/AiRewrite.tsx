import Link from "next/link";
import {
  ArrowUpRight,
  MagicWand,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { ua } from "@/content/ua";

type AiRewriteProps = {
  note?: string;
  showInstructions?: boolean;
};

export function AiRewrite({
  note = ua.ai.note,
  showInstructions = false,
}: AiRewriteProps) {
  return (
    <section className="band band--about ai-rewrite" id="ai">
      <div className="container band__inner">
        <div className="ai-rewrite__layout">
          <div className="ai-rewrite__copy">
            <div className="heading-row">
              <h2 className="band__title band__title--dark">{ua.ai.title}</h2>
              <span className="section-tag section-tag--dark">{ua.ai.tag}</span>
            </div>
            <p className="band__subtitle band__subtitle--dark">{ua.ai.text}</p>

            <p className="ai-rewrite__note">
              <ShieldCheck size={18} weight="bold" aria-hidden />
              <span>{note}</span>
            </p>

            <div className="ai-rewrite__actions">
              {showInstructions ? (
                <Link href="/instructions" className="btn btn--ghost-dark">
                  Повна інструкція
                </Link>
              ) : null}
              <a
                href={ua.brand.botUrl}
                className="btn btn--accent"
                target="_blank"
                rel="noreferrer"
              >
                {ua.nav.cta}
                <span className="btn__icon btn__icon--dark">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </a>
            </div>
          </div>

          <div className="ai-compare" aria-label="Приклад AI-рерайту">
            <article className="ai-compare__card">
              <header className="ai-compare__label">
                <span className="ai-compare__dot" aria-hidden />
                До
              </header>
              <p>{ua.ai.before}</p>
            </article>

            <div className="ai-compare__bridge" aria-hidden>
              <span className="ai-compare__bridge-line" />
              <span className="ai-compare__bridge-icon">
                <MagicWand size={18} weight="fill" />
              </span>
              <span className="ai-compare__bridge-line" />
            </div>

            <article className="ai-compare__card ai-compare__card--after">
              <header className="ai-compare__label ai-compare__label--after">
                <span className="ai-compare__dot ai-compare__dot--after" aria-hidden />
                Після AI
              </header>
              <p>{ua.ai.after}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
