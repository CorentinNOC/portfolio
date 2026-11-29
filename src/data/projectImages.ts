const files = import.meta.glob<string>('/src/assets/projects/*/*.{webp,avif,png,jpg}', {
  eager: true,
  import: 'default',
})

/** URLs des images du dossier du projet, triées par nom de fichier. */
export function screens(slug: string): [string, ...string[]] {
  const images = Object.entries(files)
    .filter(([path]) => path.startsWith(`/src/assets/projects/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src)

  if (images.length === 0) {
    throw new Error(`Aucune image trouvée dans src/assets/projects/${slug}/`)
  }
  return images as [string, ...string[]]
}
