import React from 'react'
import Script from 'next/script'

import { Geist, Geist_Mono, Black_Han_Sans } from 'next/font/google'
import '@workspace/ui/globals.css'
import { Providers } from '@/components/providers'
import { RouteHeader } from '@/components/route-header'

const fontSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const blackHanSans = Black_Han_Sans({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-blackHanSans',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className="dark">
      <body
        className={`${fontSans.variable} ${fontMono.variable} ${blackHanSans.variable} bg-background text-foreground flex min-h-screen flex-col font-sans antialiased`}
      >
        <Providers>
          <RouteHeader />
          <main className="flex-1">{children}</main>
        </Providers>
        <Script id="dosi-ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            gtag('js', new Date());
            gtag('config', 'G-YVXWFFG7SG', {
              allow_google_signals: false,
              allow_ad_personalization_signals: false
            });`}
        </Script>
        <Script
          id="dosi-ga4-script"
          src="https://www.googletagmanager.com/gtag/js?id=G-YVXWFFG7SG"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
