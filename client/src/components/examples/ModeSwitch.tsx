import { AppProvider } from '@/contexts/AppContext';
import ModeSwitch from '../ModeSwitch';

export default function ModeSwitchExample() {
  return (
    <AppProvider>
      <ModeSwitch />
    </AppProvider>
  );
}
