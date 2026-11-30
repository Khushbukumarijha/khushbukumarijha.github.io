const files = import.meta.glob<string>('./portfolio-images/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const images = new Map(Object.entries(files).map(([path, url]) => {
  const filename = path.slice(path.lastIndexOf('/') + 1)
  const name = filename.slice(0, filename.lastIndexOf('.'))
  return [name, url]
}))

export function publishedImage(name: string) {
  return images.get(name)
}
