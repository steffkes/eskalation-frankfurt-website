<script setup>
// Eintragung als Reserve, wenn alle Startplätze vergeben sind. Dorthin führt der
// Ausgebucht-Button der AnmeldeLeiste. Einträge landen in Airtable (warteliste).
import { STARTPLAETZE } from "~/startgebuehr.js";

definePageMeta({ sprachen: { de: "/teilnehmende/reserve", en: "/en/participants/standby" } });
const titel = "Eskalation Frankfurt · Nullserie · Reserve";
const text = `Alle ${STARTPLAETZE} Startplätze sind vergeben. Trag dich als Reserve ein: Wird ein Platz frei, rücken Reservisten in der Reihenfolge der Eintragung nach.`;

useSeoMeta({
  title: "Reserve",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Reserve">
        <p>
          Alle {{ STARTPLAETZE }} Startplätze sind vergeben. Trag dich als
          Reserve ein: Wird ein Platz frei, rücken Reservisten in der
          Reihenfolge der Eintragung nach. Wir melden uns per WhatsApp.
        </p>
      </PageIntro>

      <InterestForm warteliste />
    </div>
  </section>
</template>
