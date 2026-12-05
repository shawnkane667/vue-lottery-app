import type { RouteLocationNormalized, RouteLocationRaw } from 'vue-router'

export function checkAccess(
  to: RouteLocationNormalized,
  isAuthenticated: boolean,
): true | RouteLocationRaw {

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && isAuthenticated) {
    return { name: 'users' }
  }
  return true
}

export function safeRedirect(value: unknown): string | null {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : null
}
