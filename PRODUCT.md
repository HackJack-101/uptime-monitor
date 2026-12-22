# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: the maintainer, monitoring their own infrastructure.** One person who runs a few servers (web apps, Nextcloud, chat, a seedbox, DNS on OVHcloud) and needs to know quickly when something breaks. Their needs decide the product's direction.

**Secondary: other self-hosters.** People who find the project through the public presentation page or GitHub, deploy the single Docker image (often with Portainer) and monitor their own services. They count, but don't override the maintainer's needs.

Inside one deployment, the role model (superadmin, admins, editors and viewers per project) lets the owner give other people limited access. Shared use is something the product supports, not who it is for.

Main usage situations, in order:
1. **After an alert, on a phone.** A notification arrives (ntfy on an iPhone, Discord, email…) and the user opens the UI to see what is down, since when, and whether it has recovered. It's urgent, the screen is small, and the user may be away from their desk.
2. **Quick check at a desk.** A glance at the dashboard on a laptop to confirm everything is up.
3. **Setup sessions.** Adding or editing monitors, notification channels, check and notification rules and project members, or using the OVH DNS zone view to find hosts that nothing checks.

Digging through charts and incident history happens, but it isn't a main reason to open the app.

## Product Purpose

Self-hosted uptime monitoring for every web service someone runs, organised by project, with alerts on the channels they already use. Success means an outage is noticed through an alert within minutes, the user understands its state in seconds from any device, and coverage gaps (services nobody checks) are easy to see and close.

## Positioning

- **Projects with access control.** Every monitor, channel, rule and member belongs to a project. Roles are superadmin / admin / per-project editor or viewer. Rules are inherited (monitor → project → global defaults).
- **OVH DNS zone view.** Connect an OVHcloud account to a project and compare a DNS zone with the monitors: running, in error, not monitored, missing DNS record. Creating a monitor for an unmonitored host takes one click.
- **Self-hosted, therefore free.** One Docker image on SQLite, with no paid tier and no external service. Self-hosters run it at no cost.

## Operating Context

- Deployed by the maintainer at monitor.hackjack.info as a Portainer stack, behind an nginx reverse proxy. It checks their own hosts, including SSH checks on a server through a locked-down unprivileged account.
- Alerts go mainly to a self-hosted ntfy instance that pushes to an iPhone. Email, Discord, Slack, Telegram, Signal, Gotify and generic webhooks are also supported. WhatsApp is deliberately not implemented, because there is no free official API.
- Self-hosters deploy with Portainer (stack from `docker-compose.yml`) or plain `docker run`, ideally behind an HTTPS reverse proxy.
- First run: a one-time setup token from the container logs creates the superadmin.

## Capabilities and Constraints

- **Check types:** HTTP(S) (status codes, keyword, Basic / Bearer / API-key auth), TCP port, ICMP ping, SSH (auth + optional command, host key pinning), DNS records, TLS certificate expiry.
- **Check rules:** interval, timeout, retries, retry interval, degraded threshold.
- **Notification rules:** events (down / recovered / degraded / certificate expiring) → channels, with failure threshold and reminders. Scoped to a project or a single monitor.
- **Security (a hard constraint, not a selling point):** secrets encrypted with AES-256-GCM and write-only (the API only says whether one is set), scrypt passwords, HttpOnly SameSite=Strict cookies, CSRF header, rate-limited sign-in, audit log, strict Content-Security-Policy, unprivileged container. Future UI work must stay compatible with the strict CSP (no inline scripts or styles that it would block) and must never show stored secrets.
- **UI:** responsive (mobile / tablet / desktop, iPhone safe areas), light and dark themes, live dashboard, response-time charts (1h / 6h / 12h and longer ranges), incident history, built-in user guide.
- **Languages:** English (US) and French (France), chosen per user and defaulting to the browser language. Every UI string exists in both (`web/src/i18n/en.ts`, `fr.ts`; guide in `web/src/pages/guide/`). Alerts are sent in English only.
- **Stack (existing):** React 19 + Vite + Tailwind CSS 4 + TanStack Query + React Router + lucide icons (`web/`). Node server with SQLite (`server/`). Static presentation page (`site/index.html`, GitHub Pages).
- **Terminology:** *project*, *monitor*, *channel*, *check rule*, *notification rule*, *member*, *viewer* / *editor*, *superadmin* / *admin*, *up / down / degraded*, *DNS zone*.
- **Data retention:** check results and notification logs kept 30 days by default.

## Brand Commitments

- Name: **Uptime Monitor**. Image `ghcr.io/hackjack-101/uptime-monitor`.
- Voice in docs and UI copy: plain, factual and technical, written for people who self-host. No marketing hype.

## Evidence on Hand

- `README.md`: features, configuration, security model and concepts.
- `site/index.html`: public presentation page (GitHub Pages).
- Built-in guide: `web/src/pages/guide/en.tsx`, `fr.tsx`.
- A live deployment the maintainer can use for real screens and data (monitor.hackjack.info).
- There are no testimonials, user counts, adoption figures, benchmarks or press. Don't invent any.

## Product Principles

1. **State at a glance, from a phone.** The most important moment is opening the app after an alert on a small screen. What is down, since when, and whether it has recovered must be immediately clear.
2. **The maintainer's real setup comes first.** Features and design choices serve actual use on the maintainer's own servers before hypothetical needs.
3. **Coverage is part of monitoring.** Showing what is *not* monitored (DNS zone view, gaps) matters as much as showing what is down.
4. **Projects and roles organise everything.** New features belong to a project and respect role-based access.
5. **Free and self-contained.** No feature may require a paid service or an external dependency beyond the single image.

## Accessibility & Inclusion

- Bilingual parity (EN/FR) is required for all UI text.
- Must be usable on touch devices of any size (iPhone safe areas already handled) and in both light and dark themes.
- Keyboard focus is visible and `prefers-reduced-motion` is already respected in places. No formal standard has been set yet (undecided).
