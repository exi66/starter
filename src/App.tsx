import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/layout';
import { InfinityMark, ItalicMark, LinesMark } from '@/components/marks';
import { Button } from '@/components/ui/button';

export default function App() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t('app.title');
  }, [t]);

  return (
    <Layout>
      <h1 className="w-fit text-brand-gradient text-3xl font-bold">exi.moe</h1>
      <div className="bg-brand-gradient p-6 text-brand-gradient-foreground">bg-brand-gradient</div>
      <p>{t('app.ready')}</p>
      <p className="text-muted-foreground">{t('app.components', { count: 1 })}</p>
      <div className="flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="flex flex-wrap items-center gap-8">
        <ItalicMark animated gradient className="w-48" />
        <InfinityMark animated gradient className="w-48" />
        <LinesMark animated gradient className="w-48" />
      </div>
      <div className="flex flex-wrap items-center gap-8">
        <ItalicMark gradient className="w-48" />
        <InfinityMark gradient className="w-48" />
        <LinesMark gradient className="w-48" />
      </div>
    </Layout>
  );
}
