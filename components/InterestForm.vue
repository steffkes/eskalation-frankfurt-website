<!-- Wartelisten-/Interessenformular, landet in Airtable.
     nullserie: Variante für Leute ohne bisherigen Wettkampf, markiert den Eintrag.
     warteliste: Reserve, wenn ausgebucht (/teilnehmende/reserve), markiert warteliste und nullserie.
     Auf /en/… englisch (oder mit en erzwungen). -->
<script setup>
const { nullserie, warteliste, en } = defineProps({
  nullserie: Boolean,
  warteliste: Boolean,
  en: Boolean,
});
const englisch = useEnglisch();
const t = computed(() =>
  en || englisch.value
  ? {
      danke2Titel: "Thanks =) We're glad you're excited!",
      danke2: "We'll be in touch as soon as there's news about",
      fragen: "Questions, ideas or suggestions: just get in touch any time.",
      teilen: "Send it to your station",
      dankeTitel: "Thanks, you're on the list!",
      danke: "We'll be in touch as soon as Essen kicks off or Frankfurt opens to everyone in 2028.",
      fehler: "That didn't work. Please check your details and try again – or just email us.",
      name: "Name",
      nameHinweis: "Your name",
      wache: "Fire brigade / station",
      wacheHinweis: "e.g. FF Musterstadt",
      handy: "Mobile number",
      handyHinweis: "For WhatsApp",
      senden: "Let me know when it starts!",
      reserveDanke: "Thanks, you're on the standby list.",
      reserveDankeText: "If a spot opens up, we'll contact you via WhatsApp, in order.",
      reserveSenden: "Join the standby list",
    }
  : {
      danke2Titel: "Danke =) Wir freuen uns, dass du dich freust!",
      danke2: "Wir melden uns, sobald es etwas Neues gibt zu",
      fragen: "Bei Fragen, Ideen bzw. Anregungen: meld dich einfach jederzeit bei uns.",
      teilen: "Schick's an deine Wache",
      dankeTitel: "Danke, du stehst auf der Liste!",
      danke: "Wir melden uns, sobald es in Essen losgeht oder Frankfurt 2028 für alle fährt.",
      fehler: "Das hat leider nicht geklappt. Prüf bitte deine Angaben und versuch es nochmal – oder schreib uns direkt eine E-Mail.",
      name: "Name",
      nameHinweis: "Dein Name",
      wache: "Feuerwehr / Wache",
      wacheHinweis: "z.B. FF Musterstadt",
      handy: "Handynummer",
      handyHinweis: "Für WhatsApp",
      senden: "Sagt mir Bescheid, wenn's losgeht!",
      reserveDanke: "Danke, du stehst auf der Reserveliste.",
      reserveDankeText: "Wird ein Platz frei, melden wir uns der Reihe nach per WhatsApp.",
      reserveSenden: "Als Reserve eintragen",
    },
);

const { event, subline, descriptionEn } = await useEvent();
const teilenText = computed(
  () => ((en || englisch.value) ? descriptionEn : event.description) + " " + event.url,
);

const name = ref("");
const phone = ref("");
const origin = ref("");
const website = ref(""); // honeypot

const isLoading = ref(false);
const isSent = ref(false);
const hasError = ref(false);

async function contactForm() {
  isLoading.value = true;
  hasError.value = false;
  try {
    await $fetch("/api/interest", {
      method: "POST",
      body: {
        name: name.value,
        phone: phone.value,
        origin: origin.value,
        website: website.value,
        ...((nullserie || warteliste) && { nullserie: true }),
        ...(warteliste && { warteliste: true }),
      },
    });
    isSent.value = true;
  } catch {
    hasError.value = true;
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div v-if="isSent && warteliste" class="notification is-success">
    <p>
      <strong>{{ t.reserveDanke }}</strong> {{ t.reserveDankeText }}
    </p>
  </div>

  <div v-else-if="isSent && nullserie" class="notification is-success">
    <p>
      <strong>{{ t.dankeTitel }}</strong> {{ t.danke }}
    </p>
  </div>

  <div v-else-if="isSent" class="notification is-success">
    <p>
      <strong>{{ t.danke2Titel }}</strong> {{ t.danke2 }} {{ event.name }} ·
      {{ subline }} &mdash; stay tuned!
    </p>

    <p class="mt-4">
      {{ t.fragen }}
    </p>

    <p class="mt-4">
      <a
        class="button is-success is-inverted"
        :href="'https://wa.me/?text=' + encodeURIComponent(teilenText)"
        target="_blank"
        rel="noopener"
        >{{ t.teilen }}</a
      >
    </p>
  </div>

  <form v-else @submit.prevent="contactForm">
    <div v-if="hasError" class="notification is-danger is-light">
      {{ t.fehler }}
    </div>

    <div style="position: absolute; left: -10000px" aria-hidden="true">
      <label>
        Website
        <input v-model="website" type="text" tabindex="-1" autocomplete="off" />
      </label>
    </div>

    <div class="columns">
      <div class="column">
        <div class="field">
          <label class="label">{{ t.name }} *</label>
          <div class="control">
            <input
              v-model="name"
              type="text"
              autocomplete="name"
              class="input"
              :placeholder="t.nameHinweis"
              required
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="field">
          <label class="label">{{ t.wache }} *</label>
          <div class="control">
            <input
              v-model="origin"
              type="text"
              autocomplete="organization"
              class="input"
              :placeholder="t.wacheHinweis"
              required
              :disabled="isLoading"
            />
          </div>
        </div>
      </div>
      <div class="column">
        <div class="field">
          <label class="label">{{ t.handy }} *</label>
          <div class="control">
            <input
              v-model="phone"
              type="tel"
              autocomplete="tel"
              class="input"
              :placeholder="t.handyHinweis"
              required
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="field mt-6">
          <button
            type="submit"
            class="button is-primary is-fullwidth"
            :class="{
              'is-loading': isLoading,
            }"
          >
            {{ warteliste ? t.reserveSenden : t.senden }}
          </button>
        </div>
      </div>
    </div>
  </form>
</template>
