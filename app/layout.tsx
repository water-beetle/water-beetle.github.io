import type { Metadata } from 'next';
import { StoryExperience } from '@/components/story-experience';
import { Providers } from '@/components/providers';
import {
  googleAnalyticsMeasurementId,
  isGoogleAnalyticsConfigured,
  siteOrigin,
} from '@/lib/site-integrations';
import './globals.css';
import './explorer.css';
import './features.css';
const description =
  '작은 행성에 떨어진 운석을 캐고, 집 옆 차고에서 첫 착륙선을 조립해 날리는 우주선 제작 게임.';
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'ORBITAL FALL — 운석으로 만드는 나의 첫 우주선',
    template: '%s | ORBITAL FALL',
  },
  description,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'ORBITAL FALL — 운석으로 만드는 나의 첫 우주선',
    description,
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: '/media/world/clearing.webp', width: 1920, height: 1082 }],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-theme="dark" data-astryx-theme="orbital">
      <body>
        <Providers>
          <StoryExperience>{children}</StoryExperience>
        </Providers>
        {isGoogleAnalyticsConfigured() && (
          <script
            defer
            src="/site-analytics.js"
            data-measurement-id={googleAnalyticsMeasurementId}
            data-site-origin={siteOrigin}
          />
        )}
      </body>
    </html>
  );
}
