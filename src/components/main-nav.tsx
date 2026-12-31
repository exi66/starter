import { useTranslation } from 'react-i18next';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { NAV } from '@/lib/nav';

/** The menu of the header: a section opens the list of its pages. */
export function MainNav() {
  const { t } = useTranslation();
  return (
    <NavigationMenu className="max-sm:hidden">
      <NavigationMenuList>
        {NAV.map((section) => (
          <NavigationMenuItem key={section.title}>
            <NavigationMenuTrigger className="bg-transparent text-muted-foreground">
              {t(section.title)}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="flex w-72 flex-col">
                {section.pages.map((page) => (
                  <li key={page.title}>
                    <NavigationMenuLink closeOnClick href={page.href} className="flex-col items-start gap-1">
                      <span className="font-medium">{t(page.title)}</span>
                      <span className="text-xs text-muted-foreground">{t(page.text)}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/** The same in the panel of a phone, with every list open. */
export function SideNav({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation();
  return (
    <nav className="flex flex-col gap-4 overflow-y-auto p-4 text-sm font-medium">
      {NAV.map((section) => (
        <div key={section.title} className="flex flex-col gap-3">
          <a href={section.href} onClick={onNavigate}>
            {t(section.title)}
          </a>
          {section.pages.map((page) => (
            <a key={page.title} href={page.href} onClick={onNavigate} className="pl-4 text-muted-foreground">
              {t(page.title)}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
