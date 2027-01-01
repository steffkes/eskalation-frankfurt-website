<script setup>
// English version of pages/nullserie/teilnehmende/reserve.vue
import { STARTPLAETZE } from "~/startgebuehr.js";

definePageMeta({ sprachen: { de: "/teilnehmende/reserve", en: "/en/participants/standby" } });
const titel = "Eskalation Frankfurt · Pilot Run · Standby";
const text = `All ${STARTPLAETZE} spots are taken. Join the standby list: if a spot opens up, people on standby move up in the order they signed up.`;

useSeoMeta({
  title: "Standby",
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
      <PageIntro title="Standby">
        <p>
          All {{ STARTPLAETZE }} spots are taken. Join the standby list: if a
          spot opens up, people on standby move up in the order they signed
          up. We'll contact you via WhatsApp.
        </p>
      </PageIntro>

      <InterestForm warteliste />
    </div>
  </section>
</template>
