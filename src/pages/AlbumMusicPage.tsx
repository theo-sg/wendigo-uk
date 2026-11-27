import { Link } from 'react-router-dom'
import SafeIframe from '../components/common/SafeIframe'
import SEO from '../components/common/SEO'
import { SONGS } from '../constants/songs'
import type { AlbumPageData } from '../constants/albums'

type AlbumMusicPageProps = {
  album: AlbumPageData
}

export default function AlbumMusicPage({ album }: AlbumMusicPageProps) {
  const tracklistHeadingId = `${album.slug}-music-songs-heading`
  const backgroundImage = album.backgroundImage
    ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.45) 14%, #000 38%, #000 100%), url("${album.backgroundImage}")`
    : undefined

  return (
    <>
      <SEO
        title={album.seoTitle}
        description={album.description}
        image={album.cover}
        url={`/music/${album.slug}`}
        type="music.album"
      />
      <section
        className="section home-anchor-section music-page-section song-page-section album-page-section"
        style={{ backgroundImage }}
      >
        <div className="page-padding">
          <div className="container padding-top">
            <img className="album-cover" src={album.cover} alt={`${album.title} cover`} />
            <Link className="song-back-link" to="/#music">
              back to music
            </Link>
            <p className="song-page-intro-copy">{album.intro}</p>

            {album.spotifyEmbed ? (
              <div className="embed-frame-wrap album-page-embed-wrap">
                <SafeIframe
                  className="spotify-embed spotify-embed-compact"
                  src={album.spotifyEmbed}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  title={`${album.title} on Spotify`}
                />
              </div>
            ) : null}

            {album.bandcampEmbed ? (
              <div className="embed-frame-wrap album-page-embed-wrap">
                <SafeIframe
                  className="bandcamp-album-embed"
                  src={album.bandcampEmbed}
                  title={`${album.title} on Bandcamp`}
                />
              </div>
            ) : null}

            <section className="album-tracklist" aria-labelledby={tracklistHeadingId}>
              <h2 id={tracklistHeadingId} className="anchor-title section-title-center">
                songs
              </h2>
              <div className="music-song-gallery" aria-label={`${album.title} songs`}>
                {album.tracks.map((slug) => {
                  const song = SONGS[slug]

                  return (
                    <Link
                      key={song.slug}
                      className="music-song-card"
                      to={`/music/${song.slug}`}
                      aria-label={song.title}
                    >
                      <img
                        className="music-song-cover"
                        src={song.cover}
                        alt={`${song.title} cover art`}
                        loading="lazy"
                      />
                    </Link>
                  )
                })}
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
