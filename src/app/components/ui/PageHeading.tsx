type PageHeadingProps = {
  title: string;
  description?: string;
};

export function PageHeading({ title, description }: PageHeadingProps) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 max-w-2xl text-lg text-foreground-soft">
          {description}
        </p>
      ) : null}
    </section>
  );
}