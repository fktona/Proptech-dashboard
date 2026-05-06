
import type { ReactNode } from 'react';

export interface BarGroup {
  label: string;
  values: [number, number, number];
}

export interface BarChartProps {
  data?: BarGroup[];
  threshold?: number;
  yMax?: number;
  colors?: [string, string, string];
  visibleCount?: number;
}

export interface SubNavItem {
  icon: ReactNode;
  label: string;
}

export interface AmountCardProps {
  amount: number;
  amountColor: string;
  subtext: string;
  gain: boolean;
  percentChange: number;
}