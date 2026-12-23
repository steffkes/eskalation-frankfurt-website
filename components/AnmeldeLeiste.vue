<!-- Anmelde-Leiste unten am Bildschirm, nur mobil/Tablet (am Desktop steht der Button in der Navigation).
     Steht immer da (mobil ersetzt sie den Button im Inhalt und im Menü), nur nach der Anmeldung nicht.
     Ausgebucht: keine Leiste. englisch: „Sign up“ statt „Anmelden“.
 -->
<script setup>
import { stufen, aktiveStufe, restTage, STARTPLAETZE } from "~/startgebuehr.js";

defineProps({ englisch: Boolean });

const { tickets, ausgebucht } = useTickets();
const frei = computed(() =>
  tickets.value?.count ? Math.max(STARTPLAETZE - tickets.value.count, 0) : null,
);

const aktiv = aktiveStufe();
const aktuell = stufen[aktiv];
const naechste = stufen[aktiv + 1];
const rest = restTage(aktiv);

useHead({
  bodyAttrs: {
    class: computed(() =>
      aktuell && !ausgebucht.value ? "mit-anmelde-leiste" : "",
    ),
  },
});
</script>

<template>
  <div v-if="aktuell && !ausgebucht" class="anmelde-leiste is-hidden-desktop">
    <!-- freie Plätze als dünne Linie an der Oberkante der Leiste. Linie und „Plätze frei“
         stehen schon vor dem Laden da (unsichtbar), sonst springt die Leiste, wenn die Zeile umbricht. -->
    <div class="spur">
      <div
        class="belegt"
        :style="{
          width: `${(Math.min(tickets?.count || 0, STARTPLAETZE) / STARTPLAETZE) * 100}%`,
        }"
      ></div>
    </div>
    <a href="/anmelden" class="button is-fullwidth cta has-text-weight-bold">
      {{ englisch ? "Sign up" : "Anmelden" }}: {{ aktuell.preis }}
    </a>
    <p class="mt-1 is-flex is-justify-content-space-between zeile">
      <span v-if="rest && naechste">
        <template v-if="englisch">
          <strong>{{ rest === 1 ? "Today only" : `${rest} days left` }}</strong
          >, then {{ naechste.preis }}
        </template>
        <template v-else>
          <strong>{{
            rest === 1 ? "Nur noch heute" : `Noch ${rest} Tage`
          }}</strong
          >, danach {{ naechste.preis }}
        </template>
      </span>
      <span
        class="frei"
        :style="{ visibility: frei === null ? 'hidden' : 'visible' }"
      >
        <strong>{{ frei ?? STARTPLAETZE }}</strong>
        {{ englisch ? "spots left" : "Plätze frei" }}
      </span>
    </p>
  </div>
</template>

<style scoped>
.anmelde-leiste {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 29;
  padding: 0.75rem 1.5rem calc(0.5rem + env(safe-area-inset-bottom));
  background: var(--bulma-scheme-main);
  box-shadow: 0 -2px 12px rgb(0 0 0 / 0.12);
  font-size: 0.875rem;
}
.spur {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--bulma-border-weak);
}
.zeile {
  min-height: 1.5em;
}
.belegt {
  height: 100%;
  transition: width 0.4s ease-out;
  background: #8c6a22;
}
.frei strong {
  color: #8c6a22;
}
</style>

<style>
/* Platz unter dem Seitenende, damit die Leiste nichts verdeckt */
@media screen and (max-width: 1023px) {
  body.mit-anmelde-leiste {
    padding-bottom: 6rem;
  }
}
</style>
