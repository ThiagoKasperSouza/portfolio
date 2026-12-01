const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000'

export type ApiCategory = { id: string; name: string; slug: string; order: number; active: boolean }

export type ApiArtifact = { name: string; url: string }

export type ApiProject = {
  id: string
  slug: string
  name: string
  category: ApiCategory
  tag: string
  description: string
  artifacts: ApiArtifact[]
  year: string
  role: string
  coverUrl: string | null
  repositoryUrl: string | null
  order: number
  published: boolean
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`)
  if (!response.ok) throw new Error(`Falha ao carregar ${path} (${response.status})`)
  return response.json() as Promise<T>
}

export function fetchCategories(): Promise<ApiCategory[]> {
  return request<ApiCategory[]>('/api/categories')
}

export function fetchProjects(category?: string): Promise<ApiProject[]> {
  const query = category && category !== 'Todos' ? `?category=${encodeURIComponent(category)}` : ''
  return request<ApiProject[]>(`/api/projects${query}`)
}
