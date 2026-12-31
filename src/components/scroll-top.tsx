import { useSyncExternalStore } from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Hint } from '@/components/hint';
import { Button } from '@/components/ui/button';

const subscribe = (changed: () => void) => {
  window.addEventListener('scroll', changed, { passive: true });
  return () => window.removeEventListener('scroll', changed);
};

/** Appears once a screen has been scrolled past. */
export function ScrollTop() {
  const { t } = useTranslation();
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > window.innerHeight);
  if (!scrolled) return null;
  return (
    <div className="fixed right-4 bottom-4 z-50">
      <Hint label={t('nav.toTop')}>
        <Button
          variant="outline"
          size="icon-lg"
          className="bg-card shadow-md"
          aria-label={t('nav.toTop')}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUpIcon />
        </Button>
      </Hint>
    </div>
  );
}
