import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { useSessionStore } from '@/entities/session'
import { checkAccess } from './guards'

declare module 'vue-router' {
  interface RouteMeta {

    title?: string
    layout?: 'default' | 'auth'

    requiresAuth?: boolean

    guestOnly?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/home').then((m) => m.HomePage),
    meta: { title: 'Home' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/about').then((m) => m.AboutPage),
    meta: { title: 'About author' },
  },
  {
    path: '/users',
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'users',
        component: () => import('@/pages/users').then((m) => m.UsersPage),
        meta: { title: 'Users' },
      },
      {

        path: ':id(\\d+)',
        name: 'user',
        component: () => import('@/pages/user-details').then((m) => m.UserDetailsPage),
        props: true,
        meta: { title: 'Профіль учасника' },
        children: [
          {

            path: 'edit',
            name: 'user-edit',
            component: () => import('@/pages/user-edit').then((m) => m.UserEditPage),
            props: true,
            meta: { title: 'Редагування учасника' },
          },
        ],
      },
    ],
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/login').then((m) => m.LoginPage),
    meta: { title: 'Login', layout: 'auth', guestOnly: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
    meta: { title: 'Сторінку не знайдено' },
  },
]

const APP_NAME = 'Vue Lottery'

export const router = createRouter({

  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior: (to, from, savedPosition) =>
    savedPosition ?? (to.path === from.path ? false : { top: 0 }),
})

router.beforeEach((to) => checkAccess(to, useSessionStore().isAuthenticated))

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ${APP_NAME}` : APP_NAME
})
