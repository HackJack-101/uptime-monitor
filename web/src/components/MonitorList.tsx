import clsx from 'clsx';
import { ChevronRight, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router';
import { t, tCheck } from '../i18n';
import { clock, duration, ms, pct, STATUS_LABEL, timeAgo } from '../lib/format';
import type { Monitor } from '../lib/types';
import { HeartbeatBar } from './charts';
import { StatusDot } from './ui';

/** "Down for 2h 14m · since 09:12" for a monitor that is down or degraded, null otherwise. */
function problemLine(m: Monitor): string | null {
  if ((m.status !== 'down' && m.status !== 'degraded') || !m.status_changed_at) return null;
  const p = { duration: duration(m.status_changed_at), since: clock(m.status_changed_at) };
  return m.status === 'down' ? t('monitorList.downFor', p) : t('monitorList.degradedFor', p);
}

export function MonitorList({ monitors, showProject }: { monitors: Monitor[]; showProject?: boolean }) {
  return (
    <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
      {monitors.map((m) => {
        const problem = problemLine(m);
        const failing = m.status === 'down' || m.status === 'degraded';
        const certSoon = m.cert_days_remaining !== null && m.cert_days_remaining < 14;
        return (
          <li key={m.id}>
            <Link to={`/monitors/${m.id}`} className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-zinc-50 sm:gap-4 sm:px-5 dark:hover:bg-zinc-800/30">
              <StatusDot status={m.status} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={clsx('truncate font-medium', !m.enabled && 'text-zinc-500 dark:text-zinc-400')}>{m.name}</span>
                  <span className="sr-only">· {STATUS_LABEL[m.status]}</span>
                  <span className="hidden rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 sm:inline dark:bg-zinc-800 dark:text-zinc-400">{m.type}</span>
                  {certSoon && (
                    <span
                      className="inline-flex shrink-0 items-center gap-1 rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-700 tabular-nums dark:bg-zinc-800 dark:text-zinc-300"
                      title={t('monitorList.certExpires', m.cert_days_remaining!)}
                    >
                      <ShieldAlert className="size-3" aria-hidden />
                      {t('monitorList.certBadge', m.cert_days_remaining!)}
                    </span>
                  )}
                </div>
                {problem && (
                  <p className={clsx('mt-0.5 text-xs font-medium tabular-nums', m.status === 'down' ? 'text-rose-700 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400')}>
                    {problem}
                  </p>
                )}
                {/* Failing rows let the error wrap (up to 3 lines) so the useful end (host, port, code) stays readable. */}
                <p className={clsx('mt-0.5 text-xs text-zinc-500 dark:text-zinc-400', failing ? 'line-clamp-3 break-words' : 'truncate')}>
                  {showProject && m.project && (
                    <span className="mr-1.5 inline-flex items-center gap-1.5 align-middle">
                      <span className="size-2 rounded-sm" style={{ background: m.project.color }} aria-hidden />
                      {m.project.name}
                      <span className="text-zinc-300 dark:text-zinc-700" aria-hidden>
                        ·
                      </span>
                    </span>
                  )}
                  <span className="align-middle">
                    {m.status === 'paused' ? STATUS_LABEL.paused : `${m.last_message ? tCheck(m.last_message) : t('monitorList.waiting')} · ${timeAgo(m.last_check_at)}`}
                  </span>
                </p>
              </div>
              {m.status !== 'paused' && <HeartbeatBar beats={m.heartbeats ?? []} slots={12} compact className="w-14 shrink-0 md:hidden" />}
              <HeartbeatBar beats={m.heartbeats ?? []} slots={30} className="hidden w-48 md:flex xl:w-64" />
              <div className="hidden w-20 text-right sm:block">
                <div className="text-sm font-medium tabular-nums">{pct(m.uptime24h)}</div>
                <div className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">{ms(m.last_latency_ms)}</div>
              </div>
              <ChevronRight className="size-4 shrink-0 text-zinc-300 transition-transform group-hover:translate-x-0.5 dark:text-zinc-600" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
