<template>
  <div class="min-h-screen transition-colors duration-300 bg-(--theme-01)">
    <Navbar />

    <main>
      <slot />
    </main>

    <Footer />
  </div>
</template>
