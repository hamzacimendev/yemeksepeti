<script setup lang="ts">
/** Organism: Uygulama genelindeki modal ve çekmeceleri tek noktada bağlar (layout'lar içerir) */
</script>

<template>
  <ClientOnly>
    <OrganismsLoginModal />
    <OrganismsAddressModal />
    <OrganismsAddressFormModal />
    <OrganismsProductModal />
    <OrganismsMiniCart />
    <OrganismsMobileMenu />
    <OrganismsConfirmDialog />
    <OrganismsToastContainer />
  </ClientOnly>
</template>
