import { EXTERNAL_LINKS } from '../../constants/links'
import ExternalLink from '../common/ExternalLink'
import SafeIframe from '../common/SafeIframe'

export default function NewsSection() {
  const instagramNews = [
    {
      title: '\"FATE\" EP out now',
      excerpt: '\"FATE\" is yours, everywhere.',
      embed: EXTERNAL_LINKS.instagramPostEmbeds.debutEp,
    },
    {
      title: 'FIRST BRIGHTON SHOW',
      excerpt: 'supporting Long Suffering Wife at The Rossi Bar',
      embed: EXTERNAL_LINKS.instagramPostEmbeds.firstBrightonShow,
    },
    {
      title: 'SUPPORTING JAM MERCHANTS AT THEIR EP RELEASE SHOW',
      excerpt: "supporting Jam Merchants at their \"Wet Paint\" EP release show, at Barfly, London",
      embed: EXTERNAL_LINKS.instagramPostEmbeds.jamMerchants,
    },
  ]

  return (
    <section id="news" className="section home-anchor-section news-section">
      <div className="page-padding">
        <div className="container padding-top">
          <h2 className="anchor-title section-title-center">news</h2>

          {instagramNews.map((item) => (
            <article key={item.embed} className="news-blog-preview" aria-label="Instagram news">
              <h3 className="news-blog-title">{item.title}</h3>
              <p className="news-blog-excerpt">{item.excerpt}</p>
              <div className="news-instagram-wrap">
                <SafeIframe
                  className="news-instagram-embed"
                  src={item.embed}
                  allowTransparency={true}
                  allow="encrypted-media"
                  title={`${item.title} on Instagram`}
                />
              </div>
            </article>
          ))}

          <article className="news-blog-preview" aria-label="TOWER music video">
            <h3 className="news-blog-title">TOWER music video out now</h3>
            <div className="news-video-wrap">
              <div className="youtube-embed-wrap">
                <SafeIframe
                  className="youtube-embed"
                  src={EXTERNAL_LINKS.tracks.tower.youtubeEmbed}
                  title="TOWER official music video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <ExternalLink
              className="news-blog-link"
              href="https://youtu.be/5Msc-gEr_qg?si=K_Bd2wA844ZLNagY"
              target="_blank"
            >
              watch on YouTube
            </ExternalLink>
          </article>

          <article className="news-blog-preview" aria-label="TOWER review">
            <h3 className="news-blog-title">TOWER review</h3>
            <ExternalLink
              className="news-blog-link"
              href={EXTERNAL_LINKS.press.towerReview}
              target="_blank"
            >
              read the review on Rock-Fueguino
            </ExternalLink>
            <p><i>"Hailing from London, UK, Wendigo delivers a heavy and dense slice of "grungegaze" with "Tower," a moody, energetic, and undeniably sexy 3'21'' track that serves as the second single from their upcoming EP. Driven by a gritty, distorted bass, modulated post-punk guitars, and martial drumming, the song perfectly encapsulates the band's raw, unapologetic blend of shoegaze, garage rock, and alternative rock. Lyrically, "Tower" is a dark love song that explores the painful vulnerability of realizing you are the toxic one in a relationship, capturing the desperate wish to change and the paralyzing fear of ruining someone you care about. Elevated by the immense production of Jig Dube, the track channels the sinister, driving riffs of Queens of the Stone Age and Tigercub while maintaining a hazy, effects-heavy wall of noise. Ultimately, this deeply honest and emotionally charged anthem effortlessly draws listeners into its dark, captivating sonic embrace, cementing Wendigo's place in the vanguard of the modern alt-rock landscape."</i></p>
          </article>

          <article className="news-blog-preview" aria-label="Instagram news">
            <h3 className="news-blog-title">camden assembly, march fifth - our biggest headline show so far</h3>
            <p className="news-blog-excerpt">our biggest show so far, march fifth, at @camdenassembly, last week. a new era of wendigo is upon us. thank you all for being a part of it, and thank you to the incredibly talented @ethnephoto for these photos, and @liamchapmanaudio for bringing di-gaze to life live</p>
            <div className="news-instagram-wrap">
              <SafeIframe
                className="news-instagram-embed"
                src={EXTERNAL_LINKS.embeds.instagramPost}
                allowTransparency={true}
                allow="encrypted-media"
                title="Wendigo Instagram post"
              />
            </div>
          </article>

          <article className="news-blog-preview" aria-label="External blog preview">
            <h3 className="news-blog-title">our interview with Voxwave for <b>XXII</b></h3>
            <p className="news-blog-excerpt">
              A Stare That Hits Hard: &quot;Wendigo&apos;s Music Should Feel Like A Kubrick Stare&quot; &mdash; And They Mean It
            </p>
            <ExternalLink
              aria-label="Open Voxwave article"
              className="news-blog-image-link"
              href={EXTERNAL_LINKS.press.voxwaveArticle}
              target="_blank"
            >
              <img
                alt="Voxwave article preview"
                className="news-blog-preview-image"
                loading="lazy"
                src={EXTERNAL_LINKS.press.voxwaveImage}
              />
            </ExternalLink>
            <ExternalLink
              className="news-blog-link"
              href={EXTERNAL_LINKS.press.voxwaveArticle}
              target="_blank"
            >
              read full article
            </ExternalLink>
          </article>
        </div>
      </div>
    </section>
  )
}
