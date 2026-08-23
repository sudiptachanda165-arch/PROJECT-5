export type AngleMode = 'DEG' | 'RAD';

export type ThemeMode = 'light' | 'dark';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  angleMode: AngleMode;
}

export type ButtonCategory = 'number' | 'operator' | 'action' | 'scientific' | 'equals' | 'constant';

export interface CalculatorButtonDef {
  id: string;
  label: string;
  display?: string;
  insertText?: string;
  category: ButtonCategory;
  ariaLabel: string;
  shortcut?: string[];
  secondary?: boolean;
  tooltip?: string;
}
