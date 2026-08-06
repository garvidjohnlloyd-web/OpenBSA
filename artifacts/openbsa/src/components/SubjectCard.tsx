import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'wouter';
import type { Subject } from '@/data/openbsa';
import { cn } from '@/lib/utils';

const toneMap: Record<string, string> = { sage: 'bg-emerald-100 text-emerald-800', amber: 'bg-amber-100 text-amber-800', blue: 'bg-sky-100 text-sky-800', rose: 'bg-rose-100 text-rose-800', violet: 'bg-violet-100 text-violet-800', teal: 'bg-teal-100 text-teal-800', orange: 'bg-orange-100 text-orange-800', indigo: 'bg-indigo-100 text-indigo-800', cyan: 'bg-cyan-100 text-cyan-800', yellow: 'bg-yellow-100 text-yellow-800', emerald: 'bg-emerald-100 text-emerald-800', sky: 'bg-sky-100 text-sky-800', slate: 'bg-slate-200 text-slate-700', gold: 'bg-amber-100 text-amber-800' };

export default function SubjectCard({ subject }: { subject: Subject }) {
  return <Link href={`/subjects/${subject.id}`} data-testid={`card-subject-${subject.id}`} className="group relative flex min-h-[224px] flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_5px_20px_hsl(var(--foreground)/.025)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_14px_34px_hsl(var(--foreground)/.08)]">
    <div className="flex items-start justify-between"><span className={cn('rounded-md px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[.12em]', toneMap[subject.tone])}>{subject.code}</span><span className="grid size-8 place-items-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={15} /></span></div>
    <div className="mt-auto"><p className="mb-2 font-mono text-[9px] uppercase tracking-[.14em] text-muted-foreground">{subject.stage}</p><h3 className="max-w-[220px] font-serif text-[22px] font-semibold leading-[1.05] tracking-[-.025em]">{subject.name}</h3><p className="mt-3 text-xs leading-5 text-muted-foreground">{subject.description}</p></div>
    <div className="mt-5 flex items-center gap-3"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-500 group-hover:bg-sidebar-primary" style={{ width: `${subject.progress}%` }} /></div><span className="font-mono text-[10px] text-muted-foreground">{subject.progress}%</span></div>
    <BookOpen size={82} strokeWidth={.6} className="pointer-events-none absolute -bottom-5 -right-5 text-foreground/[.035] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
  </Link>;
}