import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { Activity, ChevronDown, ChevronUp, CircleCheck, CircleX, Clock, CloudOff, FolderKanban, Gauge, Search, TriangleAlert, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { MonitorList } from '../components/MonitorList';
import { Badge, Button, Card, CardHeader, EmptyState, Input, PageHeader, QueryError, Skeleton } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { t, tCheck } from '../i18n';
import { api } from '../lib/api';
import { clock, duration, ms, pct, timeAgo } from '../lib/format';
import type { Incident, Monitor, MonitorStatus } from '../lib/types';

interface DashboardData {
  statusCounts: Partial<Record<MonitorStatus, number>>;
  uptime24h: number | null;
  avgLatency24h: number | null;
  projectCount: number;
  incidents: Incident[];
  incidentWindowDays: number;
}

type Filter = 'all' | 'problems';

/** Resolved incidents shown before "Show more" (ongoing ones are always listed). */
const RESOLVED_PREVIEW = 5;

/** Re-renders every `intervalMs`, so durations and "updated … ago" stay current between refreshes. */
function useNow(intervalMs: number) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

const STAT_NEUTRAL = 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400';

function Stat({ label, value, caption, icon, tone = STAT_NEUTRAL, onClick }: { label: string; value: ReactNode; caption: ReactNode; icon: ReactNode; tone?: string; onClick?: () => void }) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
        <span className={clsx('flex size-8 items-center justify-center rounded-lg', tone)} aria-hidden>
          {icon}
        </span>
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">{value}</div>
      <div className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">{caption}</div>
    </>
  );
  const frame = 'rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/60';
  return onClick ? (
    <button type="button" onClick={onClick} className={clsx(frame, 'text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60')}>
      {body}
    </button>
  ) : (
    <div className={frame}>{body}</div>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-8 w-64 max-w-full" />
      <Skeleton className="mt-3 mb-6 h-4 w-48" />
      <Card className="overflow-hidden">
        <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800/80">
          <Skeleton className="h-4 w-24" />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-4 border-b border-zinc-100 px-5 py-4 last:border-0 dark:border-zinc-800/80">
            <Skeleton className="size-2.5 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-40 max-w-full" />
              <Skeleton className="h-3 w-56 max-w-full" />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function DashboardPage() {
  const { isAdmin } = useAuth();
  const [params, setParams] = useSearchParams();
  const filter: Filter = params.get('filter') === 'problems' ? 'problems' : 'all';
  const search = params.get('q') ?? '';
  const [allIncidents, setAllIncidents] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useNow(5_000);
  const dashboard = useQuery({ queryKey: ['dashboard'], queryFn: () => api.get<DashboardData>('/api/dashboard'), refetchInterval: 15_000 });
  const monitors = useQuery({ queryKey: ['monitors', 'all'], queryFn: () => api.get<{ monitors: Monitor[] }>('/api/monitors').then((r) => r.monitors), refetchInterval: 15_000 });

  /** Filter and search live in the URL: they survive opening a monitor and coming back, and can be linked. */
  const update = (next: { filter?: Filter; q?: string }) =>
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev);
        if (next.filter !== undefined) (next.filter === 'all' ? p.delete('filter') : p.set('filter', next.filter));
        if (next.q !== undefined) (next.q ? p.set('q', next.q) : p.delete('q'));
        return p;
      },
      { replace: true },
    );

  const showProblems = () => {
    update({ filter: 'problems' });
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // "/" focuses the search, as in most tools (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const shown = useMemo(() => {
    let list = monitors.data ?? [];
    if (filter === 'problems') list = list.filter((m) => m.status === 'down' || m.status === 'degraded');
    if (search) list = list.filter((m) => `${m.name} ${m.project?.name}`.toLowerCase().includes(search.toLowerCase()));
    return [...list].sort((a, b) => rank(a.status) - rank(b.status) || a.name.localeCompare(b.name));
  }, [monitors.data, filter, search]);

  const c = dashboard.data?.statusCounts ?? {};
  const n = { up: c.up ?? 0, down: c.down ?? 0, degraded: c.degraded ?? 0, pending: c.pending ?? 0, paused: c.paused ?? 0 };
  const total = n.up + n.down + n.degraded + n.pending + n.paused;
  const active = total - n.paused;
  const problems = n.down + n.degraded;
  const headline =
    total === 0
      ? t('dashboard.headlineNothing')
      : problems > 0
        ? [n.down && t('dashboard.countDown', n.down), n.degraded && t('dashboard.countDegraded', n.degraded)].filter(Boolean).join(', ')
        : active === 0
          ? t('dashboard.headlineAllPaused')
          : n.pending > 0
            ? [t('dashboard.countUp', n.up), t('dashboard.countPending', n.pending)].join(', ')
            : t('dashboard.headlineAllUp', active);

  // The browser tab (or home-screen app) shows the problem without opening the page.
  useEffect(() => {
    if (!dashboard.data || problems === 0) return;
    const previous = document.title;
    document.title = `${headline} · Uptime Monitor`;
    return () => {
      document.title = previous;
    };
  }, [dashboard.data, problems, headline]);

  if (dashboard.isLoading || monitors.isLoading) return <DashboardSkeleton />;
  if (!dashboard.data || !monitors.data) {
    return (
      <QueryError
        error={dashboard.error ?? monitors.error}
        onRetry={() => {
          void dashboard.refetch();
          void monitors.refetch();
        }}
      />
    );
  }
  const d = dashboard.data;
  const ongoing = d.incidents.filter((i) => !i.resolved_at);
  const resolved = d.incidents.filter((i) => i.resolved_at);
  const visibleResolved = allIncidents ? resolved : resolved.slice(0, RESOLVED_PREVIEW);
  const stale = dashboard.isError || monitors.isError;
  const updatedAt = new Date(Math.min(dashboard.dataUpdatedAt, monitors.dataUpdatedAt)).toISOString();
  const counts = [
    n.up && t('dashboard.countUp', n.up),
    n.down && t('dashboard.countDown', n.down),
    n.degraded && t('dashboard.countDegraded', n.degraded),
    n.pending && t('dashboard.countPending', n.pending),
    n.paused && t('dashboard.countPaused', n.paused),
  ].filter(Boolean) as string[];
  const HeadIcon = n.down > 0 ? CircleX : n.degraded > 0 ? TriangleAlert : CircleCheck;
  const headTone = n.down > 0 ? 'text-rose-600 dark:text-rose-400' : n.degraded > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400';

  return (
    <>
      <PageHeader
        title={
          <span className="inline-flex max-w-full items-center gap-2">
            {total > 0 && active > 0 && <HeadIcon className={clsx('size-6 shrink-0', headTone)} aria-hidden />}
            <span className="truncate">{headline}</span>
          </span>
        }
        description={
          <div className="space-y-1">
            {total > 0 && (
              <p className="sm:hidden">
                {problems > 0 ? (
                  <button type="button" onClick={showProblems} className="-mx-1 -my-3 rounded px-1 py-3 text-left text-zinc-600 underline decoration-zinc-300 underline-offset-4 dark:text-zinc-300 dark:decoration-zinc-600">
                    {counts.join(' · ')}
                  </button>
                ) : (
                  counts.join(' · ')
                )}
              </p>
            )}
            {stale ? (
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-rose-700 dark:text-rose-400" role="status">
                <CloudOff className="size-4 shrink-0" aria-hidden />
                {t('dashboard.stale', timeAgo(updatedAt))}
                <button
                  type="button"
                  onClick={() => {
                    void dashboard.refetch();
                    void monitors.refetch();
                  }}
                  className="py-1 underline underline-offset-4"
                >
                  {t('common.retry')}
                </button>
              </p>
            ) : (
              <p className="tabular-nums">{t('dashboard.updated', timeAgo(updatedAt))}</p>
            )}
            {n.degraded > 0 && (
              <p>
                {t('dashboard.degradedHint')}{' '}
                <Link to="/guide#statuses" className="text-zinc-700 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100">
                  {t('dashboard.statusesGuide')}
                </Link>
              </p>
            )}
          </div>
        }
      />

      {total > 0 && (
        <div className="mb-6 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-4">
          <Stat
            label={t('dashboard.statUp')}
            value={`${n.up}/${active}`}
            caption={n.paused ? t('dashboard.countPaused', n.paused) : n.pending ? t('dashboard.countPending', n.pending) : ' '}
            icon={<CircleCheck className="size-4" />}
          />
          <Stat
            label={t('dashboard.statDown')}
            value={n.down}
            caption={n.degraded ? t('dashboard.countDegraded', n.degraded) : t('dashboard.noneDegraded')}
            icon={<CircleX className="size-4" />}
            tone={
              n.down > 0
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                : n.degraded > 0
                  ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
                  : undefined
            }
            onClick={problems > 0 ? showProblems : undefined}
          />
          <Stat label={t('dashboard.statUptime')} value={pct(d.uptime24h)} caption={t('dashboard.statAverage')} icon={<Activity className="size-4" />} />
          <Stat label={t('dashboard.statResponse')} value={ms(d.avgLatency24h)} caption={t('dashboard.statAverage')} icon={<Gauge className="size-4" />} />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div ref={listRef} className="min-w-0 scroll-mt-20 xl:col-span-2">
          <Card className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-zinc-100 px-4 py-3 sm:flex-row sm:items-center sm:px-5 dark:border-zinc-800/80">
              <h2 className="flex-1 text-sm font-semibold">{t('dashboard.monitors')}</h2>
              <div className="flex gap-2">
                <div className="relative min-w-0 flex-1 sm:w-52 sm:flex-none">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" aria-hidden />
                  <Input
                    ref={searchRef}
                    type="search"
                    aria-label={t('dashboard.searchLabel')}
                    placeholder={t('common.search')}
                    value={search}
                    onChange={(e) => update({ q: e.target.value })}
                    onKeyDown={(e) => e.key === 'Escape' && (update({ q: '' }), e.currentTarget.blur())}
                    className="h-11 pr-10 pl-9 sm:h-8 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => {
                        update({ q: '' });
                        searchRef.current?.focus();
                      }}
                      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-zinc-400 hover:text-zinc-700 sm:w-8 dark:hover:text-zinc-200"
                      aria-label={t('dashboard.clearSearch')}
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
                <div role="radiogroup" aria-label={t('dashboard.filterLabel')} className="flex shrink-0 rounded-lg bg-zinc-100 p-0.5 text-xs font-medium dark:bg-zinc-800">
                  {(['all', 'problems'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      role="radio"
                      aria-checked={filter === f}
                      onClick={() => update({ filter: f })}
                      className={clsx(
                        'inline-flex h-10 items-center gap-1.5 rounded-md px-3 transition-colors sm:h-7 sm:px-2.5',
                        filter === f ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
                      )}
                    >
                      {f === 'all' ? t('dashboard.filterAll') : t('dashboard.filterProblems')}
                      {f === 'problems' && problems > 0 && <span className="tabular-nums">{problems}</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {total === 0 ? (
              <EmptyState
                icon={<FolderKanban className="size-5" />}
                title={t('dashboard.noMonitors')}
                description={isAdmin ? t('dashboard.noMonitorsAdmin') : t('dashboard.noMonitorsUser')}
                action={
                  isAdmin && (
                    <Link to="/projects">
                      <Button variant="primary">{t('dashboard.goToProjects')}</Button>
                    </Link>
                  )
                }
              />
            ) : shown.length === 0 ? (
              filter === 'problems' && !search ? (
                <EmptyState
                  icon={<CircleCheck className="size-5" />}
                  title={t('dashboard.nothingDown')}
                  description={t('dashboard.nothingDownHint')}
                  action={<Button onClick={() => update({ filter: 'all' })}>{t('dashboard.filterAll')}</Button>}
                />
              ) : (
                <div className="flex flex-col items-center gap-3 px-5 py-10 text-center">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('dashboard.noMatch', search)}</p>
                  <Button size="sm" onClick={() => update({ filter: 'all', q: '' })}>
                    {t('dashboard.clearFilters')}
                  </Button>
                </div>
              )
            ) : (
              <MonitorList monitors={shown} showProject />
            )}
          </Card>
        </div>

        <Card className="flex min-w-0 flex-col self-start overflow-hidden">
          <CardHeader
            title={t('dashboard.incidents')}
            description={t('dashboard.incidentsWindow', d.incidentWindowDays)}
            actions={ongoing.length > 0 && <Badge tone="red">{t('dashboard.ongoingCount', ongoing.length)}</Badge>}
          />
          {d.incidents.length === 0 ? (
            <EmptyState icon={<CircleCheck className="size-5" />} title={t('dashboard.noIncidents')} description={t('dashboard.noIncidentsWindow', d.incidentWindowDays)} />
          ) : (
            <>
              <ul className={clsx('divide-y divide-zinc-100 dark:divide-zinc-800/80', allIncidents && 'max-h-[32rem] overflow-y-auto')}>
                {[...ongoing, ...visibleResolved].map((i) => (
                  <li key={i.id}>
                    <Link to={`/monitors/${i.monitor_id}`} className="block px-5 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/30">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium">{i.monitor_name}</span>
                        {i.resolved_at ? (
                          <span className="shrink-0 text-xs text-emerald-700 dark:text-emerald-400">{t('dashboard.resolved')}</span>
                        ) : (
                          <span className="shrink-0 text-xs font-medium text-rose-700 dark:text-rose-400">{t('dashboard.ongoing')}</span>
                        )}
                      </div>
                      {i.cause && <p className="mt-0.5 line-clamp-2 text-xs break-words text-zinc-500 dark:text-zinc-400">{tCheck(i.cause)}</p>}
                      <p className="mt-1 flex items-center gap-1 text-xs text-zinc-600 tabular-nums dark:text-zinc-300">
                        <Clock className="size-3 shrink-0" aria-hidden />
                        {i.resolved_at
                          ? t('dashboard.lasted', { ago: timeAgo(i.resolved_at), duration: duration(i.started_at, i.resolved_at) })
                          : t('monitorList.downFor', { duration: duration(i.started_at), since: clock(i.started_at) })}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
              {resolved.length > RESOLVED_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setAllIncidents((v) => !v)}
                  className="flex min-h-11 w-full items-center justify-center gap-1 border-t border-zinc-100 px-5 py-3 text-xs font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800/80 dark:text-zinc-400 dark:hover:bg-zinc-800/30 dark:hover:text-zinc-200"
                >
                  {allIncidents ? (
                    <>
                      {t('dashboard.showLess')} <ChevronUp className="size-3.5" aria-hidden />
                    </>
                  ) : (
                    <>
                      {t('dashboard.showMore', resolved.length - RESOLVED_PREVIEW)} <ChevronDown className="size-3.5" aria-hidden />
                    </>
                  )}
                </button>
              )}
            </>
          )}
        </Card>
      </div>
    </>
  );
}

function rank(s: MonitorStatus) {
  return { down: 0, degraded: 1, pending: 2, up: 3, paused: 4 }[s];
}
