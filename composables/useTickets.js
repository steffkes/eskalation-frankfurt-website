// Verkaufte Startplätze der Nullserie, schon beim Server-Rendern geladen, damit die
// Anmelde-Leiste nicht von „Anmelden“ auf „Ausgebucht“ springt. /api/tickets ist
// 5 Minuten gecacht. Alle Aufrufer teilen sich einen Abruf; bei Fehler bleibt tickets
// leer und die Anmeldung offen (den Stopp setzt server/middleware/anmeldung.ts durch).
import { STARTPLAETZE } from "~/startgebuehr.js";

export function useTickets({ immediate = true } = {}) {
  const { data: tickets } = useFetch("/api/tickets", {
    key: "tickets",
    dedupe: "defer",
    lazy: true,
    immediate,
  });
  const ausgebucht = computed(() => (tickets.value?.count ?? 0) >= STARTPLAETZE);
  return { tickets, ausgebucht };
}
