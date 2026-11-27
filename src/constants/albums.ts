import FateCover from '../assets/coverimage/fate.png'
import FateBackground from '../assets/release/fate-cover-background.jpg'
import { EXTERNAL_LINKS } from './links'
import { FATE_TRACK_ORDER, type SongSlug } from './songs'

export type AlbumPageData = {
  slug: string
  title: string
  seoTitle: string
  description: string
  intro: string
  cover: string
  backgroundImage?: string
  spotifyEmbed?: string
  bandcampEmbed?: string
  tracks: SongSlug[]
}

export const ALBUMS = {
  fate: {
    slug: 'fate',
    title: 'FATE',
    seoTitle: 'FATE EP - wendigo',
    description: 'Listen to FATE, the debut EP by Wendigo.',
    intro: "\"FATE\", our debut EP.",
    cover: FateCover,
    backgroundImage: FateBackground,
    spotifyEmbed: EXTERNAL_LINKS.albums.fate.spotifyEmbed,
    bandcampEmbed: EXTERNAL_LINKS.albums.fate.bandcampEmbed,
    tracks: FATE_TRACK_ORDER,
  },
} satisfies Record<string, AlbumPageData>
