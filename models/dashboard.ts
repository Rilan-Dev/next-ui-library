export interface DashboardData {
  instancecount: number
  databasecount: number
  objectscount: number
  objectsclassifiedcount: number
}

export interface DatabaseInfo {
  instance: string
  databasename: string
  totalobjects: number
  classifiedobjects: number
  notclassifiedobjects: number
}

export interface DatabaseResponse {
  count: number
  page_count: number
  next: string | null
  previous: string | null
  results: DatabaseInfo[]
}
