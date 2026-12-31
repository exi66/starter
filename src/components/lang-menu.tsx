import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Hint } from '@/components/hint';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, setLanguage } from '@/lib/i18n';

// Drawn here: Windows has no flag emoji and shows the two letters of the country instead.
const FLAGS: Record<string, { name: string; flag: ReactNode }> = {
  ru: {
    name: 'Русский',
    flag: (
      <>
        <path fill="#fff" d="M0 0h60v13.3H0z" />
        <path fill="#0039a6" d="M0 13.3h60v13.4H0z" />
        <path fill="#d52b1e" d="M0 26.7h60V40H0z" />
      </>
    ),
  },
  en: {
    name: 'English',
    flag: (
      <>
        <path fill="#012169" d="M0 0h60v40H0z" />
        <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
        <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
        <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
        <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
      </>
    ),
  },
};

/** A language without a drawn flag is shown as its code. */
function Flag({ lng }: { lng: string }) {
  if (!FLAGS[lng]) return <span className="uppercase">{lng}</span>;
  return (
    <svg viewBox="0 0 60 40" aria-hidden className="h-3.5 w-5.25! shrink-0">
      {FLAGS[lng].flag}
    </svg>
  );
}

const name = (lng: string) => FLAGS[lng]?.name ?? lng.toUpperCase();

export function LanguageMenu() {
  const { t, i18n } = useTranslation();
  const lng = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;
  const label = t('language.label');
  if (SUPPORTED_LANGUAGES.length < 2) return null;
  return (
    <DropdownMenu modal={false}>
      <Hint label={label}>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`${label}: ${name(lng)}`} />}>
          <Flag lng={lng} />
        </DropdownMenuTrigger>
      </Hint>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={lng} onValueChange={(value) => setLanguage(String(value))}>
            {SUPPORTED_LANGUAGES.map((language) => (
              <DropdownMenuRadioItem key={language} value={language}>
                <Flag lng={language} />
                {name(language)}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
