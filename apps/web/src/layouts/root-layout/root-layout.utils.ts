import { Roboto_Mono } from 'next/font/google';
import localFont from 'next/font/local';

export const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
  style: ['normal', 'italic'],
});

export const googleSansFlex = localFont({
  src: '../../../public/fonts/GoogleSansFlex.ttf',
  display: 'swap',
  variable: '--font-google-sans',
});
