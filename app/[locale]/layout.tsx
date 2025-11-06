import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '../../i18n/routing';
import '../../app/globals.css';
import { Geist, Geist_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import StructuredData from '../../components/StructuredData';
import { ThemeProvider } from '../../components/ThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages();

  return {
    title: locale === 'he'
      ? 'מוש עץ - יצירות עץ ואפוקסי בעבודת יד'
      : 'Moshe Wood - Handcrafted Wood & Epoxy Creations',
    description: locale === 'he'
      ? 'יצירות יפות וייחודיות המשלבות עץ טבעי עם שרף אפוקסי מודרני'
      : 'Beautiful, unique pieces that blend natural wood with modern epoxy resin',
    keywords: locale === 'he'
      ? 'עץ, אפוקסי, יצירות בעבודת יד, שולחנות עץ, עיצוב פנים'
      : 'wood, epoxy, handcrafted, wood tables, interior design, resin art, custom furniture',
    openGraph: {
      title: locale === 'he'
        ? 'מוש עץ - יצירות עץ ואפוקסי בעבודת יד'
        : 'Moshe Wood - Handcrafted Wood & Epoxy Creations',
      description: locale === 'he'
        ? 'יצירות יפות וייחודיות המשלבות עץ טבעי עם שרף אפוקסי מודרני'
        : 'Beautiful, unique pieces that blend natural wood with modern epoxy resin',
      type: 'website',
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: locale === 'he' ? 'en_US' : 'he_IL',
    },
    alternates: {
      canonical: `https://moshewood.com/${locale}`,
      languages: {
        'en': 'https://moshewood.com/en',
        'he': 'https://moshewood.com/he',
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'he' ? 'rtl' : 'ltr'} className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#8B4513" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <StructuredData locale={locale} />
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}