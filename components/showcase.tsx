import { WorldExplorer } from './world-explorer';
import { worldScenes } from '@/lib/world';

export function Showcase() {
  return (
    <>
      <h1 className="sr-only">ORBITAL FALL – 운석으로 만드는 나의 첫 우주선</h1>
      <WorldExplorer />
      <noscript>
        <style>
          {
            '.world-explorer{display:none!important}.is-home .site-header{position:relative!important}.world-fallback{display:block!important}.is-home{height:auto!important;overflow:visible!important}'
          }
        </style>
        <article className="world-fallback" aria-label="게임 장면">
          {worldScenes.map((scene) => (
            <section key={scene.id}>
              <h2>{scene.title.replace('\n', ' ')}</h2>
              <p>{scene.intro}</p>
              {scene.shots.map((shot) => (
                <figure key={shot.id}>
                  <img
                    src={shot.photo.src}
                    alt={shot.photo.alt}
                    width={shot.photo.width}
                    height={shot.photo.height}
                    loading="lazy"
                  />
                  <figcaption>{shot.note}</figcaption>
                </figure>
              ))}
              <a href={scene.feature}>게임 내용 보기 ↗</a>
            </section>
          ))}
        </article>
      </noscript>
    </>
  );
}
