<script setup>
// English version of pages/nullserie/wettkampf/tickets.vue
definePageMeta({ sprachen: { de: "/wettkampf/tickets", en: "/en/race/entry-fee" } });

const titel = "Eskalation Frankfurt · Pilot Run · Entry fee";
const text =
  "Entry fee for the Pilot Run: the earlier you sign up, the less you pay. Invitation only.";

useSeoMeta({
  title: "Entry fee",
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
      <PageIntro title="Entry fee">
        <p>The earlier you sign up, the less you pay.</p>
      </PageIntro>

      <StartgebuehrListe class="mb-3" />

      <p class="is-size-7 has-text-grey">Late comers pay extra.</p>

      <AnmeldeButton class="mt-5" :preisstufen="false" />

      <h2 class="title is-4 mt-6">Who can sign up</h2>

      <div class="content">
        <p>
          The Pilot Run is invitation only: you can run if you've already
          started at one of our races. You also need a valid G 26.3.
          <NuxtLink
            to="/en/participants/invitation"
            class="has-text-weight-bold gold-link"
            >Who's invited →</NuxtLink
          >
        </p>
      </div>
    </div>
  </section>
</template>
