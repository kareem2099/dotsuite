type Props = {
  app: string;
  title: string;
  intro?: string;
  updated: string;
  sections: readonly (readonly string[])[];
};

export default function PrivacyArticle({ app, title, intro, updated, sections }: Props) {
  return (
    <article id={app} className="rounded-2xl border border-(--card-border) bg-(--card-bg) p-5 sm:p-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 break-words">{title}</h1>
      {intro && <p className="text-(--text-muted) leading-8">{intro}</p>}
      <p className="text-sm text-(--text-muted) mt-3">{updated}</p>
      <div id={`${app}-data`} className="mt-8 space-y-7 scroll-mt-28">
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="text-xl font-semibold mb-3">{heading}</h2>
            <p className="text-(--text-muted) leading-8">{text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
