import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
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
      <div className="article-header">
        <h1>게임 내용</h1>
      </div>
      <nav
        className="feature-list game-feature-list"
        aria-label="게임 내용 목록"
      >
        {features.map((feature) => (
          <StoryLink key={feature.slug} href={featureHref(feature.slug)}>
            <div>
              <h2>{feature.title}</h2>
              <p>{feature.summary}</p>
            </div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </StoryLink>
        ))}
      </nav>
    </SiteShell>
  );
}
