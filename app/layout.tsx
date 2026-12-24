import Script from "next/script";
import type {Metadata} from 'next';
import {Inter,Playfair_Display} from 'next/font/google';
import './globals.css';
const inter=Inter({subsets:['latin'],variable:'--font-inter'});
const playfair=Playfair_Display({subsets:['latin'],variable:'--font-playfair'});
export const metadata:Metadata={title:'The Maternity Method | Maternity Made Clear',description:'Beautifully focused maternity nursing and NCLEX preparation.'};

const measurementId = 'G-T4LJK428NN';

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
        {process.env.NODE_ENV === 'production' && (
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              (function () {
                // Authentication links can contain one-time credentials.
                if (['login', 'reset-password', 'auth'].includes(location.pathname.split('/')[1])) return;
                window.dataLayer = window.dataLayer || [];
                function gtag() { window.dataLayer.push(arguments); }
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${measurementId}', {
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
                });
                var script = document.createElement('script');
                script.async = true;
                script.src = 'https://www.googletagmanager.com/gtag/js?id=${measurementId}';
                document.head.appendChild(script);
              })();
            `}
          </Script>
        )}
      </body>
    </html>
  );
}
