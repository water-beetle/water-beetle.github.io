import { gameMedia, type FeatureMedia } from './game-media';
import { featureHref } from './features';
import type { SceneId, SceneSelection } from './world-navigation.mjs';

export type WorldPhoto = FeatureMedia & { portrait?: string };
export type WorldTarget = {
  id: string;
  label: string;
  hint: string;
  x: number;
  y: number;
  mobile?: { x: number; y: number };
  labelPosition?: 'left' | 'above' | 'below';
  to: SceneSelection;
};
type WorldShot = {
  id: string;
  name: string;
  photo: WorldPhoto;
  note: string;
  targets?: WorldTarget[];
};
type WorldScene = {
  id: SceneId;
  name: string;
  title: string;
  intro: string;
  parent: SceneSelection;
  feature: string;
  shots: WorldShot[];
  next?: { label: string; to: SceneSelection };
};
const m = gameMedia;
export const arrival: SceneSelection = { scene: 'clearing', shot: 'arrival' };
export const worldScenes: WorldScene[] = [
  {
    id: 'clearing',
    name: '작은 행성 P01',
    title: '운석을 캐서,\n내 우주선을 만든다.',
    intro:
      '집 앞에 떨어진 운석을 곡괭이로 캐고, 차고에서 첫 착륙선을 조립합니다.',
    parent: arrival,
    feature: featureHref('planets'),
    shots: [
      {
        id: 'arrival',
        name: '집이 있는 행성 P01',
        photo: m.planet,
        note: '지평선이 휘어 보이는 작은 행성에서 출발합니다.',
        targets: [
          {
            id: 'enter-home',
            label: '작은 집',
            hint: '현관의 곡괭이',
            x: 45.6,
            y: 47.2,
            mobile: { x: 44, y: 47.4 },
            labelPosition: 'left',
            to: { scene: 'home', shot: 'entry' },
          },
          {
            id: 'enter-meteor',
            label: '떨어진 운석',
            hint: '운철과 구리질 원석',
            x: 59.2,
            y: 57.7,
            mobile: { x: 64.4, y: 52.4 },
            labelPosition: 'above',
            to: { scene: 'meteor', shot: 'wide' },
          },
        ],
      },
    ],
    next: { label: '현관에서 시작', to: { scene: 'home', shot: 'entry' } },
  },
  {
    id: 'home',
    name: '집과 현관',
    title: '현관에서 곡괭이를 챙긴다',
    intro:
      '작은 나무집에서 시작합니다. 현관문을 열면 첫 운석의 접근 알림을 받습니다.',
    parent: arrival,
    feature: featureHref('home'),
    shots: [
      {
        id: 'entry',
        name: '집의 현관',
        photo: m.entry,
        note: '현관 수납장 옆에 곡괭이 한 자루가 놓여 있습니다.',
        targets: [
          {
            id: 'find-pickaxe',
            label: '현관 살펴보기',
            hint: '수납장 옆 곡괭이',
            x: 42,
            y: 63,
            mobile: { x: 49, y: 63 },
            to: { scene: 'home', shot: 'pickaxe' },
          },
        ],
      },
      {
        id: 'pickaxe',
        name: '곡괭이',
        photo: m.pickaxe,
        note: '곡괭이를 바라보고 E를 눌러 집어 듭니다.',
      },
      {
        id: 'outside',
        name: '집 앞 풀밭',
        photo: m.walking,
        note: '어깨 너머 시점으로 집과 운석 사이를 걸어갑니다.',
      },
    ],
    next: { label: '떨어진 운석', to: { scene: 'meteor', shot: 'wide' } },
  },
  {
    id: 'meteor',
    name: '운석과 채굴',
    title: '한 운석에서 두 재료를 캔다',
    intro:
      '운석 표면에 튀어나온 운철과 옆면에 드러난 구리질 광맥을 골라 캡니다.',
    parent: { scene: 'home', shot: 'outside' },
    feature: featureHref('meteors'),
    shots: [
      {
        id: 'wide',
        name: '착지한 운석',
        photo: m.meteor,
        note: '착지 알림을 보고 운석까지 찾아갑니다.',
      },
      {
        id: 'mining',
        name: '곡괭이질',
        photo: m.mining,
        note: '원하는 부위를 조준해 곡괭이로 칩니다.',
      },
      {
        id: 'iron',
        name: '운철',
        photo: m.iron,
        note: '돌출된 금속 덩어리를 캐서 골조에 쓸 운철을 모읍니다.',
      },
      {
        id: 'copper',
        name: '구리질 원석',
        photo: m.copper,
        note: '가느다란 광맥에서 착륙선 부품에 쓸 재료를 얻습니다.',
      },
    ],
    next: { label: '차고 작업대로', to: { scene: 'bench', shot: 'built' } },
  },
  {
    id: 'bench',
    name: '차고와 골조',
    title: '차고에서 첫 골조를 만든다',
    intro: '운철 네 개로 골조를 만들고 집 옆 자갈 조립면에 직접 내려놓습니다.',
    parent: { scene: 'meteor', shot: 'copper' },
    feature: featureHref('factory'),
    shots: [
      {
        id: 'built',
        name: '집 옆 차고',
        photo: m.garage,
        note: '지붕 아래에 작업대가 있고, 바로 옆에는 착륙선을 조립할 자갈밭이 있습니다.',
      },
      {
        id: 'workbench',
        name: '도면과 견본',
        photo: m.workbench,
        note: '작업대의 도면과 운철 견본을 보고 필요한 재료를 확인합니다.',
      },
      {
        id: 'frame',
        name: '자갈밭에 둔 골조',
        photo: m.frame,
        note: '골조를 직접 들어 옮기고, 앞쪽 방향을 정해 내려놓습니다.',
      },
    ],
    next: { label: '착륙선 조립', to: { scene: 'lander', shot: 'exterior' } },
  },
  {
    id: 'lander',
    name: '첫 착륙선',
    title: '부품을 달고 사다리를 오른다',
    intro:
      '착륙다리, 엔진·연료계, 압력선체를 골조에 달면 1인승 착륙선이 완성됩니다.',
    parent: { scene: 'bench', shot: 'frame' },
    feature: featureHref('spaceship'),
    shots: [
      {
        id: 'exterior',
        name: '1인승 착륙선',
        photo: m.lander,
        note: '완성한 착륙선에는 착륙다리와 측면 해치가 있습니다.',
      },
      {
        id: 'hatch',
        name: '사다리와 해치',
        photo: m.hatch,
        note: '사다리 끝의 발판에 올라 해치를 열고 조종석에 앉습니다.',
      },
    ],
    next: { label: '조종석에 앉기', to: { scene: 'cockpit', shot: 'seat' } },
  },
  {
    id: 'cockpit',
    name: '조종석과 시험 비행',
    title: '직접 만든 착륙선으로 이륙한다',
    intro:
      '조종석에서 시동을 걸고 P01 지표 위를 짧게 비행한 뒤 같은 행성에 착륙합니다.',
    parent: { scene: 'lander', shot: 'hatch' },
    feature: featureHref('spaceship'),
    shots: [
      {
        id: 'seat',
        name: '관측창과 착륙 계기판',
        photo: m.cockpit,
        note: 'P01에서 시동을 걸고 짧게 이착륙합니다. 계기판에서 지면 거리, 속도와 연료를 읽습니다.',
      },
    ],
    next: { label: '행성 전경으로', to: arrival },
  },
];

export function worldScene(id: SceneId) {
  return worldScenes.find((scene) => scene.id === id)!;
}

export function worldShot(value: SceneSelection) {
  const scene = worldScene(value.scene);
  return scene.shots.find((shot) => shot.id === value.shot) ?? scene.shots[0];
}
