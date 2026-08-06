import { ArrowUpRight } from 'lucide-react';

type PageHeaderProps = { eyebrow: string; title: string; description?: string; action?: { label: string; onClick: () => void } };

export default function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
    <div className="animate-rise">
      <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-primary">{eyebrow}</p>
      <h1 className="font-serif text-4xl font-semibold tracking-[-.045em] text-balance md:text-5xl">{title}</h1>
      {description && <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>}
    </div>
    {action && <button onClick={action.onClick} data-testid="button-page-action" className="group flex items-center gap-2 self-start rounded-xl border border-primary/25 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/15 md:self-auto">{action.label}<ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>}
  </div>;
}