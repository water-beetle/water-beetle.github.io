# ORBITAL FALL

운석 채굴부터 착륙선 조립과 시험 비행까지, ORBITAL FALL에서 할 수 있는 일을 실제 게임 화면으로 소개합니다. 공개 주소는 https://water-beetle.github.io/ 입니다.

- 홈페이지에서 집, 운석, 차고, 착륙선과 조종석을 탐색합니다.
- `/features/`에는 게임 내용별 소개와 화면이 있습니다.
- 장면과 링크는 `lib/world.ts`, 게임 소개는 `lib/features.ts`, 화면은 `lib/game-media.ts`에서 관리합니다.
- GitHub Pages의 정적 탐색을 위해 일반 링크를 사용합니다. 장면 주소, 뒤로 가기와 보던 화면으로 돌아오기를 지원합니다.

## 실행과 검사

```powershell
npm ci
npm run dev
npx tsc --noEmit
npm run test:analytics
npm run test:story
npm run build:pages
npm run check:pages
npm run preview:pages
```

`preview:pages`는 `dist/client`를 http://127.0.0.1:4173 에서 제공합니다. `main`에 푸시하면 GitHub Pages 워크플로가 실행됩니다. 촬영 출처는 [ASSETS.md](ASSETS.md)에 있습니다.
