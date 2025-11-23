export enum View {
  HOME = 'HOME',
  MODULE_CAMERA = 'MODULE_CAMERA',
  MODULE_GAME = 'MODULE_GAME',
  MODULE_QUIZ = 'MODULE_QUIZ',
  MODULE_BREATHING = 'MODULE_BREATHING',
  TEACHER_PANEL = 'TEACHER_PANEL',
}

export interface Question {
  id: number;
  text: string;
  options: { text: string; score: number }[];
}

export interface GameItem {
  id: number;
  x: number;
  y: number;
  type: 'good' | 'bad';
  emoji: string;
}

export enum GameState {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
}