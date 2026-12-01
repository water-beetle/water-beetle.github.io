import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import { SiteShell } from '@/components/site-chrome';
import { StoryLink } from '@/components/story-context';
import { featureHref, features } from '@/lib/features';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '게임 내용',
  description:
    'ORBITAL FALL의 집, 운석 채굴, 착륙선 조립과 비행을 실제 게임 화면으로 살펴보세요.',
  alternates: { canonical: '/features/' },
};

export default function GameFeatures() {
  return (
    <SiteShell>
      <header className="feature-index-heading">
        <h1>게임 내용</h1>
      </header>
      <nav className="game-feature-list" aria-label="게임 내용 목록">
        <ul>
          {features.map((feature, index) => {
            const cover = feature.media[0];
            return (
              <li key={feature.slug}>
                <StoryLink href={featureHref(feature.slug)}>
                  <img
                    className="feature-index-image"
                    src={index === 0 ? cover.src : cover.thumbnail}
                    alt=""
                    width={cover.width}
                    height={cover.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className="feature-index-copy">
                    <h2>{feature.title}</h2>
                    <p>{feature.summary}</p>
                  </div>
                  <ChevronRight size={19} aria-hidden="true" />
                </StoryLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </SiteShell>
  );
}
