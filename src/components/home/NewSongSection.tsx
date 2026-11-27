import fateLogo from '../../assets/release/fate-logo.png'
import fateCoverBackground from '../../assets/release/fate-cover-background.jpg'
import fatePreviewGif from '../../assets/release/fate-preview.gif'
import { EXTERNAL_LINKS } from '../../constants/links'
import ExternalLink from '../common/ExternalLink'

export default function NewSongSection() {
  return (
    <section className="section new-song-section">
      <div className="page-padding">
        <div className="container padding-top">
          <div className="new-song-visual">
            <div className="new-song-header">
              <img
                alt="Wendigo FATE EP"
                className="new-song-logo"
                loading="eager"
                src={fateLogo}
              />
              <p><b>our debut EP, out now.</b></p>
            </div>

            <div
              className="new-song-cover"
              style={{ backgroundImage: `url(${fateCoverBackground})` }}
            >
              <ExternalLink
                className="merch-product-button new-song-stream"
                href={EXTERNAL_LINKS.albums.fate.spotify}
                target="_blank"
                aria-label="Stream FATE on your preferred music platform"
              >
                stream now
              </ExternalLink>

              <img
                alt="FATE EP preview"
                className="new-song-gif"
                loading="eager"
                src={fatePreviewGif}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
