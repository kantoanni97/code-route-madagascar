import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';

export default function LanguageToggle() {
  const { language, setLanguage } = useApp();

  return (
    <div className="flex gap-1 bg-muted p-1 rounded-lg" data-testid="language-toggle">
      <Button
        variant={language === 'fr' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('fr')}
        data-testid="button-lang-fr"
        className="min-w-12"
      >
        FR
      </Button>
      <Button
        variant={language === 'mg' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('mg')}
        data-testid="button-lang-mg"
        className="min-w-12"
      >
        MG
      </Button>
    </div>
  );
}
