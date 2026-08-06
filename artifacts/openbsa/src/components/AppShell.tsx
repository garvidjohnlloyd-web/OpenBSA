import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { BookOpen, ChevronLeft, ChevronRight, Compass, LayoutDashboard, Library, Menu, Settings, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type AppShellProps = { children: React.ReactNode };

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/roadmap', label: 'Roadmap', icon: Compass },
  { href: '/subjects', label: 'Subjects', icon: BookOpen },
  { href: '/resources', label: 'Resources', icon: Library },
  { href: '/dashboard', label: 'Dashboard', icon: Sparkles },
];

export default function AppShell({ children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      {mobileOpen && <button aria-label="Close navigation" data-testid="button-close-mobile-nav" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-foreground/25 backdrop-blur-sm md:hidden" />}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300 md:translate-x-0',
        collapsed ? 'w-[76px]' : 'w-[252px]',
        mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      )}>
        <div className={cn('flex h-[86px] items-center border-b border-sidebar-border px-5', collapsed ? 'justify-center px-0' : 'justify-between')}>
          <Link href="/" data-testid="link-brand" className="group flex items-center gap-3">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_8px_24px_hsl(var(--sidebar-primary)/.18)]">
              <span className="absolute inset-2 rounded-md border-2 border-sidebar-primary-foreground/80" />
              <span className="absolute bottom-[10px] left-[13px] h-[2px] w-4 rotate-45 bg-sidebar-primary-foreground" />
            </span>
            {!collapsed && <span><span className="block font-serif text-[23px] font-semibold tracking-[-.04em]">OpenBSA</span><span className="block font-mono text-[9px] uppercase tracking-[.2em] text-sidebar-foreground/50">study companion</span></span>}
          </Link>
          <button onClick={() => setMobileOpen(false)} aria-label="Close navigation" data-testid="button-close-nav" className="rounded-lg p-2 text-sidebar-foreground/50 hover:bg-sidebar-accent hover:text-sidebar-foreground md:hidden"><X size={18} /></button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-7">
          {!collapsed && <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[.18em] text-sidebar-foreground/40">Your desk</p>}
          {navItems.map((item) => {
            const active = item.href === '/' ? location === '/' : location.startsWith(item.href);
            const Icon = item.icon;
            return <Link href={item.href} key={item.href} data-testid={`link-nav-${item.label.toLowerCase()}`} className={cn('group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200', active ? 'bg-sidebar-accent text-sidebar-foreground' : 'text-sidebar-foreground/58 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground', collapsed && 'justify-center px-0')}>
              {active && <span className="absolute left-0 h-5 w-0.5 rounded-full bg-sidebar-primary" />}
              <Icon size={18} strokeWidth={active ? 2.3 : 1.8} className={cn('shrink-0', active && 'text-sidebar-primary')} />
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && active && <span className="ml-auto size-1.5 rounded-full bg-sidebar-primary" />}
            </Link>;
          })}
          <div className="my-6 border-t border-sidebar-border" />
          <Link href="/settings" data-testid="link-nav-settings" className={cn('group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-sidebar-foreground/58 transition-all hover:bg-sidebar-accent/70 hover:text-sidebar-foreground', location.startsWith('/settings') && 'bg-sidebar-accent text-sidebar-foreground', collapsed && 'justify-center px-0')}>
            <Settings size={18} strokeWidth={1.8} className={location.startsWith('/settings') ? 'text-sidebar-primary' : ''} />
            {!collapsed && <span>Settings</span>}
          </Link>
        </nav>

        <div className={cn('border-t border-sidebar-border p-4', collapsed ? 'px-3' : '')}>
          <div className={cn('flex items-center gap-3 rounded-xl bg-sidebar-accent/70 p-2.5', collapsed && 'justify-center px-1')}>
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-sidebar-primary font-serif text-lg font-semibold text-sidebar-primary-foreground">M</div>
            {!collapsed && <div className="min-w-0"><p className="truncate text-[12px] font-semibold">Maria Santos</p><p className="truncate text-[10px] text-sidebar-foreground/45">BS Accountancy · Year 2</p></div>}
          </div>
          {!collapsed && <p className="mt-4 px-1 font-mono text-[9px] uppercase tracking-[.12em] text-sidebar-foreground/30">v0.1 · built for the long game</p>}
        </div>
      </aside>

      <div className={cn('min-h-[100dvh] transition-[padding] duration-300 md:pl-[252px]', collapsed && 'md:pl-[76px]')}>
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-border/70 bg-background/85 px-5 backdrop-blur-xl md:px-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} aria-label="Open navigation" data-testid="button-open-mobile-nav" className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:text-foreground md:hidden"><Menu size={18} /></button>
            <button onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar" data-testid="button-toggle-sidebar" className="hidden rounded-lg border border-border bg-card p-2 text-muted-foreground transition-colors hover:text-foreground md:block">{collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}</button>
            <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"><span className="font-mono text-[10px] uppercase tracking-[.12em]">Philippines</span><span className="text-border">/</span><span>Accountancy study desk</span></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 sm:flex"><span className="size-1.5 animate-pulse-soft rounded-full bg-primary" /><span className="font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">Focus mode ready</span></div>
            <Link href="/settings" data-testid="link-header-settings" className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"><Settings size={16} /></Link>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-11">{children}</main>
      </div>
    </div>
  );
}