

// import Script from "next/script";

// import ScrollUpButton from "@/app/components/scroll-up-button/ScrollUpButton";
// import ScrollToBottom from "@/app/components/scroll-up-button/ScrollToBottom";
// import Footer from "@/app/components/page-components/footer/Footer";
// import MyNavbar3 from "@/app/components/nav-bar3/MyNavbar3";

// export default function App({ Component, pageProps }) {
//   return (
//     <>
//       {/* Google Analytics 4 */}
//       <Script
//         src="https://www.googletagmanager.com/gtag/js?id=G-WGZ7YFQGM6"
//         strategy="afterInteractive"
//       />
//       <Script id="ga4" strategy="afterInteractive">
//         {`
//           window.dataLayer = window.dataLayer || [];
//           function gtag(){dataLayer.push(arguments);}
//           gtag('js', new Date());
//           gtag('config', 'G-WGZ7YFQGM6');
//         `}
//       </Script>

//       {/* Navigation */}
//       <MyNavbar3 themeName="dark"/>
//       {/* <MyNavbar3 themeName="dark" /> */}
//         {/* <ScrollToTop right='60px' /> */}
//   <ScrollToBottom center={true}
//   bottom={null}/>

//       {/* Your actual page */}
//       <Component {...pageProps} />

//       <ScrollUpButton/>
//       <Footer/>
//     </>
//   );
// }


import Script from "next/script";
import Router from "next/router";

import ScrollUpButton from "@/app/components/scroll-up-button/ScrollUpButton";
import ScrollToBottom from "@/app/components/scroll-up-button/ScrollToBottom";
import Footer from "@/app/components/page-components/footer/Footer";
import MyNavbar3 from "@/app/components/nav-bar3/MyNavbar3";
import RouteSync from "../app/components/dev/RouteSync";
import { SearchProvider } from "@/app/components/site-search/SearchProvider";
import SearchPalette from "@/app/components/site-search/SearchPalette";
import { AssistantProvider } from "@/app/components/site-search/AssistantProvider";
import { LearningPathProvider } from "@/app/components/learning-paths/LearningPathProvider";
import PathGuide from "@/app/components/learning-paths/PathGuide";
import PathSectionMarkers from "@/app/components/learning-paths/PathSectionMarkers";
import PathUpNextCard from "@/app/components/learning-paths/PathUpNextCard";
import FloatingLauncher from "@/app/components/learning-paths/FloatingLauncher";

// Link prefetch: next/link downloads the code and data of every linked page as soon
// as the link is visible. On a lesson page that is about 90 extra requests the
// visitor never asked for, which is heavy on a phone. This keeps only the prefetch
// that fires when a link is touched or hovered (Next marks it `priority`), so the
// next page still starts loading just before the click. Delete this block to get
// the default behaviour back.
if (typeof window !== "undefined") {
  Router.ready(() => {
    const router = Router.router;
    if (!router || router.__viewportPrefetchOff) return;
    const original = router.prefetch.bind(router);
    router.prefetch = (url, as, options) =>
      options && options.priority ? original(url, as, options) : Promise.resolve();
    router.__viewportPrefetchOff = true;
  });
}

export default function App({ Component, pageProps }) {
  return (
    <SearchProvider>
    <AssistantProvider>
    <LearningPathProvider>
      <RouteSync />

      {/* Google Analytics 4 */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-WGZ7YFQGM6"
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-WGZ7YFQGM6');
        `}
      </Script>

      {/* Slow-tap report (INP). Sends a GA4 event `slow_tap` for a tap, click or key
          press that takes 200 ms or more to show its result: at most 3 per page load.
          It records how long it took, what was tapped and how long after page load,
          so the cause of a poor mobile INP can be found. Measures only; changes nothing
          on the page. Remove this block once the cause is fixed. */}
      <Script id="inp-report" strategy="afterInteractive">
        {`
          (function () {
            try {
              var types = window.PerformanceObserver && PerformanceObserver.supportedEntryTypes;
              if (!types || types.indexOf('event') === -1) return;
              var sent = 0, seen = {};
              function describe(el) {
                if (!el || !el.tagName) return '(gone)';
                var out = el.tagName.toLowerCase();
                if (el.id) out += '#' + el.id;
                var cls = typeof el.className === 'string' ? el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '';
                if (cls) out += '.' + cls;
                var box = el.closest ? el.closest('[id]') : null;
                if (box && box !== el) out = '#' + box.id + ' ' + out;
                return out.slice(0, 100);
              }
              new PerformanceObserver(function (list) {
                list.getEntries().forEach(function (e) {
                  if (!e.interactionId || e.duration < 200 || seen[e.interactionId] || sent >= 3) return;
                  seen[e.interactionId] = 1;
                  sent += 1;
                  if (typeof gtag !== 'function') return;
                  gtag('event', 'slow_tap', {
                    inp_ms: Math.round(e.duration),
                    inp_event: e.name,
                    inp_target: describe(e.target),
                    inp_since_load_s: Math.round(e.startTime / 1000),
                    inp_input_delay_ms: Math.round(e.processingStart - e.startTime),
                    inp_processing_ms: Math.round(e.processingEnd - e.processingStart),
                    inp_presentation_ms: Math.round(e.startTime + e.duration - e.processingEnd)
                  });
                });
              }).observe({ type: 'event', buffered: true, durationThreshold: 200 });
            } catch (err) {}
          })();
        `}
      </Script>

      {/* Navigation */}
      <MyNavbar3 themeName="dark"/>
      {/* <MyNavbar3 themeName="dark" /> */}
        {/* <ScrollToTop right='60px' /> */}
  <ScrollToBottom center={true}
  bottom={null}/>

      {/* Your actual page */}
      {/* The learning path guide reserves room on the right through --lmc-path-dock (see PathGuide.jsx) */}
      <div className="lmc-path-page" style={{ paddingRight: "var(--lmc-path-dock, 0px)", paddingBottom: "var(--lmc-path-bottom, 0px)", transition: "padding-right 0.22s cubic-bezier(0.2, 0.8, 0.2, 1)" }}>
        <Component {...pageProps} />
        <PathUpNextCard />
        <Footer/>
      </div>

      <ScrollUpButton/>
      <SearchPalette />
      {/* FloatingLauncher (Search · Ask AI · Learning path) replaced FloatingAskButton */}
      <FloatingLauncher />
      <PathGuide />
      <PathSectionMarkers />
    </LearningPathProvider>
    </AssistantProvider>
    </SearchProvider>
  );
}