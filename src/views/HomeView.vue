<script setup lang="ts">
const repositoryUrl = 'https://github.com/shawnkane667/vue-lottery-app'
</script>

<template>
  <section class="card">
    <div class="card-body-padded">
      <h1>Vue Lottery</h1>
      <p>Лотерея з реєстрацією учасників, пошуком та вибором переможців.</p>
      <p>Технології: Vue 3, TypeScript, Vue Router, Pinia, VeeValidate, Zod, Bootstrap, SCSS, DummyJSON.</p>
      <p>
        <RouterLink :to="{ name: 'users' }">
          Список учасників
        </RouterLink>
      </p>
      <a :href="repositoryUrl" target="_blank" rel="noopener">GitHub</a>
    </div>
  </section>
</template>
