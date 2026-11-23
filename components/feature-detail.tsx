import { ArrowUpRight } from 'lucide-react';
import { SiteShell } from './site-chrome';
import { StoryLink } from './story-context';
import { Gallery } from './gallery';
import { ArticleComments } from './article-comments';
import { featureHref, type Feature } from '@/lib/features';

export function FeatureDetail({
  feature,
  next,
}: {
  feature: Feature;
  next: Feature;
}) {
  return (
    <SiteShell scene={feature.scene}>
      <article id="article-content" className="article-page feature-page">
        <header className="article-header">
          <h1
            data-analytics-article={'feature/' + feature.slug}
            data-article-title={feature.title}
            data-article-type="feature"
          >
            {feature.title}
          </h1>
          <p className="article-summary">{feature.summary}</p>
        </header>
        <section className="feature-facts" aria-labelledby="play-title">
          <h2 id="play-title">게임에서 할 수 있는 것</h2>
          <ul>
            {feature.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
        <section className="feature-gallery" aria-labelledby="screens-title">
          <h2 id="screens-title">게임 화면</h2>
          <Gallery media={feature.media} title={feature.title} />
        </section>
        <nav className="article-next" aria-label="다른 게임 내용">
          <StoryLink className="story-link" href={featureHref(next.slug)}>
            {next.title} <ArrowUpRight size={16} aria-hidden="true" />
          </StoryLink>
        </nav>
        <ArticleComments
          articleId={'feature-' + feature.slug}
          articlePath={featureHref(feature.slug)}
        />
      </article>
    </SiteShell>
  );
}
