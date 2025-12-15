
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


export enum GameStatus {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  SHOP = 'SHOP',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export enum ObjectType {
  OBSTACLE = 'OBSTACLE',
  BARRIER = 'BARRIER', // New "Line" to jump over
  GEM = 'GEM',
  LETTER = 'LETTER',
  SHOP_PORTAL = 'SHOP_PORTAL',
  ALIEN = 'ALIEN',
  MISSILE = 'MISSILE'
}

export interface GameObject {
  id: string;
  type: ObjectType;
  position: [number, number, number]; // x, y, z
  active: boolean;
  value?: string; // For letters
  color?: string;
  targetIndex?: number; // Index in the BKASH target word
  points?: number; // Score value for gems
  hasFired?: boolean; // For Aliens
  label?: string; // For Obstacle Text (e.g. "NO CHANGE")
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: any;
  oneTime?: boolean;
}

export const LANE_WIDTH = 2.2;
export const JUMP_HEIGHT = 2.5;
export const JUMP_DURATION = 0.6; // seconds
export const RUN_SPEED_BASE = 22.5;
export const SPAWN_DISTANCE = 120;
export const REMOVE_DISTANCE = 20; // Behind player

// bKash Brand Colors
export const BKASH_PINK = '#E2136E';
export const BKASH_DARK = '#9d0d4d';

// Letters for b-K-a-s-h (Brand Casing)
export const TARGET_WORD = ['b', 'K', 'a', 's', 'h'];

// Consistent Brand Colors for letters
export const BRAND_COLORS = [
    '#E2136E', // b - Pink
    '#FFFFFF', // K - White
    '#E2136E', // a - Pink
    '#FFFFFF', // s - White
    '#E2136E', // h - Pink
];

// Obstacle Labels representing Cash problems
export const CASH_OBSTACLES = [
    'NO CHANGE',
    'THEFT RISK',
    'LONG QUEUE',
    'ATM CLOSED',
    'BAD WEATHER'
];
