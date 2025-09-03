import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'Base Tipper',
  description: 'Tip creators on Base, effortlessly.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

