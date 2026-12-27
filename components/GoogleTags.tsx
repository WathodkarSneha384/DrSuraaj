/**
 * ⚠️  DO NOT REMOVE OR REPLACE THIS FILE — Google Analytics + Google Ads tracking.
 *
 * Loads, on every page:
 *   - Google Analytics 4  (Measurement ID G-8TP7BRBYV5, stream 9787006356)
 *   - Google Tag Manager  (container GTM-NM5GR84D, used for Google Ads conversions)
 *
 * Without this, Analytics shows no visitors and Google Ads shows "no conversions"
 * (this happened once already when the code was replaced). The click events
 * sent by components/Analytics.tsx (click_call, click_whatsapp, click_directions,
 * booking_form_submit) also depend on window.gtag defined here.
 *
 * scripts/check-tags.mjs runs on every build and STOPS the deploy if these
 * IDs or the Tag Manager start code are missing. To change an ID, change it
 * here AND in scripts/check-tags.mjs.
 */
export const GA_MEASUREMENT_ID = "G-8TP7BRBYV5";
export const GTM_CONTAINER_ID = "GTM-NM5GR84D";

const inline = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`;

/** Put inside <head> in app/layout.tsx. */
export function GoogleTagsHead() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
      <script id="google-tags" dangerouslySetInnerHTML={{ __html: inline }} />
    </>
  );
}

/** Put first inside <body> in app/layout.tsx (Tag Manager fallback when JavaScript is off). */
export function GoogleTagsNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
