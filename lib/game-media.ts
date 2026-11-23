export type FeatureMedia = {
  src: string;
  thumbnail: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

function photo(
  path: string,
  width: number,
  height: number,
  text: string,
  hasThumbnail = true,
): FeatureMedia {
  return {
    src: `/media/${path}.webp`,
    thumbnail: `/media/${path}${hasThumbnail ? '-thumb' : ''}.webp`,
    width,
    height,
    alt: text,
    caption: text,
  };
}

export const gameMedia = {
  planet: {
    ...photo(
      'world/clearing',
      1920,
      1082,
      '숲과 집, 운석이 있는 작은 행성 P01',
      false,
    ),
    portrait: '/media/world/clearing-portrait.webp',
  },
  entry: photo(
    'world/entry',
    1920,
    1082,
    '나무 바닥과 수납장이 있는 집 현관',
    false,
  ),
  pickaxe: photo(
    'journal/pickaxe',
    1280,
    722,
    '현관 수납장 옆에 기대어 있는 곡괭이',
  ),
  walking: photo(
    'play/walking',
    732,
    412,
    '곡괭이를 들고 집과 운석 사이를 걷는 탐사자',
  ),
  running: photo('play/running', 732, 412, '집 앞 계단을 지나 뛰어가는 탐사자'),
  meteor: photo(
    'play/meteor',
    732,
    412,
    '집 앞에 떨어진 운석과 휴대폰의 착지 알림',
  ),
  mining: photo('play/mining', 732, 412, '곡괭이로 운석을 캐는 탐사자'),
  iron: photo('play/iron', 1280, 722, '운석 표면에 돌출된 운철 덩어리'),
  copper: photo('play/copper', 1280, 722, '운석 옆면의 가느다란 구리질 광맥'),
  garage: photo('play/garage', 1584, 962, '집 옆 차고와 빈 자갈 조립면'),
  workbench: photo(
    'play/workbench',
    1280,
    722,
    '도면과 운철 견본이 놓인 차고 작업대',
  ),
  frame: photo(
    'play/frame',
    1280,
    722,
    '마당의 자갈 조립면에 내려놓은 착륙선 골조',
  ),
  lander: photo(
    'play/lander',
    1280,
    762,
    '차고 옆을 지키는 1인승 착륙선과 탑승 사다리',
  ),
  hatch: photo('play/hatch', 1280, 762, '사다리 끝의 발판과 열린 착륙선 해치'),
  cockpit: photo(
    'play/cockpit',
    1280,
    722,
    '착륙선의 관측창과 지면 거리, 속도, 연료를 보여 주는 계기판',
  ),
  research: photo(
    'story/research-current',
    1600,
    902,
    '집 컴퓨터에서 보는 채굴 드론 연구 화면',
  ),
  drone: photo(
    'story/drone-current-inventory',
    1600,
    902,
    '인벤토리에 들어온 채굴 드론',
  ),
  map: photo('features/interfaces-01', 1280, 720, '태양계 지도에 표시된 행성'),
};
