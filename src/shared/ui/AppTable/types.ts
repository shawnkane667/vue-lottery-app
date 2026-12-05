export interface AppTableColumn {
  field: string
  header: string
  sortable?: boolean

  style?: string
}

export type AppTableSortOrder = 'asc' | 'desc'
