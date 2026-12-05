import { definePreset, palette } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import type { App } from 'vue'
import 'primeicons/primeicons.css'

const LotteryPreset = definePreset(Aura, {
  semantic: {
    primary: palette('#00a3dc'),
    colorScheme: {
      light: {
        primary: {
          color: '{primary.600}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.700}',
          activeColor: '{primary.800}',
        },
      },
    },
  },
})

export function setupUi(app: App): void {
  app.use(PrimeVue, {
    theme: {
      preset: LotteryPreset,

      options: { darkModeSelector: '.app-dark' },
    },
  })
  app.use(ToastService)
}
