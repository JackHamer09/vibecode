<template>
  <div class="min-h-screen bg-mesh-dense flex items-center justify-center relative overflow-hidden">
    <div
      v-gsap.parallax.slower-3
      class="absolute top-16 left-[8%] w-72 h-72 rounded-full bg-iris-violet/10 blur-3xl pointer-events-none"
    />
    <div
      v-gsap.parallax.slower-2
      class="absolute bottom-24 right-[12%] w-96 h-96 rounded-full bg-iris-cyan/8 blur-3xl pointer-events-none"
    />
    <div
      v-gsap.parallax.slower-4
      class="absolute top-1/3 right-[25%] w-56 h-56 rounded-full bg-iris-pink/8 blur-3xl pointer-events-none"
    />

    <h1
      v-gsap.fromInvisible.fromTo="[{ y: 30 }, { y: 0 }]"
      class="relative z-10 font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-text-primary"
    >
      Hello World
    </h1>
  </div>
</template>
