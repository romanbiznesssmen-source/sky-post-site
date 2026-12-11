import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ua } from "@/content/ua";

export const metadata: Metadata = {
  title: `${ua.pages.privacy.title} · SkyPost`,
  description: ua.pages.privacy.description,
};

export default function PrivacyPage() {
  const page = ua.pages.privacy;

  return (
    <PageShell>
      <section className="subpage__hero">
        <div className="container">
          <div className="heading-row">
            <h1>{page.title}</h1>
            <span className="section-tag section-tag--light">ДОКУМЕНТИ</span>
          </div>
          <p>{page.description}</p>
        </div>
      </section>

      <section className="subpage__section">
        <div className="container privacy-list">
          {page.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
