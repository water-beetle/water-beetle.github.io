import { SiteShell } from '@/components/site-chrome';
import { StoryLink } from '@/components/story-context';

export default function NotFound() {
  return (
    <SiteShell>
      <div className="not-found">
        <h1>이 페이지를 찾을 수 없습니다.</h1>
        <StoryLink className="solid-link" href="/features/">
          게임 내용 보기
        </StoryLink>
      </div>
    </SiteShell>
  );
}
