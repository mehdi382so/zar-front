<script setup lang="ts">
import HeroHeader from '~/components/pages/main/HeroHeader.vue';
import Intro from '~/components/pages/main/Intro.vue';
import NewsSection from '~/components/pages/main/news/NewsSection.vue';
import ProductShowcase from '~/components/pages/main/products/ProductShowcase.vue';
import Services from '~/components/pages/main/Services.vue';
import Stats from '~/components/pages/main/Stats.vue';
import AppDivider from '~/components/ui/AppDivider.vue';

const { t } = useI18n()
</script>

<template>
  <HeroHeader />
  <Stats />
  
  <AppDivider :label="t('divider.about_us')"/>
  <Intro />
  
  <AppDivider :label="t('divider.products')" :button-text="t('divider.view_all')"/>
  <ProductShowcase />

  <AppDivider :label="t('divider.news')" :button-text="t('divider.view_all')"/>
  <NewsSection />

  <AppDivider :label="t('divider.services')"/>
  <Services />
</template>
