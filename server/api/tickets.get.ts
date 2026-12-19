// Verkaufte Startplätze für Auslastung und Buttons, 5 Minuten zwischengespeichert.
// Gezählt wird in server/utils/tickets.ts.
export default defineCachedEventHandler(() => verkaufteTickets(), {
  maxAge: 5 * 60,
  name: "tickets-zuletzt",
});
