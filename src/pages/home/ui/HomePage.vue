<script setup lang="ts">
import { AppButton, AppCard } from '@/shared/ui'

const repositoryUrl = 'https://github.com/shawnkane667/vue-lottery-app'
</script>

<template>
  <AppCard>
    <h1>Vue Lottery</h1>
    <p>Лотерея з реєстрацією учасників, пошуком та вибором переможців.</p>
    <p>Технології: Vue 3, TypeScript, Vue Router, Pinia, PrimeVue, FSD, VeeValidate, Zod, SCSS, DummyJSON.</p>
    <p>
      <RouterLink :to="{ name: 'users' }">
        Список учасників
      </RouterLink>
    </p>
    <AppButton label="GitHub" :href="repositoryUrl" />
  </AppCard>
</template>
