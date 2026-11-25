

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