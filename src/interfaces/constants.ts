import playerIcon from '@assets/images/game/idleAnim-Sheet.png';
import playerIconWebP from '@assets/images/game/idleAnim-Sheet.webp';
import walkDown from '@assets/images/game/walkDownAnim-Sheet.png';
import walkDownWebP from '@assets/images/game/walkDownAnim-Sheet.webp';
import walkUp from '@assets/images/game/walkUpAnim-Sheet.png';
import walkUpWebP from '@assets/images/game/walkUpAnim-Sheet.webp';
import walkLeft from '@assets/images/game/walkLeftAnim-Sheet.png';
import walkLeftWebP from '@assets/images/game/walkLeftAnim-Sheet.webp';
import walkRight from '@assets/images/game/walkRightAnim-Sheet.png';
import walkRightWebP from '@assets/images/game/walkRightAnim-Sheet.webp';
import videoGameIcon from '@assets/images/game/videoGameGIF.gif';
import carpetIcon from '@assets/images/game/carpet.png';
import carpetIconWebP from '@assets/images/game/carpet.webp';
import computerIcon from '@assets/images/game/computerGIF.gif';
import iconTalk from '@assets/images/game/icon_talk.png';
import iconTalkWebP from '@assets/images/game/icon_talk.webp';
import posterSpace from '@assets/images/game/poster-space.png';
import posterSpaceWebP from '@assets/images/game/poster-space.webp';
import posterDegrees from '@assets/images/game/poster-degrees.png';
import posterDegreesWebP from '@assets/images/game/poster-degrees.webp';
import kbotSheet from '@assets/images/game/kbot-Sheet.png';
import kbotSheetWebP from '@assets/images/game/kbot-Sheet.webp';
import trophySheet from '@assets/images/game/trophy-Sheet.png';
import trophySheetWebP from '@assets/images/game/trophy-Sheet.webp';
import coffeeSheet from '@assets/images/game/coffee-Sheet.png';
import coffeeSheetWebP from '@assets/images/game/coffee-Sheet.webp';
import logbookSheet from '@assets/images/game/logbook-Sheet.png';
import logbookSheetWebP from '@assets/images/game/logbook-Sheet.webp';
import iconLove from '@assets/images/game/icon_love.png';
import iconLoveWebP from '@assets/images/game/icon_love.webp';
import backPackSheet from '@assets/images/game/backPack-Sheet.png';
import backPackSheetWebP from '@assets/images/game/backPack-Sheet.webp';

export interface SpriteAsset {
  png: string;
  webp?: string;
}

export const SPRITES: Record<string, SpriteAsset | string> = {
  player: { png: playerIcon, webp: playerIconWebP },
  walkDown: { png: walkDown, webp: walkDownWebP },
  walkUp: { png: walkUp, webp: walkUpWebP },
  walkLeft: { png: walkLeft, webp: walkLeftWebP },
  walkRight: { png: walkRight, webp: walkRightWebP },
  computer: { png: computerIcon },
  picture: { png: posterSpace, webp: posterSpaceWebP },
  picture2: { png: posterDegrees, webp: posterDegreesWebP },
  videoGame: { png: videoGameIcon },
  carpet: { png: carpetIcon, webp: carpetIconWebP },
  chatIndicator: { png: iconTalk, webp: iconTalkWebP },
  loveIcon: { png: iconLove, webp: iconLoveWebP },
  kbot: { png: kbotSheet, webp: kbotSheetWebP },
  trophy: { png: trophySheet, webp: trophySheetWebP },
  coffee: { png: coffeeSheet, webp: coffeeSheetWebP },
  logbook: { png: logbookSheet, webp: logbookSheetWebP },
  backpack: { png: backPackSheet, webp: backPackSheetWebP },
};

export const preloadPlayerSprites = (): void => {
  const assets = [
    SPRITES.player,
    SPRITES.walkUp,
    SPRITES.walkDown,
    SPRITES.walkLeft,
    SPRITES.walkRight,
  ] as SpriteAsset[];

  assets.forEach((asset) => {
    const img = new Image();
    img.src = asset.png;
    if (asset.webp) {
      const imgWebP = new Image();
      imgWebP.src = asset.webp;
    }
  });
};

preloadPlayerSprites();

import walkFloor1 from '@assets/images/game/walkFloor_1.png';
import walkFloor1WebP from '@assets/images/game/walkFloor_1.webp';
import walkFloor2 from '@assets/images/game/walkFloor_2.png';
import walkFloor2WebP from '@assets/images/game/walkFloor_2.webp';
import walkFloor3 from '@assets/images/game/walkFloor_3.png';
import walkFloor3WebP from '@assets/images/game/walkFloor_3.webp';
import walkFloor4 from '@assets/images/game/walkFloor_4.png';
import walkFloor4WebP from '@assets/images/game/walkFloor_4.webp';

import collideBottomWall0 from '@assets/images/game/collideBottomWall_0.png';
import collideBottomWall0WebP from '@assets/images/game/collideBottomWall_0.webp';
import collideBottomWall1 from '@assets/images/game/collideBottomWall_1.png';
import collideBottomWall1WebP from '@assets/images/game/collideBottomWall_1.webp';
import collideBottomWall2 from '@assets/images/game/collideBottomWall_2.png';
import collideBottomWall2WebP from '@assets/images/game/collideBottomWall_2.webp';

import collideLeftWall0 from '@assets/images/game/collideLeftWall_0.png';
import collideLeftWall0WebP from '@assets/images/game/collideLeftWall_0.webp';
import collideRightWall0 from '@assets/images/game/collideRightWall_0.png';
import collideRightWall0WebP from '@assets/images/game/collideRightWall_0.webp';

import collideTopWall1 from '@assets/images/game/collideTopWall_1.png';
import collideTopWall1WebP from '@assets/images/game/collideTopWall_1.webp';
import collideTopWall2 from '@assets/images/game/collideTopWall_2.png';
import collideTopWall2WebP from '@assets/images/game/collideTopWall_2.webp';
import collideTopWall3 from '@assets/images/game/collideTopWall_3.png';
import collideTopWall3WebP from '@assets/images/game/collideTopWall_3.webp';

import collideTopWallColumnLeft1 from '@assets/images/game/collideTopWallColumnLeft_1.png';
import collideTopWallColumnLeft1WebP from '@assets/images/game/collideTopWallColumnLeft_1.webp';
import collideTopWallColumnLeft2 from '@assets/images/game/collideTopWallColumnLeft_2.png';
import collideTopWallColumnLeft2WebP from '@assets/images/game/collideTopWallColumnLeft_2.webp';
import collideTopWallColumnLeft3 from '@assets/images/game/collideTopWallColumnLeft_3.png';
import collideTopWallColumnLeft3WebP from '@assets/images/game/collideTopWallColumnLeft_3.webp';
import collideTopWallColumnLeft4 from '@assets/images/game/collideTopWallColumnLeft_4.png';
import collideTopWallColumnLeft4WebP from '@assets/images/game/collideTopWallColumnLeft_4.webp';

import collideTopWallColumnRight1 from '@assets/images/game/collideTopWallColumnRight_1.png';
import collideTopWallColumnRight1WebP from '@assets/images/game/collideTopWallColumnRight_1.webp';
import collideTopWallColumnRight2 from '@assets/images/game/collideTopWallColumnRight_2.png';
import collideTopWallColumnRight2WebP from '@assets/images/game/collideTopWallColumnRight_2.webp';
import collideTopWallColumnRight3 from '@assets/images/game/collideTopWallColumnRight_3.png';
import collideTopWallColumnRight3WebP from '@assets/images/game/collideTopWallColumnRight_3.webp';
import collideTopWallColumnRight4 from '@assets/images/game/collideTopWallColumnRight_4.png';
import collideTopWallColumnRight4WebP from '@assets/images/game/collideTopWallColumnRight_4.webp';

import collideTopWallColumnBorderLeft1 from '@assets/images/game/collideTopWallColumnBorderLeft_1.png';
import collideTopWallColumnBorderLeft1WebP from '@assets/images/game/collideTopWallColumnBorderLeft_1.webp';
import collideTopWallColumnBorderRight1 from '@assets/images/game/collideTopWallColumnBorderRight_1.png';
import collideTopWallColumnBorderRight1WebP from '@assets/images/game/collideTopWallColumnBorderRight_1.webp';

export const FLOOR_SPRITES: SpriteAsset[] = [
  { png: walkFloor1, webp: walkFloor1WebP },
  { png: walkFloor2, webp: walkFloor2WebP },
  { png: walkFloor3, webp: walkFloor3WebP },
  { png: walkFloor4, webp: walkFloor4WebP },
];

export const BOTTOM_ROW_SPRITES: Record<string, SpriteAsset> = {
  leftCorner: { png: collideBottomWall0, webp: collideBottomWall0WebP },
  middle: { png: collideBottomWall1, webp: collideBottomWall1WebP },
  rightCorner: { png: collideBottomWall2, webp: collideBottomWall2WebP },
};

export const SIDE_WALL_SPRITES: Record<string, SpriteAsset> = {
  left: { png: collideLeftWall0, webp: collideLeftWall0WebP },
  right: { png: collideRightWall0, webp: collideRightWall0WebP },
};

export const TOP_WALL_SPRITES: SpriteAsset[] = [
  { png: collideTopWall1, webp: collideTopWall1WebP },
  { png: collideTopWall2, webp: collideTopWall2WebP },
  { png: collideTopWall3, webp: collideTopWall3WebP },
];

export const TOP_WALL_ROWS = 3;

export const TOP_WALL_COLUMN_LEFT_SPRITES: SpriteAsset[] = [
  { png: collideTopWallColumnLeft1, webp: collideTopWallColumnLeft1WebP },
  { png: collideTopWallColumnLeft2, webp: collideTopWallColumnLeft2WebP },
  { png: collideTopWallColumnLeft3, webp: collideTopWallColumnLeft3WebP },
  { png: collideTopWallColumnLeft4, webp: collideTopWallColumnLeft4WebP },
];

export const TOP_WALL_COLUMN_RIGHT_SPRITES: SpriteAsset[] = [
  { png: collideTopWallColumnRight1, webp: collideTopWallColumnRight1WebP },
  { png: collideTopWallColumnRight2, webp: collideTopWallColumnRight2WebP },
  { png: collideTopWallColumnRight3, webp: collideTopWallColumnRight3WebP },
  { png: collideTopWallColumnRight4, webp: collideTopWallColumnRight4WebP },
];

export const getFloorSprite = (row: number, col: number): SpriteAsset => {
  const index = (row % 2) * 2 + (col % 2);
  return FLOOR_SPRITES[index];
};

export const getBottomRowSprite = (col: number, gridCols: number): SpriteAsset => {
  if (col === 0) return BOTTOM_ROW_SPRITES.leftCorner;
  if (col === gridCols - 1) return BOTTOM_ROW_SPRITES.rightCorner;
  return BOTTOM_ROW_SPRITES.middle;
};

export const getSideWallSprite = (col: number, gridCols: number): SpriteAsset | null => {
  if (col === 0) return SIDE_WALL_SPRITES.left;
  if (col === gridCols - 1) return SIDE_WALL_SPRITES.right;
  return null;
};

export const getTopWallSprite = (row: number, col: number, gridCols: number): SpriteAsset | null => {
  if (row < 0 || row >= TOP_WALL_ROWS) return null;
  if (col === 0 || col === gridCols - 1) return null;
  const index = (TOP_WALL_ROWS - 1) - row;
  return TOP_WALL_SPRITES[index];
};

export const getTopWallColumnSprite = (row: number, col: number, collisionMap: number[][]): SpriteAsset | null => {
  const gridRows = collisionMap.length;
  const gridCols = collisionMap[0].length;
  const leftCol = 1;
  const rightCol = gridCols - 2;
  if (col !== leftCol && col !== rightCol) return null;
  if (collisionMap[row][col] !== 1) return null;
  if (row === gridRows - 1) return null;
  let r = row;
  while (r < gridRows - 2 && collisionMap[r + 1][col] === 1) {
    r++;
  }
  const baseRow = r;
  const distFromBase = baseRow - row;
  const targetIndex = 3 - distFromBase;
  const spriteIndex = Math.max(0, targetIndex);
  const sprites = col === leftCol ? TOP_WALL_COLUMN_LEFT_SPRITES : TOP_WALL_COLUMN_RIGHT_SPRITES;
  return sprites[spriteIndex];
};

export const getTopWallColumnBorderSprite = (row: number, col: number, gridCols: number): SpriteAsset | null => {
  if (row !== 0) return null;
  if (col === 0) return { png: collideTopWallColumnBorderLeft1, webp: collideTopWallColumnBorderLeft1WebP };
  if (col === gridCols - 1) return { png: collideTopWallColumnBorderRight1, webp: collideTopWallColumnBorderRight1WebP };
  return null;
};

export const TILE_WIDTH = 16;
export const TILE_HEIGHT = 16;
export const GRID_COLS = 9;
export const GRID_ROWS = 10;
export const CANVAS_WIDTH = GRID_COLS * TILE_WIDTH;
export const CANVAS_HEIGHT = GRID_ROWS * TILE_HEIGHT;

export const COLLISION_MAP: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 0, 2, 2, 2, 0, 1, 1],
  [1, 2, 0, 0, 0, 0, 0, 2, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
];

export const isTileWalkable = (col: number, row: number): boolean => {
  if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return false;
  return COLLISION_MAP[row][col] === 0;
};

export const pixelToGrid = (x: number, y: number): { col: number; row: number } => ({
  col: Math.floor(x / TILE_WIDTH),
  row: Math.floor(y / TILE_HEIGHT),
});

export const gridToPixel = (col: number, row: number): { x: number; y: number } => ({
  x: col * TILE_WIDTH,
  y: row * TILE_HEIGHT,
});

export const INITIAL_PLAYER_POS = { x: 4 * TILE_WIDTH, y: 5 * TILE_HEIGHT };
export const PLAYER_SIZE = { x: TILE_WIDTH, y: TILE_HEIGHT };

export interface WorldEntityConfig {
  id: string;
  label?: string;
  gridPos: { col: number; row: number };
  position: { x: number; y: number };
  size: { x: number; y: number };
  type: string;
  zIndex?: number;
  isInteractive?: boolean;
}

export const WORLD_ENTITIES: WorldEntityConfig[] = [
  {
    id: 'computer',
    label: 'NARAIN.OS',
    gridPos: { col: 4, row: 3 },
    position: { x: 3.2 * TILE_WIDTH, y: 1.45 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 2.6, y: TILE_HEIGHT * 2.55 },
    type: 'computer',
    zIndex: 4,
  },
  {
    id: 'picture2',
    label: 'IITM × NIAT',
    gridPos: { col: 2, row: 1 },
    position: { x: 2.0 * TILE_WIDTH, y: 0.4 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.15, y: TILE_HEIGHT * 1.45 },
    type: 'picture2',
    zIndex: 3,
  },
  {
    id: 'picture',
    label: 'NASA Habitat',
    gridPos: { col: 6, row: 1 },
    position: { x: 5.95 * TILE_WIDTH, y: 0.4 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.15, y: TILE_HEIGHT * 1.45 },
    type: 'picture',
    zIndex: 3,
  },
  {
    id: 'videoGame',
    label: 'N-Station 2',
    gridPos: { col: 1, row: 4 },
    position: { x: 1.0 * TILE_WIDTH, y: 3.25 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.75, y: TILE_HEIGHT * 2.35 },
    type: 'videoGame',
    zIndex: 6,
  },
  {
    id: 'trophy',
    label: 'Hall of Fame',
    gridPos: { col: 7, row: 4 },
    position: { x: 6.45 * TILE_WIDTH, y: 3.4 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.45, y: TILE_HEIGHT * 1.75 },
    type: 'trophy',
    zIndex: 8,
  },
  {
    id: 'carpet',
    gridPos: { col: 3, row: 5 },
    position: { x: 2.8 * TILE_WIDTH, y: 4.55 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 3.5, y: TILE_HEIGHT * 3.3 },
    type: 'carpet',
    zIndex: 1,
    isInteractive: false,
  },
  {
    id: 'logbook',
    label: 'Dev Logs',
    gridPos: { col: 1, row: 7 },
    position: { x: 1.1 * TILE_WIDTH, y: 6.6 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.35, y: TILE_HEIGHT * 1.35 },
    type: 'logbook',
    zIndex: 15,
  },
  {
    id: 'backpack',
    label: 'Resume / CV',
    gridPos: { col: 6, row: 6 },
    position: { x: 6.55 * TILE_WIDTH, y: 6.25 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.3, y: TILE_HEIGHT * 1.3 },
    type: 'backpack',
    zIndex: 15,
  },
  {
    id: 'kbot',
    label: 'K-Bot Rover',
    gridPos: { col: 3, row: 7 },
    position: { x: 2.8 * TILE_WIDTH, y: 7.25 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.05, y: TILE_HEIGHT * 1.05 },
    type: 'kbot',
    zIndex: 24,
  },
  {
    id: 'coffee',
    label: 'Filter Coffee',
    gridPos: { col: 5, row: 7 },
    position: { x: 5.0 * TILE_WIDTH, y: 7.15 * TILE_HEIGHT },
    size: { x: TILE_WIDTH * 1.0, y: TILE_HEIGHT * 1.15 },
    type: 'coffee',
    zIndex: 24,
  },
];

export const OS_CONFIG = {
  MAX_WINDOWS: 8,
  MIN_WINDOW_WIDTH: 300,
  MIN_WINDOW_HEIGHT: 260,
  ASSISTANT_ID: 'assistant',
};

export const VIDEOGAME_CONFIG = {
  BOX_COUNT: 112,
  HIDDEN_INDICES: [39, 40, 45, 46, 47, 93, 94, 100, 101],
};
