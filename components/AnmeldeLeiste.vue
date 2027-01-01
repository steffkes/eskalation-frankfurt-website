<!-- Anmelde-Leiste: mobil/Tablet unten am Bildschirm, am Desktop unten in der Bild-Spalte
     (Slot hero-unten von CompetitionsLayout, klebt mit dem Bild und scrollt am Seitenende mit weg).
     Einzige Stelle mit Anmelde-Button. Ausgebucht: roter, nicht klickbarer Button an derselben
     Stelle, ohne Frist (mit reserve-href klickbar: „Ausgebucht – Reserve werden“ führt zur
     Reserve-Eintragung); die Linie ist voll, darunter rechtsbündig „Alle 106 Startplätze belegt,
     2 in Reserve“ (der Teil mit Reserve nur, wenn warteliste > 0). Ob die Leiste überhaupt da ist (Stufe, Seite nach
     der Anmeldung), entscheidet die Seite mit v-if.

     Kennt keine Preise, Fristen oder Tickets des Projekts, alles kommt als Prop. So kann sie
     später unverändert in den Competitions-Layer.

       <AnmeldeLeiste preis="45 €" naechster-preis="50 €" :rest-tage="2"
                      :plaetze="106" :belegt="tickets?.count ?? null" />

     belegt = null heißt: Zahl noch nicht geladen. Linie und „Plätze frei“ stehen trotzdem
     schon da (unsichtbar), sonst springt die Leiste, wenn die Zeile umbricht.
     Farbe der Linie und der Zahl: --akzent-text des Projekts, sonst Bulmas Primärfarbe.
     Am Desktop ist die Linie weiß, dort liegt sie auf dem Bild.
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
  // Anzahl Reserve (Warteliste), nur ausgebucht angezeigt, 0 = keine Anzeige
  warteliste: { type: Number, default: 0 },
  ausgebucht: Boolean,
  // Ziel des Ausgebucht-Buttons (Eintragung als Reserve), null = nicht klickbar
  reserveHref: { type: String, default: null },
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
  <div class="anmelde-leiste" :class="{ 'ohne-spur': !mitPlaetzen }">
    <!-- freie Plätze als dünne Linie über der Leiste, der freie Teil ist durchsichtig -->
    <div v-if="mitPlaetzen" class="spur">
      <div class="belegt" :style="{ width: `${ausgebucht ? 100 : anteil * 100}%` }"></div>
    </div>
    <a
      v-if="ausgebucht && reserveHref"
      :href="reserveHref"
      class="button is-danger is-fullwidth has-text-weight-bold"
    >
      {{ englisch ? "Sold out – join standby" : "Ausgebucht – Reserve werden" }}
    </a>
    <span v-else-if="ausgebucht" class="button is-danger is-fullwidth has-text-weight-bold voll">
      {{ englisch ? "Sold out" : "Ausgebucht" }}
    </span>
    <a v-else :href="href" class="button is-primary is-fullwidth cta has-text-weight-bold">
      {{ englisch ? "Sign up" : "Anmelden" }}: {{ preis }}
    </a>
    <p v-if="ausgebucht && mitPlaetzen" class="mt-1 has-text-right zeile">
      <span class="frei">
        <template v-if="englisch">
          <strong>All {{ plaetze }}</strong> spots taken<template v-if="warteliste > 0"
            >, <strong>{{ warteliste }}</strong> on standby</template
          >
        </template>
        <template v-else>
          <strong>Alle {{ plaetze }}</strong> Startplätze belegt<template v-if="warteliste > 0"
            >, <strong>{{ warteliste }}</strong> in Reserve</template
          >
        </template>
      </span>
    </p>
    <p v-else-if="!ausgebucht" class="mt-1 is-flex is-justify-content-space-between zeile">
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
        <strong>{{ frei ?? plaetze }}</strong>/{{ plaetze }}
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
  font-size: 0.875rem;
}
/* mobil: Leiste hebt sich vom Text ab. Spur grau hinterlegt, darüber ein weißer Streifen so hoch
   wie der Abstand zum Button, damit der Text nicht direkt an der Linie ansteht. Am Desktop liegt sie auf dem Bild, da nicht. */
@media screen and (max-width: 1023px) {
  .spur {
    background: var(--bulma-border-weak);
  }
  .anmelde-leiste::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(100% + 4px);
    height: 0.75rem;
    background: var(--bulma-scheme-main);
    pointer-events: none;
  }
  .anmelde-leiste.ohne-spur::before {
    bottom: 100%;
  }
}
/* Desktop: unten in der Bild-Spalte statt am Bildschirmrand */
@media screen and (min-width: 1024px) {
  .anmelde-leiste {
    position: absolute;
    z-index: 20;
    padding-bottom: 0.75rem;
  }
  /* belegter Teil weiß, die Linie liegt hier auf dem Bild */
  .spur .belegt {
    background: #fff;
  }
}
.spur {
  position: absolute;
  bottom: 100%;
  left: 0;
  right: 0;
  height: 4px;
}
.zeile {
  min-height: 1.5em;
}
.belegt {
  height: 100%;
  transition: width 0.4s ease-out;
  background: var(--akzent-text, var(--bulma-primary-on-scheme));
}
/* nicht klickbar ohne disabled/is-static, die wären blass oder grau */
.voll {
  pointer-events: none;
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
