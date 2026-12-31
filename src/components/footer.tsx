import { useTranslation } from 'react-i18next';
import { AUTHOR_URL, SOURCE_URL } from '@/lib/app';
import logo from '@/assets/brand/logo-stacked.svg';

const link = (href: string, label: string) => (
  <a className="underline underline-offset-2" href={href}>
    {label}
  </a>
);

/** As on exi.moe: the stacked mark, who made the site and where its code is. */
const YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="w-full border-t">
      <div className="mx-auto flex min-h-16 w-full items-center justify-center gap-4 px-4 py-3 text-sm text-muted-foreground sm:container sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-auto w-8 shrink-0" />
          <p className="text-center">
            {t('footer.builtBy')} {link(AUTHOR_URL, 'exi66')}. {t('footer.sourceCode')} {link(SOURCE_URL, 'GitHub')}.
          </p>
        </div>
        <p className="max-md:hidden">&copy; {YEAR}</p>
      </div>
    </footer>
  );
}
