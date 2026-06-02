import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '湖南中证国际贸易有限公司',
    template: '%s | 湖南中证国际贸易',
  },
  description:
    '湖南中证国际贸易有限公司专注于国际进出口贸易、供应链管理与跨境投资，致力于为客户提供优质的全球化商贸服务。',
  keywords: [
    '国际贸易',
    '进出口贸易',
    '供应链管理',
    '跨境投资',
    '湖南中证',
    '长郡证投资',
  ],
  authors: [{ name: '湖南中证国际贸易有限公司' }],
  openGraph: {
    title: '湖南中证国际贸易有限公司',
    description:
      '专注于国际进出口贸易、供应链管理与跨境投资的专业化企业',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
