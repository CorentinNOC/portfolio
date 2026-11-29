export interface Project {
  slug: string
  title: string
  summary: string
  stack: string[]
  images: [string, ...string[]]
  links: { demo?: string; github?: string }
}

export interface Experience {
  slug: string
  company: string
  role?: string
  start: string
  end: string
  description: string
  stack: string[]
}
