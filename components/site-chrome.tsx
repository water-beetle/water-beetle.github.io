'use client';

import { useEffect, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { StoryLink, useStory } from './story-context';
import { arrival } from '@/lib/world';
import { sceneHref, type SceneSelection } from '@/lib/world-navigation.mjs';

export function SiteHeader() {
  const path = usePathname() || '/';
  return (
    <header className="site-header">
      <StoryLink
        href={sceneHref(arrival)}
        className="brand"
        aria-label="ORBITAL FALL 첫 장면"
      >
        <span className="brand-symbol" aria-hidden="true" />
        <span>
          ORBITAL<span className="brand-light">FALL</span>
        </span>
      </StoryLink>
      <nav aria-label="주 메뉴">
        <StoryLink
          href={sceneHref(arrival)}
          aria-current={path === '/' ? 'page' : undefined}
        >
          장면 탐색
        </StoryLink>
        <StoryLink
          href="/features/"
          aria-current={path.startsWith('/features') ? 'page' : undefined}
        >
          게임 내용
        </StoryLink>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} water-beetle · ORBITAL FALL</span>
      <div>
        <a href="#top">맨 위로 ↑</a>
      </div>
      <details>
        <summary>방문 통계와 댓글 안내</summary>
        <p>
          Google Analytics는 DNT·GPC 설정을 존중합니다. URL 쿼리와 해시,
          이름·이메일은 추가 전송하지 않습니다. 댓글은 GitHub Discussions와
          giscus를 사용합니다.
        </p>
      </details>
    </footer>
  );
}

export function SiteShell({
  children,
  scene = arrival,
}: {
  children: ReactNode;
  scene?: SceneSelection;
}) {
  const { returnPoint, leaveFeature } = useStory();
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.querySelector(
          'dialog[open], [role="dialog"][aria-modal="true"]',
        )
      ) {
        leaveFeature(scene);
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [leaveFeature, scene]);

  return (
    <section className="reader-panel" aria-label="게임 소개">
      <div className="reader-bar">
        <a
          className="reader-return"
          href={returnPoint?.path || sceneHref(scene)}
          onClick={(event) => {
            if (
              event.button === 0 &&
              !event.metaKey &&
              !event.ctrlKey &&
              !event.shiftKey &&
              !event.altKey
            ) {
              event.preventDefault();
              leaveFeature(scene);
            }
          }}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {returnPoint?.path === '/'
            ? '보던 장면으로'
            : returnPoint
              ? '게임 내용으로'
              : '장면 탐색으로'}
        </a>
      </div>
      <div className="reader-content">{children}</div>
      <SiteFooter />
    </section>
  );
}
