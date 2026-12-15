import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { OpenAIIcon } from "@/components/BrandIcons";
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
      <span className="v-insert ai-rewrite__v-insert" aria-hidden />
      <div className="container band__inner">
        <div className="ai-rewrite__layout">
          <div className="ai-rewrite__copy">
            <div className="ai-rewrite__brand glass-chip">
              <span className="brand-mark brand-mark--openai brand-mark--light" aria-hidden>
                <OpenAIIcon size={16} title="" />
              </span>
              <span>OpenAI · AI-рерайт</span>
            </div>
            <h2 className="band__title band__title--dark">{ua.ai.title}</h2>
            <p className="band__subtitle band__subtitle--dark">{ua.ai.text}</p>

            <p className="ai-rewrite__note glass-light">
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
            <article className="ai-compare__card glass-light">
              <header className="ai-compare__label">
                <span className="ai-compare__dot" aria-hidden />
                До
              </header>
              <p>{ua.ai.before}</p>
            </article>

            <div className="ai-compare__bridge" aria-hidden>
              <span className="ai-compare__bridge-line" />
              <span className="ai-compare__bridge-icon">
                <OpenAIIcon size={16} title="" />
              </span>
              <span className="ai-compare__bridge-line" />
            </div>

            <article className="ai-compare__card ai-compare__card--after glass-light">
              <header className="ai-compare__label ai-compare__label--after">
                <span className="ai-compare__dot ai-compare__dot--after" aria-hidden />
                Після OpenAI
              </header>
              <p>{ua.ai.after}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
