<script setup>
definePageMeta({ sprachen: { de: "/wettkampf/bedingungen", en: "/en/race/conditions" } });
const titel = "Eskalation · Allgemeine Bedingungen";
const text =
  "Was bei jedem unserer Wettkämpfe gilt: Ausrüstung, G 26.3, Disqualifikation, Startgebühr und Haftung.";

useSeoMeta({
  title: "Allgemeine Bedingungen",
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
      <PageIntro title="Allgemeine Bedingungen">
        <p>
          Das gilt im Prinzip bei jedem unserer Wettkämpfe. Was Eskalation
          anders macht, steht unter
          <NuxtLink to="/wettkampf/regeln" class="gold-link"
            >Regeln & Wertung →</NuxtLink
          >
        </p>
      </PageIntro>

      <AllgemeineBedingungen />
    </div>
  </section>
</template>
