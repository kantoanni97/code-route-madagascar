import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';
import { 
  TrafficCone, 
  ParkingCircle, 
  Gauge, 
  ShieldCheck, 
  Car, 
  UserRound 
} from 'lucide-react';

export interface Category {
  id: string;
  icon: typeof TrafficCone;
  questionCount: number;
}

interface CategoryGridProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
  onStartExam: () => void;
}

export default function CategoryGrid({ categories, onSelectCategory, onStartExam }: CategoryGridProps) {
  const { t } = useApp();

  const getCategoryName = (id: string) => {
    const key = id as keyof typeof import('@/lib/translations').translations.fr;
    return t(key);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{t('categories')}</h2>
          <p className="text-muted-foreground mt-1">
            {t('startLearning')}
          </p>
        </div>
        <Button 
          size="lg" 
          onClick={onStartExam}
          data-testid="button-start-exam"
        >
          {t('startExam')}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Card 
              key={category.id} 
              className="hover-elevate cursor-pointer"
              onClick={() => onSelectCategory(category.id)}
              data-testid={`card-category-${category.id}`}
            >
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold">
                  {getCategoryName(category.id)}
                </CardTitle>
                <Icon className="w-8 h-8 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" data-testid={`badge-count-${category.id}`}>
                    {category.questionCount} {t('questions')}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
