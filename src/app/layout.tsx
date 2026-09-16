import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'

const title = 'Neural Nurture - AI Research & Innovation'
const description = 'An AI research lab building next-generation solutions in Machine Learning, NLP, and Computer Vision. Makers of Tiaris, AI-powered flight search, now live in the United States and India.'

export const metadata: Metadata = {
  metadataBase: new URL('https://ntwo.ai'),
  title,
  description,
  keywords: 'AI, Machine Learning, NLP, Computer Vision, Research, Neural Nurture, Tiaris, AI flight search',
  openGraph: {
    title,
    description,
    url: 'https://ntwo.ai',
    siteName: 'Neural Nurture',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Neural Nurture - makers of Tiaris, AI-powered flight search',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    site: '@NeuralNurture',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-Y45VVZJ240'

  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  )
}
