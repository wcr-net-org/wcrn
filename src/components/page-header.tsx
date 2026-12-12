import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: Props) {
  return (
    <section
      className="border-b"
      style={{
        backgroundColor: "color-mix(in oklab, var(--brand-cream) 60%, white)",
        borderColor: "color-mix(in oklab, var(--brand-dark) 12%, transparent)",
      }}
    >
      <div className="container-wcrn py-14 md:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1
          className="mt-3 text-4xl font-bold md:text-5xl"
          style={{ fontFamily: "var(--font-display)", color: "var(--brand-green)" }}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
