import type { Router } from 'vue-router'
import { setAuthHooks } from '@/api/http-client'
import type { useAuthStore } from '@/stores/auth'

export function installAuthInterceptor(auth: ReturnType<typeof useAuthStore>, router: Router): void {
  setAuthHooks({
    getAccessToken: () => auth.accessToken,

    refreshAccessToken: () => auth.refresh(),
    onSessionExpired: () => {
      auth.logout()
      const current = router.currentRoute.value
      if (current.name !== 'login') {
        router.push({ name: 'login', query: { redirect: current.fullPath } })
      }
    },
  })
}
