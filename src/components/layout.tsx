import type { ReactNode } from 'react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ScrollTop } from '@/components/scroll-top';

/** The shared frame of exi.moe sites: header, the page in the usual column, footer at the bottom. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="mx-auto flex w-[90vw] flex-1 flex-col gap-4 py-4 text-sm sm:container">{children}</main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
