'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { GA4_ID, GTM_ID, MARKETING, trackContactClick, trackEvent } from '@/lib/analytics';
import { captureAttribution, carryPartnerCode } from '@/lib/attribution';

/**
 * Regions where analytics/ad storage starts as "denied" under Google Consent Mode v2 (GDPR/UK GDPR/FADP).
 * UAE and the rest of the world default to granted, as UAE PDPL permits; a CMP added through GTM can
 * update consent with gtag('consent','update',…).
 */
const CONSENT_DENIED_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

/**
 * Production marketing stack:
 * - Google Consent Mode v2 defaults, then GTM + GA4 (non-blocking `afterInteractive`).
 * - Optional Google Ads, Meta Pixel, TikTok, LinkedIn Insight, Snapchat, Microsoft UET and Clarity,
 *   each loaded only when its NEXT_PUBLIC_* ID is set.
 * - Route-change page views, first/last-touch attribution capture, and click tracking for
 *   tel:, WhatsApp and mailto: links site-wide.
 */
export default function Analytics() {
  const pathname = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    if (!pathname) return;
    captureAttribution();
    trackEvent('page_view', {
      page_path: pathname,
      page_location: typeof window !== 'undefined' ? window.location.href : pathname,
      page_title: typeof document !== 'undefined' ? document.title : 'Betterway Mortgages',
    });
    // Pixels record the initial PageView themselves on load; only client-side navigations are sent here.
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    try {
      window.fbq?.('track', 'PageView');
      window.ttq?.page();
      window.snaptr?.('track', 'PAGE_VIEW');
    } catch {}
  }, [pathname]);

  // One delegated listener covers every phone, WhatsApp and e-mail link on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      carryPartnerCode(e);
      const a = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) trackContactClick('click_to_call', href);
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackContactClick('whatsapp_click', href);
      else if (href.startsWith('mailto:')) trackContactClick('email_click', href);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    let savedTitle = document.title;
    const onVisibility = () => {
      if (document.hidden) {
        savedTitle = document.title;
        if (!savedTitle.includes('Compare 24 UAE Banks')) {
          document.title = 'Compare 24 UAE Banks · Betterway Mortgages';
        }
      } else if (savedTitle) {
        document.title = savedTitle;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [pathname]);

  const m = MARKETING;

  return (
    <>
      {/* Google Consent Mode v2 defaults: must run before GTM / gtag load. */}
      <Script id="bw-consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500,region:${JSON.stringify(CONSENT_DENIED_REGIONS)}});
gtag('consent','default',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`}
      </Script>
      {/* Google Tag Manager (GTM) */}
      <Script id="bw-gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      {/* Google Analytics 4 (GA4) + optional Google Ads tag on the same gtag.js */}
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="bw-ga4-init" strategy="afterInteractive">
        {`gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false,anonymize_ip:true});${
          m.googleAdsId ? `gtag('config','${m.googleAdsId}',{allow_enhanced_conversions:true});` : ''
        }`}
      </Script>

      {m.metaPixelId && (
        <Script id="bw-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${m.metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
      {m.tiktokPixelId && (
        <Script id="bw-tiktok-pixel" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${m.tiktokPixelId}');ttq.page();}(window,document,'ttq');`}
        </Script>
      )}
      {m.linkedinPartnerId && (
        <Script id="bw-linkedin-insight" strategy="afterInteractive">
          {`window._linkedin_partner_id="${m.linkedinPartnerId}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s);})(window.lintrk);`}
        </Script>
      )}
      {m.snapPixelId && (
        <Script id="bw-snap-pixel" strategy="afterInteractive">
          {`(function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s='script';var r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode.insertBefore(r,u);})(window,document,'https://sc-static.net/scevent.min.js');snaptr('init','${m.snapPixelId}',{});snaptr('track','PAGE_VIEW');`}
        </Script>
      )}
      {m.bingUetId && (
        <Script id="bw-bing-uet" strategy="afterInteractive">
          {`(function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"${m.bingUetId}",enableAutoSpaTracking:true};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","https://bat.bing.com/bat.js","uetq");`}
        </Script>
      )}
      {m.clarityId && (
        <Script id="bw-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${m.clarityId}");`}
        </Script>
      )}
    </>
  );
}
