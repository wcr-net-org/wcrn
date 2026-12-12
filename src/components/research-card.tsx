import { ArrowUpRight } from 'lucide-react';
import type { ResearchPaper } from '@/lib/content';
import { researchPresentation } from '@/lib/public-links';

export function ResearchCard({ paper }: { paper: ResearchPaper }) {
  const { summary, paperUrl } = researchPresentation(paper.excerpt, paper.paperUrl);
  const date = new Date(paper.date);
  const dateLabel = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const content = (
    <>
      <span className="w-fit rounded-full bg-brand-accent/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-accent">{paper.topic}</span>
      <h3 className="mt-3 break-words text-lg font-semibold leading-snug text-brand-green">{paper.title}</h3>
      <p className="mt-1 break-words text-sm text-muted-foreground">{paper.author}{dateLabel && ` · ${dateLabel}`}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed [overflow-wrap:anywhere]">{summary || 'A short summary will be available soon.'}</p>
      {paperUrl && <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent group-hover:underline">Read research paper <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></span>}
    </>
  );
  const classes = 'flex h-full min-w-0 flex-col rounded-lg border bg-card p-6 shadow-sm';
  return paperUrl ? (
    <a href={paperUrl} target="_blank" rel="noopener noreferrer" className={`${classes} group transition hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent`}>{content}</a>
  ) : <article className={classes}>{content}</article>;
}
