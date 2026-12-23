<!-- Anmelde-Leiste unten am Bildschirm, nur mobil/Tablet (am Desktop steht der Button in der Navigation).
     Steht immer da, solange sie eingebunden ist: ob es eine Anmeldung gibt (Stufe, ausgebucht,
     Seite nach der Anmeldung), entscheidet die Seite mit v-if.

     Kennt keine Preise, Fristen oder Tickets des Projekts, alles kommt als Prop. So kann sie
     später unverändert in den Competitions-Layer.

       <AnmeldeLeiste preis="45 €" naechster-preis="50 €" :rest-tage="2"
                      :plaetze="106" :belegt="tickets?.count ?? null" />

     belegt = null heißt: Zahl noch nicht geladen. Linie und „Plätze frei“ stehen trotzdem
     schon da (unsichtbar), sonst springt die Leiste, wenn die Zeile umbricht.
     Farbe der Linie und der Zahl: --akzent-text des Projekts, sonst Bulmas Primärfarbe.
     Den Button färbt das Projekt über die Klasse .cta, ohne sie ist er is-primary.
 -->
<script setup>
const props = defineProps({
  // Ziel des Buttons. <a href> statt NuxtLink, die Anmeldung leitet oft serverseitig weiter
  href: { type: String, default: "/anmelden" },
  // Preis der aktuellen Stufe, z. B. "45 €"
  preis: { type: String, required: true },
  // Preis danach und Tage bis dahin (heute mitgezählt), beides leer = kein Hinweis
  naechsterPreis: { type: String, default: null },
  restTage: { type: Number, default: null },
  // Startplätze insgesamt, 0 = keine Anzeige der freien Plätze
  plaetze: { type: Number, default: 0 },
  // davon vergeben, null = noch nicht geladen
  belegt: { type: Number, default: null },
  englisch: Boolean,
});

const mitPlaetzen = computed(() => props.plaetze > 0);
const anteil = computed(() =>
  mitPlaetzen.value ? Math.min(props.belegt ?? 0, props.plaetze) / props.plaetze : 0,
);
const frei = computed(() =>
  props.belegt === null ? null : Math.max(props.plaetze - props.belegt, 0),
);

// Platz unter dem Seitenende, damit die Leiste nichts verdeckt
useHead({ bodyAttrs: { class: "mit-anmelde-leiste" } });
</script>

<template>
  <div class="anmelde-leiste is-hidden-desktop">
    <!-- freie Plätze als dünne Linie an der Oberkante der Leiste -->
    <div v-if="mitPlaetzen" class="spur">
      <div class="belegt" :style="{ width: `${anteil * 100}%` }"></div>
    </div>
    <a :href="href" class="button is-primary is-fullwidth cta has-text-weight-bold">
      {{ englisch ? "Sign up" : "Anmelden" }}: {{ preis }}
    </a>
    <p class="mt-1 is-flex is-justify-content-space-between zeile">
      <span v-if="restTage && naechsterPreis">
        <template v-if="englisch">
          <strong>{{ restTage === 1 ? "Today only" : `${restTage} days left` }}</strong
          >, then {{ naechsterPreis }}
        </template>
        <template v-else>
          <strong>{{ restTage === 1 ? "Nur noch heute" : `Noch ${restTage} Tage` }}</strong
          >, danach {{ naechsterPreis }}
        </template>
      </span>
      <span
        v-if="mitPlaetzen"
        class="frei"
        :style="{ visibility: frei === null ? 'hidden' : 'visible' }"
      >
        <strong>{{ frei ?? plaetze }}</strong>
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
  background: var(--akzent-text, var(--bulma-primary-on-scheme));
}
.frei strong {
  color: var(--akzent-text, var(--bulma-primary-on-scheme));
}
</style>

<style>
@media screen and (max-width: 1023px) {
  body.mit-anmelde-leiste {
    padding-bottom: 6rem;
  }
}
</style>
