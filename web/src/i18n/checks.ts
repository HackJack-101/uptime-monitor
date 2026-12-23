/**
 * Check results (last message, incident cause, result history) are stored as the English text the
 * server wrote. They are translated here when displayed, so older stored messages are covered too.
 * Unknown texts (raw OS or library errors) are shown as they are.
 */
type Rule = [RegExp, (translate: (text: string) => string, ...groups: string[]) => string];

const days = (n: string, one: string, many: string) => `${n} ${Math.abs(Number(n)) === 1 ? one : many}`;

/** English: only fixes the "day(s)" wording of messages stored before it was pluralised. */
const EN: Rule[] = [
  [/^Certificate expires in (-?\d+) day\(s\)$/, (_, n) => `Certificate expires in ${days(n!, 'day', 'days')}`],
  [/^Certificate valid for (-?\d+) day\(s\)$/, (_, n) => `Certificate valid for ${days(n!, 'day', 'days')}`],
  [/^(.+) \(slow: (\d+) ms\)$/, (tr, inner, ms) => `${tr(inner!)} (slow: ${ms} ms)`],
];

const FR_EXACT: Record<string, string> = {
  'Keyword not found in response': 'Mot-clé absent de la réponse',
  'Forbidden keyword found in response': 'Mot-clé interdit présent dans la réponse',
  'Invalid host': 'Hôte invalide',
  'Resolver must be an IP address': 'Le résolveur doit être une adresse IP',
  'No records returned': 'Aucun enregistrement renvoyé',
  'No certificate presented': 'Aucun certificat présenté',
  'No SSH banner received': 'Aucune bannière SSH reçue',
  'Host key fingerprint mismatch': 'L’empreinte de la clé d’hôte ne correspond pas',
  Authenticated: 'Authentifié',
  'Command succeeded': 'Commande réussie',
};

const FR: Rule[] = [
  [/^(.+) \(slow: (\d+) ms\)$/, (tr, inner, ms) => `${tr(inner!)} (lent : ${ms} ms)`],
  [/^Unexpected status code (\d+)$/, (_, code) => `Code HTTP inattendu : ${code}`],
  [/^Port (\d+) open$/, (_, port) => `Port ${port} ouvert`],
  [/^(\d+)\/(\d+) packets received$/, (_, got, sent) => `${got}/${sent} paquets reçus`],
  [/^Expected value not found \(got (.*)\)$/, (_, got) => `Valeur attendue introuvable (reçu : ${got})`],
  [/^Timed out after (\d+) ms$/, (_, ms) => `Délai dépassé après ${ms} ms`],
  [/^Invalid certificate: (.+)$/, (_, why) => `Certificat invalide : ${why}`],
  [/^Certificate expires in (-?\d+) days?(?:\(s\))?$/, (_, n) => `Le certificat expire dans ${days(n!, 'jour', 'jours')}`],
  [/^Certificate valid for (-?\d+) days?(?:\(s\))?$/, (_, n) => `Certificat valide encore ${days(n!, 'jour', 'jours')}`],
  [/^Command exited with code (\S+?)(: [\s\S]*)?$/, (_, code, out) => `La commande s’est terminée avec le code ${code}${out ?? ''}`],
  [/^Expected output not found(: [\s\S]*)?$/, (_, out) => `Sortie attendue introuvable${out ?? ''}`],
  [/^Unsupported monitor type: (.+)$/, (_, type) => `Type de moniteur non pris en charge : ${type}`],
  [/^connect ECONNREFUSED (.+)$/, (_, addr) => `Connexion refusée (${addr})`],
  [/^getaddrinfo (?:ENOTFOUND|EAI_AGAIN) (.+)$/, (_, host) => `Nom d’hôte introuvable (${host})`],
  [/^(?:connect |read )?ETIMEDOUT(.*)$/, (_, rest) => `Délai de connexion dépassé${rest ? ` (${rest.trim()})` : ''}`],
  [/^(?:read )?ECONNRESET(.*)$/, () => 'Connexion réinitialisée par le serveur'],
  [/^connect EHOSTUNREACH (.+)$/, (_, addr) => `Hôte injoignable (${addr})`],
  [/^connect ENETUNREACH (.+)$/, (_, addr) => `Réseau injoignable (${addr})`],
];

export const CHECK_MESSAGES: Record<'en-US' | 'fr-FR', { exact: Record<string, string>; rules: Rule[] }> = {
  'en-US': { exact: {}, rules: EN },
  'fr-FR': { exact: FR_EXACT, rules: FR },
};
