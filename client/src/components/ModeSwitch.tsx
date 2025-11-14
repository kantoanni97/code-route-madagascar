import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { GraduationCap, Shield } from 'lucide-react';

export default function ModeSwitch() {
  const { mode, setMode, t } = useApp();

  return (
    <div className="flex gap-2" data-testid="mode-switch">
      <Button
        variant={mode === 'student' ? 'default' : 'outline'}
        onClick={() => setMode('student')}
        data-testid="button-mode-student"
        className="gap-2"
      >
        <GraduationCap className="w-4 h-4" />
        {t('student')}
      </Button>
      <Button
        variant={mode === 'admin' ? 'default' : 'outline'}
        onClick={() => setMode('admin')}
        data-testid="button-mode-admin"
        className="gap-2"
      >
        <Shield className="w-4 h-4" />
        {t('admin')}
      </Button>
    </div>
  );
}
