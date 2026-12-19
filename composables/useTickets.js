// Verkaufte Startplätze der Nullserie – nur im Browser, damit die Seite nicht auf
// Stripe wartet. Alle Aufrufer teilen sich einen Abruf; bei Fehler bleibt tickets leer
// und die Anmeldung offen (den Stopp setzt server/middleware/anmeldung.ts durch).
import { STARTPLAETZE } from "~/startgebuehr.js";

export function useTickets({ immediate = true } = {}) {
  const { data: tickets } = useFetch("/api/tickets", {
    key: "tickets",
    dedupe: "defer",
    server: false,
    lazy: true,
    immediate,
  });
  const ausgebucht = computed(() => (tickets.value?.count ?? 0) >= STARTPLAETZE);
  return { tickets, ausgebucht };
}
