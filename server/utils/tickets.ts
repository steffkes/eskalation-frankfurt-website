// Belegte Startplätze über alle Stufen der Startgebühr, und wann zuletzt.
// Liest bezahlte Checkout Sessions der Stripe Payment Links (Stufen + eingelöste
// Gutscheine), ohne die Ausnahmen aus keinStartplatz (startgebuehr.js). Braucht
// STRIPE_SECRET_KEY (ein Restricted Key mit Lesezugriff auf Checkout Sessions
// reicht). Den Server verlassen nur Anzahl und Zeitpunkt, nie Käuferdaten.
import { stufen, gutscheinLinks, keinStartplatz } from "~/startgebuehr.js";

type Session = { id: string; created: number; payment_status: string };

async function bezahlt(key: string, paymentLink: string, signal?: AbortSignal) {
  let count = 0;
  let last = 0;
  let startingAfter: string | undefined;

  // Stripe liefert höchstens 100 pro Seite
  do {
    const query = new URLSearchParams({
      payment_link: paymentLink,
      status: "complete",
      limit: "100",
    });
    if (startingAfter) query.set("starting_after", startingAfter);

    const page = await $fetch<{ data: Session[]; has_more: boolean }>(
      `https://api.stripe.com/v1/checkout/sessions?${query}`,
      { headers: { Authorization: `Bearer ${key}` }, signal },
    );

    for (const session of page.data) {
      // Lastschrift (SEPA) bleibt einige Tage "unpaid", bis das Geld da ist. Der Platz
      // ist trotzdem vergeben, sonst würde überbucht. Platzt eine Lastschrift, die
      // Session-ID in keinStartplatz (startgebuehr.js) eintragen.
      if (session.payment_status !== "paid" && session.payment_status !== "unpaid") continue;
      if (keinStartplatz.includes(session.id)) continue;
      count++;
      last = Math.max(last, session.created);
    }
    startingAfter = page.has_more ? page.data.at(-1)?.id : undefined;
  } while (startingAfter);

  return { count, last };
}

export async function verkaufteTickets(signal?: AbortSignal) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw createError({ statusCode: 503, message: "Stripe not configured" });
  }

  const links = [...stufen.flatMap((s) => s.paymentLinks), ...gutscheinLinks];
  const zahlen = await Promise.all(links.map((l) => bezahlt(key, l, signal)));
  const count = zahlen.reduce((a, z) => a + z.count, 0);
  const last = Math.max(0, ...zahlen.map((z) => z.last));
  return { count, last: last ? new Date(last * 1000).toISOString() : null };
}
