


import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import ScrollUpButton from './components/scroll-up-button/ScrollUpButton';
import { SearchProvider } from './components/site-search/SearchProvider';
import SearchPalette from './components/site-search/SearchPalette';
import { AssistantProvider } from './components/site-search/AssistantProvider';
import { LearningPathProvider } from './components/learning-paths/LearningPathProvider';
import PathGuide from './components/learning-paths/PathGuide';
import PathSectionMarkers from './components/learning-paths/PathSectionMarkers';
import FloatingLauncher from './components/learning-paths/FloatingLauncher';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Website for People Who Are Learning Mathematics',
  description:
    'Online Resource for Math Knowledge and Information Concerning Different Branches of Mathematics',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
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

        {/* Meta tags */}
        {/* <meta name="robots" content="noindex,follow" /> */}
      </head>
      <body suppressHydrationWarning={true} className={inter.className}>
        {/* Optional navbars */}
        {/* <GenericNavbar /> */}
        {/* <MyNavbar /> */}
        {/* <nav className='nav-bar'>
          <GoHomeButton className='fixed-button' />
          <GoBackButton className='fixed-button' />
        </nav> */}

        <SearchProvider>
          <AssistantProvider>
            <LearningPathProvider fullPageNavigation>
            <div className="lmc-path-page" style={{ paddingRight: 'var(--lmc-path-dock, 0px)', paddingBottom: 'var(--lmc-path-bottom, 0px)' }}>{children}</div>
            <ScrollUpButton />
            <SearchPalette fullPageNavigation />
            {/* FloatingLauncher (Search · Ask AI · Learning path) replaced FloatingAskButton */}
            <FloatingLauncher />
            <PathGuide />
            <PathSectionMarkers />
            </LearningPathProvider>
          </AssistantProvider>
        </SearchProvider>
      </body>
    </html>
  );
}
