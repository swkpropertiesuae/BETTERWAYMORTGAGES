// Keeps the panel beside a calculator page's heading and the calculator below it on the same numbers.
export const CALC_VALUES = 'bw:calc-values';
export const CALC_SET = 'bw:calc-set';
export type CalcValues = { slug: string; values: Record<string, number> };
export type CalcSet = { slug: string; k: string; value: number };
