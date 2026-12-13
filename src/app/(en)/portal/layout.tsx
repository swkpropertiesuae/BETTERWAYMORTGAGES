import type { Metadata } from 'next';
import { fitDescription } from '@/lib/seo-meta';
export const metadata: Metadata = { robots:{index:false,follow:false},description:fitDescription('Betterway client portal: sign in to follow your mortgage case, upload documents and message your advisor.') };
export default function PortalPreviewLayout({children}:{children:React.ReactNode}){return children;}
