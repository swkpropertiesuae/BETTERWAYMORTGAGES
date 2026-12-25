// IndexNow reads this file to check that a notice about our pages came from us. See scripts/indexnow-submit.mjs.
import { INDEXNOW_KEY } from '@/data/site';
import { text } from '@/lib/feeds';

export const dynamic = 'force-static';
export const GET = () => text(INDEXNOW_KEY);
