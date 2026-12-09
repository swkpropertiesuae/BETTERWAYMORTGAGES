import type { Metadata } from 'next';
import { fitDescription } from '@/lib/seo-meta';
export const metadata: Metadata = { robots:{index:false,follow:false},description:fitDescription('Illustrative Betterway client workspace preview. No live identity, document storage or application processing.') };
export default function PortalPreviewLayout({children}:{children:React.ReactNode}){return children;}
