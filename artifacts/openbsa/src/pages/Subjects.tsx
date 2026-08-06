import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLocation } from 'wouter';
import PageHeader from '@/components/PageHeader';
import SubjectCard from '@/components/SubjectCard';
import { subjects } from '@/data/openbsa';

export default function Subjects() {
  const [query, setQuery] = useState('');
  const [, setLocation] = useLocation();
  const filtered = useMemo(() => subjects.filter((subject) => `${subject.name} ${subject.code}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <div><PageHeader eyebrow="Your curriculum" title="Subject library" description="A focused index of the work ahead. Start anywhere, return often, and let progress compound." action={{ label: 'Browse roadmap', onClick: () => setLocation('/roadmap') }} /><div className="mb-7 flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(e) => setQuery(e.target.value)} data-testid="input-search-subjects" placeholder="Find a subject or code..." className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:ring-2 focus:ring-primary/10" /></label><button data-testid="button-filter-subjects" onClick={() => setQuery('')} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-muted-foreground hover:text-foreground"><SlidersHorizontal size={16} /> {query ? 'Clear search' : 'All subjects'}</button></div>{filtered.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((subject, index) => <div key={subject.id} className={`animate-rise animate-rise-delay-${Math.min(index % 4, 3)}`}><SubjectCard subject={subject} /></div>)}</div> : <div className="openbsa-grid rounded-3xl border border-dashed border-border py-20 text-center"><Search size={24} className="mx-auto text-muted-foreground" /><h2 className="mt-4 font-serif text-2xl font-semibold">No subject found</h2><p className="mt-2 text-sm text-muted-foreground">Try a different title or course code.</p></div>}</div>;
}