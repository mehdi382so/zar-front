<template>
    <!-- Hero Section -->
    <section class="relative h-[calc(100vh-81px)] xl:h-[calc(100vh-130px)]">
      
      <!-- Background Image -->
      <div class="set-bg absolute inset-0 bg-cover bg-right bg-no-repeat rtl:scale-x-[-1]" />

      <!-- Overlay -->
      <div class="absolute inset-0 bg-(--overlay)" />

      <!-- Content -->
      <div class="relative z-10 mx-auto flex min-h-[calc(100vh-81px)] xl:min-h-[calc(100vh-130px)] max-w-7xl items-center px-4">
        <div class="max-w-2xl">
          <span class="mb-4 inline-block rounded-full px-4 py-1 text-sm font-medium bg-blue-500/20 text-blue-300">
            {{ $t('hero.tag') }}
          </span>

          <h1 class="text-4xl font-extrabold leading-tight text-(--just-white) md:text-6xl">
            {{ $t('hero.title') }}
          </h1>
          
          <p class="mt-6 text-lg leading-8 text-(--just-gray)">
            {{ $t('hero.description') }}
          </p>

          <div class="mt-8 flex flex-wrap gap-4">
            <!-- Primary Button -->
            <button class="cursor-pointer rounded-xl bg-(--button-01) transition px-7 py-3 
                           font-semibold text-(--just-white) hover:bg-(--hover-button-01)">
              {{ $t('hero.button-1') }}
            </button>

            <!-- Secondary Button -->
            <button class="cursor-pointer rounded-xl border px-7 py-3 font-semibold backdrop-blur
                           transition border-(--just-gray) text-(--just-white) hover:bg-black/20">
              {{ $t('hero.button-2') }}
            </button>
          </div>
        </div>
      </div>
    </section>
</template>

<style scoped>
.set-bg { background-image: url("../../../assets/images/banners/banner-01.png"); }
</style>
