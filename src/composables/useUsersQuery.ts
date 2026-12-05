import { computed } from 'vue'
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router'
import type { UserSortField } from '@/types/user'

export const PAGE_SIZE = 10

const SORT_FIELDS: readonly UserSortField[] = ['firstName', 'age']

function single(value: unknown): string {
  const item = Array.isArray(value) ? value[0] : value
  return typeof item === 'string' ? item : ''
}

export function useUsersQuery() {
  const route = useRoute()
  const router = useRouter()

  const page = computed(() => {
    const value = Number.parseInt(single(route.query.page), 10)
    return Number.isFinite(value) && value > 0 ? value : 1
  })
  const search = computed(() => single(route.query.q).trim())
  const sortBy = computed(() => {
    const value = single(route.query.sort) as UserSortField
    return SORT_FIELDS.includes(value) ? value : undefined
  })
  const order = computed<'asc' | 'desc'>(() => (single(route.query.order) === 'desc' ? 'desc' : 'asc'))

  function update(patch: LocationQueryRaw): void {
    const query: LocationQueryRaw = { ...route.query, ...patch }

    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === '' || (key === 'page' && value === 1)) delete query[key]
    }
    router.push({ query })
  }

  function setPage(value: number): void {
    update({ page: value })
  }

  function setSearch(value: string): void {

    update({ q: value, page: 1 })
  }

  function toggleSort(field: UserSortField): void {

    const nextOrder = sortBy.value === field && order.value === 'asc' ? 'desc' : 'asc'
    update({ sort: field, order: nextOrder, page: 1 })
  }

  return { page, search, sortBy, order, setPage, setSearch, toggleSort }
}
