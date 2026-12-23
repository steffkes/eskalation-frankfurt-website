<!-- Anmelde-Leiste unten am Bildschirm, nur mobil/Tablet (am Desktop steht der Button in der Navigation).
     Blendet sich aus, solange ein AnmeldeButton der Seite selbst zu sehen ist, und nach der Anmeldung.
     Ausgebucht: keine Leiste. englisch: „Sign up“ statt „Anmelden“.
     Rechts unten bleibt Platz für den QR-Knopf aus dem Layout. -->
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

// AnmeldeButton der Seite im Bild? Dann braucht es die Leiste nicht doppelt.
const buttonSichtbar = ref(false);
const route = useRoute();
let beobachter;

function beobachten() {
  beobachter?.disconnect();
  buttonSichtbar.value = false;
  const ziele = document.querySelectorAll(".anmelde-button");
  if (!ziele.length) return;
  const sichtbar = new Set();
  beobachter = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      e.isIntersecting ? sichtbar.add(e.target) : sichtbar.delete(e.target);
    }
    buttonSichtbar.value = sichtbar.size > 0;
  });
  ziele.forEach((z) => beobachter.observe(z));
}

onMounted(() => nextTick(beobachten));
watch(
  () => route.path,
  () => nextTick(beobachten),
);
onBeforeUnmount(() => beobachter?.disconnect());

useHead({
  bodyAttrs: {
    class: computed(() =>
      aktuell && !ausgebucht.value ? "mit-anmelde-leiste" : "",
    ),
  },
});
</script>

<template>
  <div
    v-if="aktuell && !ausgebucht"
    class="anmelde-leiste is-hidden-desktop"
    :class="{ 'ist-weg': buttonSichtbar }"
  >
    <!-- freie Plätze als dünne Linie an der Oberkante der Leiste -->
    <div v-if="tickets?.count" class="spur">
      <div
        class="belegt"
        :style="{
          width: `${(Math.min(tickets.count, STARTPLAETZE) / STARTPLAETZE) * 100}%`,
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
      <span v-if="frei !== null" class="frei">
        <strong>{{ frei }}</strong>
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
  z-index: 29; /* unter dem QR-Knopf (30) */
  padding: 0.75rem 1.5rem calc(0.5rem + env(safe-area-inset-bottom));
  background: var(--bulma-scheme-main);
  box-shadow: 0 -2px 12px rgb(0 0 0 / 0.12);
  font-size: 0.875rem;
  transition: transform 0.25s ease;
}
.spur {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--bulma-border-weak);
}
.belegt {
  height: 100%;
  background: #8c6a22;
}
/* rechts Platz für den QR-Knopf */
.zeile {
  padding-right: 1.25rem;
}
.frei strong {
  color: #8c6a22;
}
.anmelde-leiste.ist-weg {
  transform: translateY(110%);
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
