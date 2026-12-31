import { useState } from 'react';
import { Menu, XIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageMenu } from '@/components/lang-menu';
import { MainNav, SideNav } from '@/components/main-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { NAV } from '@/lib/nav';
import logo from '@/assets/brand/logo.svg';

function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { t } = useTranslation();
  return (
    <a href="./" aria-label={t('app.title')} className={className} onClick={onClick}>
      <img src={logo} alt="" className="h-6 w-auto transition-transform hover:-rotate-6" />
    </a>
  );
}

/** On a phone the sections do not fit beside the rest, so they are in a panel at the side. */
function SideMenu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" className="sm:hidden" aria-label={t('nav.menu')} />}>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="gap-0" showCloseButton={false}>
        {/* As high as the header of the site, the mark as the title and the cross in line with it. */}
        <SheetHeader className="h-16 shrink-0 flex-row items-center justify-between border-b px-4 py-0">
          <SheetTitle className="sr-only">{t('nav.menu')}</SheetTitle>
          {/* The only way home on a phone, whose header has no room for the mark. */}
          <Logo onClick={() => setOpen(false)} />
          <SheetClose render={<Button variant="ghost" size="icon-sm" aria-label={t('nav.close')} />}>
            <XIcon />
          </SheetClose>
        </SheetHeader>
        <SideNav onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  const menu = NAV.length > 0;
  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b bg-card">
      <div className="mx-auto flex h-full w-[95vw] items-center justify-between gap-2 sm:container">
        <div className="flex items-center gap-2 sm:gap-6">
          {menu && <SideMenu />}
          <Logo className={menu ? 'max-sm:hidden' : undefined} />
          {menu && <MainNav />}
        </div>
        <div className="flex items-center gap-1">
          <LanguageMenu />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
