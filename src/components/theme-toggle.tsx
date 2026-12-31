import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Hint } from '@/components/hint';
import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { t } = useTranslation();
  const { setTheme } = useTheme();
  const label = t('theme.toggle');
  return (
    <Hint label={label}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={label}
        // The class on <html> is what is shown, whether the choice is `system` or not.
        onClick={() => setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark')}
      >
        <Sun className="hidden dark:block" />
        <Moon className="dark:hidden" />
      </Button>
    </Hint>
  );
}
