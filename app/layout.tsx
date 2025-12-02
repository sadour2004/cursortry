import type { Metadata } from 'next';
import './globals.css';
import { MberaTexProvider } from '@/context/MberaTexContext';
import { Sidebar } from '@/components/sidebar/Sidebar';

export const metadata: Metadata = {
  title: 'MberaTex - Manufacturing Execution System',
  description: 'High-performance MES and ERP for the textile industry',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MberaTexProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto lg:ml-64 transition-all duration-300">
              {children}
            </main>
          </div>
        </MberaTexProvider>
      </body>
    </html>
  );
}
