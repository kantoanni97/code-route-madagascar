import { AppProvider } from '@/contexts/AppContext';
import CategoryGrid from '../CategoryGrid';
import { TrafficCone, ParkingCircle, Gauge, ShieldCheck, Car, UserRound } from 'lucide-react';

export default function CategoryGridExample() {
  const mockCategories = [
    { id: 'signsPriority', icon: TrafficCone, questionCount: 45 },
    { id: 'parking', icon: ParkingCircle, questionCount: 28 },
    { id: 'speed', icon: Gauge, questionCount: 32 },
    { id: 'safety', icon: ShieldCheck, questionCount: 38 },
    { id: 'traffic', icon: Car, questionCount: 41 },
    { id: 'pedestrians', icon: UserRound, questionCount: 25 },
  ];

  return (
    <AppProvider>
      <div className="p-8">
        <CategoryGrid
          categories={mockCategories}
          onSelectCategory={(id) => console.log('Selected category:', id)}
          onStartExam={() => console.log('Start exam clicked')}
        />
      </div>
    </AppProvider>
  );
}
