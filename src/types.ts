/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AppScreen {
  ALARM_SETUP = 1,
  ALARM_CHALLENGE = 2,
  HOME = 3,
  OUTFIT_MATCH = 4,
  BREAKFAST_ROULETTE = 5,
  RESULT = 6
}

export type RepeatType = 'WEEKDAYS' | 'DAILY';

export interface AlarmConfig {
  hours: number;
  minutes: number;
  repeat: RepeatType;
  soundEnabled: boolean;
  vibrateEnabled: boolean;
}

export type ClothingStyle = 'SIMPLE' | 'VINTAGE' | 'STREET' | 'SPORTY';

export interface OutfitItem {
  id: string;
  name: string;
  image: string; // fallback stylized representation
  category: 'top' | 'pants' | 'shoes' | 'accessory';
}

export interface ClothingCombo {
  top: OutfitItem;
  pants: OutfitItem;
  shoes: OutfitItem;
  accessory: OutfitItem;
}

export interface BreakfastOption {
  food: string;
  drink: string;
  storeName: string;
  distance: string;
  walkTime: number; // in minutes
  coupon: string;
  isCouponClaimed: boolean;
}

export interface AppState {
  currentScreen: AppScreen;
  alarmConfig: AlarmConfig;
  isAlarmRinging: boolean;
  mathChallenge: {
    num1: number;
    num2: number;
    operator: string;
    answer: string;
    attempts: number;
    isCorrect: boolean;
  };
  selectedStyle: ClothingStyle;
  selectedOutfit: ClothingCombo;
  selectedBreakfast: BreakfastOption | null;
  morningProgress: {
    alarmCompleted: boolean;
    outfitCompleted: boolean;
    breakfastCompleted: boolean;
  };
}
