/**
 * Real, recent approvals shown in the home hero ("Recently approved · FAB · Dubai Hills · 9 days").
 * Add only cases we can back up in writing: bank key from src/data/banks.ts, community, working days
 * from a complete file to pre-approval, and the month. No client names. While the list is empty the
 * hero shows the landmark caption instead.
 */
export type RecentApproval = { bank: string; area: string; areaAr?: string; days: number; month: string };

export const RECENT_APPROVALS: RecentApproval[] = [];
