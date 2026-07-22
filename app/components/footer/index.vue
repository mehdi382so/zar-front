<script setup>
const quickLinks = computed(() => [
  { label: $t('footer.quickLinks.links.home'), href: '#' },
  { label: $t('footer.quickLinks.links.services'), href: '#' },
  { label: $t('footer.quickLinks.links.portfolio'), href: '#' },
  { label: $t('footer.quickLinks.links.contact'), href: '#' },
])

const companyLinks = computed(() => [
  { label: $t('footer.company.links.about'), href: '#' },
  { label: $t('footer.company.links.faq'), href: '#' },
  { label: $t('footer.company.links.blog'), href: '#' },
  { label: $t('footer.company.links.contact'), href: '#' },
  { label: $t('footer.company.links.careers'), href: '#' },
])

const serviceLinks = computed(() => [
  { label: $t('footer.services.links.webDesign'), href: '#' },
  { label: $t('footer.services.links.appDev'), href: '#' },
  { label: $t('footer.services.links.seo'), href: '#' },
  { label: $t('footer.services.links.uiDesign'), href: '#' },
  { label: $t('footer.services.links.techSupport'), href: '#' },
])

</script>

<template>
  <footer class="bg-(--theme-03) border-t border-(--theme-05)">
    <div class="max-w-7xl mx-auto px-6 py-14">
      <div class="grid gap-10 grid-cols-[repeat(auto-fit,minmax(214px,1fr))]">
        <!-- Brand Column -->
        <FooterBrand />
        
        <!-- Quick Links Column -->
        <FooterNavColumn :title="$t('footer.quickLinks.title')" :links="quickLinks"/>
        
        <!-- Company Column -->
        <FooterNavColumn :title="$t('footer.company.title')" :links="companyLinks"/>
        
        <!-- Services Column -->
        <FooterNavColumn :title="$t('footer.services.title')" :links="serviceLinks"/>
        
        <!-- Newsletter Column -->
        <FooterNewsletter />
      </div>
      
      <!-- Bottom Bar -->
      <FooterBottom />
    </div>
  </footer>
</template>
about