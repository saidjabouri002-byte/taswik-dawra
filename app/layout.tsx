import type { Metadata } from 'next';
import { Zain } from 'next/font/google';
import './globals.css';
const zain = Zain({ subsets: ['arabic','latin'], weight: ['400','700','900'], variable: '--font-zain', display: 'swap' });
export const metadata: Metadata = { metadataBase: new URL('https://taswik-dawra.vercel.app'), title: 'التسويق من الفهم إلى التطبيق | عمر العسبلي', description: 'تعلّم كيف تفهم سوقك وتحدد عملاءك وتبني خطة تسويقية واضحة لمشروعك. دورة التسويق من الفهم إلى التطبيق مع عمر العسبلي.', openGraph: {title:'التسويق من الفهم إلى التطبيق', description:'من التخمين إلى خطة تسويقية واضحة.',locale:'ar_SA',type:'website',url:'/',siteName:'التسويق من الفهم إلى التطبيق'}, twitter: {card:'summary_large_image'}, robots: {index:true,follow:true} };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ar" dir="rtl"><body className={zain.variable}><a className="skip-link" href="#main">انتقل إلى المحتوى</a>{children}</body></html>}
