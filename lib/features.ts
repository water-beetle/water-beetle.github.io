import { gameMedia, type FeatureMedia } from './game-media';
import type { SceneSelection } from './world-navigation.mjs';

export type { FeatureMedia } from './game-media';

export type Feature = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  media: FeatureMedia[];
  scene: SceneSelection;
};

const m = gameMedia;
export const features: Feature[] = [
  {
    slug: 'home',
    title: '작은 행성의 집',
    summary:
      '나무집에서 눈을 뜨고 현관 수납장 옆의 곡괭이를 챙깁니다. 문을 열면 집 앞에 첫 운석이 떨어집니다.',
    points: [
      '현관과 주방을 둘러보고, 수납장에 기대어 있는 곡괭이를 집어 듭니다.',
      '휴대폰에서 운석 알림을 보고, 착지한 운석까지 걸어갑니다.',
      '집 옆 차고의 작업대에서 우주선 도면과 운철 견본을 볼 수 있습니다.',
    ],
    media: [m.entry, m.pickaxe, m.garage],
    scene: { scene: 'home', shot: 'entry' },
  },
  {
    slug: 'movement',
    title: '걷고, 달리고, 손으로 옮기기',
    summary:
      '어깨 너머 시점으로 집과 숲을 돌아다닙니다. 곡괭이로 운석을 캐고, 만든 골조와 부품은 직접 들어 옮깁니다.',
    points: [
      '걸어서 지형을 살피거나 달리고 뛰어넘을 수 있습니다.',
      '손에 든 골조를 돌려서 자갈 조립면에 내려놓습니다.',
      '착륙선의 사다리를 올라 해치를 열면 착석 시점으로 바뀝니다.',
    ],
    media: [m.walking, m.running, m.frame],
    scene: { scene: 'home', shot: 'outside' },
  },
  {
    slug: 'meteors',
    title: '운철과 구리질 원석',
    summary:
      '한 운석에서 두 가지 재료를 캡니다. 돌출된 금속 덩어리에서는 운철을, 가는 광맥에서는 구리질 원석을 얻습니다.',
    points: [
      '곡괭이를 들고 원하는 부위를 조준해 칩니다.',
      '구리질 광맥을 먼저 캐도 운철 덩어리는 그대로 남습니다.',
      '운철은 착륙선 골조에, 구리질 원석은 착륙선의 장착 부품에 씁니다.',
    ],
    media: [m.mining, m.iron, m.copper],
    scene: { scene: 'meteor', shot: 'wide' },
  },
  {
    slug: 'factory',
    title: '차고와 자갈 조립면',
    summary:
      '집 옆 작업대에서 운철 네 개로 골조를 만듭니다. 골조를 옆의 자갈밭에 놓고 부품을 하나씩 달 수 있습니다.',
    points: [
      '차고에 놓인 도면, 골조 모형, 운철 견본을 살펴봅니다.',
      '골조를 들어 위치와 앞쪽 방향을 정해 내려놓습니다.',
      '구리질 원석으로 제작한 착륙다리, 엔진·연료계, 압력선체를 순서대로 장착합니다.',
    ],
    media: [m.garage, m.workbench, m.frame],
    scene: { scene: 'bench', shot: 'built' },
  },
  {
    slug: 'spaceship',
    title: '직접 만든 첫 착륙선',
    summary:
      '1인승 착륙선의 사다리를 올라 조종석에 앉습니다. 시동을 걸고 P01 위를 짧게 비행한 뒤 같은 행성에 착륙할 수 있습니다.',
    points: [
      '착륙선에는 측면 해치, 관측창, 내장 엔진과 착륙다리가 있습니다.',
      '조종석 계기판에서 지면 거리, 수직·수평 속도와 연료를 확인합니다.',
      '착륙한 뒤 조종석의 해치 손잡이를 당겨 발판으로 나오고 사다리로 내려갑니다.',
    ],
    media: [m.lander, m.hatch, m.cockpit],
    scene: { scene: 'lander', shot: 'exterior' },
  },
  {
    slug: 'planets',
    title: '구형 행성의 지표',
    summary:
      '숲을 품은 작은 행성 P01의 곡면을 따라 이동합니다. 지평선 너머에는 다른 천체가 보입니다.',
    points: [
      '숲과 풀밭 사이로 집, 차고, 운석을 찾아갈 수 있습니다.',
      '운석이 떨어진 자리에는 지형이 파인 흔적이 남습니다.',
      '태양계 지도에서 행성의 위치를 살펴볼 수 있습니다.',
    ],
    media: [m.planet, m.walking, m.map],
    scene: { scene: 'clearing', shot: 'arrival' },
  },
  {
    slug: 'interfaces',
    title: '휴대폰과 지도, 인벤토리',
    summary:
      '휴대폰에서 운석 알림을 확인하고, 태양계 지도를 돌려 행성의 위치를 봅니다. 채굴한 재료는 인벤토리에 모입니다.',
    points: [
      'Tab으로 휴대폰을 열고 M으로 태양계 지도를 엽니다.',
      'I로 보유한 도구와 재료를 보고, 하단 슬롯에서 곡괭이를 꺼냅니다.',
      '게임을 저장하고 다시 불러올 수 있습니다.',
    ],
    media: [m.meteor, m.map, m.mining],
    scene: { scene: 'meteor', shot: 'wide' },
  },
  {
    slug: 'research',
    title: '집 컴퓨터의 연구와 채굴 드론',
    summary:
      '집 컴퓨터에서 채굴 드론의 제작법을 연구할 수 있습니다. 간이 제작대에서 기체를 조립해 운석에 설치하면 채굴물을 모을 수 있습니다.',
    points: [
      '집 컴퓨터에서 채굴 드론 제작법을 엽니다.',
      '간이 제작대에서 드론을 조립하고 인벤토리로 가져옵니다.',
      '운석에 설치한 드론이 모은 재료를 회수할 수 있습니다.',
    ],
    media: [m.research, m.drone],
    scene: { scene: 'home', shot: 'entry' },
  },
];

export const featureHref = (slug: string) => `/features/${slug}/`;
