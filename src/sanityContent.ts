import { createClient } from "@sanity/client";

export interface ProductContent {
  _id: string;
  title: string;
  category?: string;
  description?: string;
  image?: string;
  price?: number;
  currency?: string;
}

export interface EventContent {
  _id: string;
  title: string;
  description?: string;
  venue?: string;
  address?: string;
  city?: string;
  startsAt?: string;
  ticketUrl?: string;
  poster?: string;
}

export interface ArtistContent {
  _id: string;
  name: string;
  shortBio?: string;
  portrait?: string;
  genres?: string[];
  instagram?: string;
  spotify?: string;
  appleMusic?: string;
}

export interface ReleaseContent {
  _id: string;
  title: string;
  releaseType?: string;
  description?: string;
  releaseDate?: string;
  coverArt?: string;
  artist?: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  youtubeUrl?: string;
}

export interface EditorialContent {
  _id: string;
  title: string;
  format?: string;
  excerpt?: string;
  body?: string;
  author?: string;
  publishedAt?: string;
  coverImage?: string;
}

export interface SiteContent {
  homepage?: {
    heroEyebrow?: string;
    heroTitle?: string;
    heroText?: string;
    heroImage?: string;
    primaryCtaLabel?: string;
    primaryCtaUrl?: string;
    featuredArtists?: ArtistContent[];
    featuredReleases?: ReleaseContent[];
    featuredEvents?: EventContent[];
  } | null;
  products: ProductContent[];
  events: EventContent[];
  artists: ArtistContent[];
  releases: ReleaseContent[];
  about?: {
    title?: string;
    intro?: string;
    coverImage?: string;
    story?: string;
    values?: Array<{ title?: string; description?: string }>;
  } | null;
  editorial: EditorialContent[];
}

const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "o9wcuk9w",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
  useCdn: true,
  perspective: "published",
});

const siteContentQuery = `{
  "homepage": *[_type == "homepage"][0] {
    heroEyebrow,
    heroTitle,
    heroText,
    primaryCtaLabel,
    primaryCtaUrl,
    "heroImage": heroImage.asset->url,
    "featuredArtists": featuredArtists[]->{_id, name, shortBio, "portrait": portrait.asset->url},
    "featuredReleases": featuredReleases[]->{_id, title, releaseType, description, "coverArt": coverArt.asset->url, "artist": artist->name, spotifyUrl, appleMusicUrl, youtubeUrl},
    "featuredEvents": featuredEvents[]->{_id, title, venue, address, city, startsAt, ticketUrl, "poster": poster.asset->url}
  },
  "products": *[_type == "product"] | order(_createdAt desc)[0...30] {
    _id, title, category, price, currency,
    "description": pt::text(description),
    "image": mainImage.asset->url
  },
  "events": *[_type == "event"] | order(startsAt asc)[0...30] {
    _id, title, venue, address, city, startsAt, ticketUrl,
    "description": pt::text(description),
    "poster": poster.asset->url
  },
  "artists": *[_type == "artist"] | order(name asc)[0...50] {
    _id, name, shortBio, genres, instagram, spotify, appleMusic,
    "portrait": portrait.asset->url
  },
  "releases": *[_type == "musicRelease"] | order(releaseDate desc)[0...30] {
    _id, title, releaseType, description, releaseDate, spotifyUrl, appleMusicUrl, youtubeUrl,
    "coverArt": coverArt.asset->url,
    "artist": artist->name
  },
  "about": *[_type == "aboutPage"][0] {
    title, intro, values,
    "coverImage": coverImage.asset->url,
    "story": pt::text(story)
  },
  "editorial": *[_type == "editorial"] | order(publishedAt desc)[0...50] {
    _id, title, format, excerpt, author, publishedAt,
    "coverImage": coverImage.asset->url,
    "body": pt::text(body)
  }
}`;

export async function loadSiteContent(): Promise<SiteContent> {
  return client.fetch<SiteContent>(siteContentQuery);
}
