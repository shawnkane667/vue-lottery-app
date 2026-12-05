import type { Router } from 'vue-router'
import { setAuthHooks } from '@/shared/api'
import type { useSessionStore } from '@/entities/session'

export function installAuthInterceptor(
  session: ReturnType<typeof useSessionStore>,
  router: Router,
): void {
  setAuthHooks({
    getAccessToken: () => session.accessToken,

    refreshAccessToken: () => session.refresh(),
    onSessionExpired: () => {
      session.clearSession()
      const current = router.currentRoute.value
      if (current.name !== 'login') {
        router.push({ name: 'login', query: { redirect: current.fullPath } })
      }
    },
  })
}
