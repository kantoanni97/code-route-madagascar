import { AppProvider } from '@/contexts/AppContext';
import LanguageToggle from '../LanguageToggle';

export default function LanguageToggleExample() {
  return (
    <AppProvider>
      <LanguageToggle />
    </AppProvider>
  );
}
