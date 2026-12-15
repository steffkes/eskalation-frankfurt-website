<script setup>
// Ziel der Kampagnen-Mail (Dezember 2026, ~600 Empfänger:innen): erklärt den Wettkampf
// für alle, die die Nullserie noch nicht kennen, und führt zum Anmelde-Button.
// Der Button zeigt auf /anmelden (server/middleware/anmeldung.ts → Stripe).
// race result: sobald angelegt, hier das Formular einbinden und /anmelden umstellen.
const titel = "Anmeldung · Eskalation Frankfurt · Nullserie";
const text =
  "Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe – am 27. Februar 2027 im MyZeil Frankfurt. Was dich erwartet und wie du dich anmeldest.";

useSeoMeta({
  title: "Anmeldung",
  robots: "noindex, nofollow",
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
      <div class="content">
        <p class="is-size-4 has-text-weight-bold mb-3">
          Du gegen die Rolltreppe.
        </p>

        <p class="is-size-5">
          Eskalation ist ein Treppenlauf für Feuerwehrleute. Die Treppe ist eine
          Rolltreppe im MyZeil Frankfurt. Erst steht sie, dann fährt sie dir
          entgegen. Du läufst in voller Schutzausrüstung, das Atemschutzgerät
          auf dem Rücken.
        </p>

        <p class="is-size-5 has-text-weight-bold">
          Dein Ziel: oben ankommen. Ihr Ziel: dich wieder nach unten bringen.
        </p>
      </div>

      <FaktenLeiste
        class="mb-2"
        :fakten="[
          { heading: 'Samstag', title: '27.02.', sub: '2027' },
          { heading: 'Uhrzeit', title: '10–14', sub: 'geplant' },
          { heading: 'Frankfurt', title: 'MyZeil' },
        ]"
      />
      <p class="mb-5">
        Das MyZeil hat an dem Tag ganz normal geöffnet. Wer dich anfeuert, kann
        vorher oder danach shoppen gehen.
      </p>

      <h2 class="title is-4 mt-6">Zwei Runden gegen die Treppe</h2>

      <AblaufLeiste class="mb-4" />

      <div class="content">
        <p>
          <strong>Du läufst allein, nicht im Team.</strong> Erst die stehende
          Treppe hoch, gegen die Uhr. Deine Zeit legt fest, wann du in der
          Abnahme dran bist. Dann fährt sie dir entgegen. Feierabend ist zur
          festen Uhrzeit, nicht erst, wenn alle gelaufen sind.
        </p>
      </div>

      <TreppenFakten class="mb-4" />

      <div class="content">
        <p class="is-size-5 has-text-weight-bold">
          Ist sie zu stark, bist du zu schwach.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Die Nullserie</h2>

      <div class="content">
        <p>
          Der 27. Februar ist die erste Ausgabe. Echte Zeit, echte Wertung,
          echte Sieger:innen. Aber noch nicht fertig:
          <strong>Rechne mit Ruckeln.</strong> Was wir hier lernen, legt
          Startabstände, Abläufe und Cut-offs für die Serie fest.
        </p>
        <p>
          <strong>Mitlaufen kann, wer schon bei einem unserer Wettkämpfe am
          Start war.</strong>
          <NuxtLink to="/teilnehmende/einladung" class="gold-link"
            >Wer eingeladen ist →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Was du brauchst</h2>

      <div class="content">
        <ul>
          <li>
            Komplette persönliche Schutzausrüstung, das Atemschutzgerät auf dem
            Rücken, ohne Maske.
          </li>
          <li>
            <strong>Gültige G 26.3 – oder kein Start.</strong> Du kommst nicht
            aus Deutschland? Dann das Gegenstück aus deinem Land.
          </li>
        </ul>
        <p>
          <NuxtLink to="/wettkampf/regeln" class="has-text-weight-bold gold-link"
            >Regeln, Ausrüstung und Wertung →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Startgebühr</h2>

      <div class="content">
        <p>
          Je früher du dich anmeldest, desto günstiger. Wer zu spät kommt, zahlt
          drauf.
          <NuxtLink to="/wettkampf/tickets" class="gold-link"
            >Alle Preisstufen →</NuxtLink
          >
        </p>
      </div>

      <AnmeldeButton />

      <p class="is-size-5 has-text-weight-bold mt-6">
        Steig auf. Oder die Treppe schickt dich zurück. 🦾
      </p>
    </div>
  </section>
</template>
