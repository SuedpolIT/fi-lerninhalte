import { XMLParser } from 'fast-xml-parser'

const HEISE_FEED_URL = 'https://www.heise.de/rss/heise-atom.xml'

export type NewsItem = {
  title: string
  summary: string
  url: string
  publishedAt: string
}

const textValue = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && '#text' in value) {
    return String((value as { '#text': unknown })['#text'])
  }
  return ''
}

const plainText = (value: unknown): string =>
  textValue(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export async function getHeiseNews(limit = 6): Promise<NewsItem[]> {
  // Die lokale Vorschau läuft in einer abgeschirmten Umgebung ohne ausgehenden
  // Netzwerkzugriff. Im Produktionsbetrieb wird der Heise-Feed weiterhin geladen.
  if (process.env.NODE_ENV === 'development') return []

  try {
    const response = await fetch(HEISE_FEED_URL, {
      headers: { Accept: 'application/atom+xml, application/xml;q=0.9' },
      next: { revalidate: 1800 },
    })
    if (!response.ok) return []

    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' })
    const parsed = parser.parse(await response.text()) as {
      feed?: { entry?: unknown | unknown[] }
    }
    const entries = Array.isArray(parsed.feed?.entry)
      ? parsed.feed.entry
      : parsed.feed?.entry
        ? [parsed.feed.entry]
        : []

    return entries.slice(0, limit).flatMap((raw) => {
      if (!raw || typeof raw !== 'object') return []
      const entry = raw as Record<string, unknown>
      const links = Array.isArray(entry.link) ? entry.link : [entry.link]
      const alternate = links.find((link) =>
        Boolean(link && typeof link === 'object' && (link as Record<string, unknown>).rel === 'alternate'),
      ) as Record<string, unknown> | undefined
      const fallback = links.find((link) => link && typeof link === 'object') as Record<string, unknown> | undefined
      const url = String(alternate?.href || fallback?.href || '')
      const title = plainText(entry.title)
      if (!url || !title) return []

      return [{
        title,
        summary: plainText(entry.summary || entry.content),
        url,
        publishedAt: String(entry.published || entry.updated || ''),
      }]
    })
  } catch {
    return []
  }
}
