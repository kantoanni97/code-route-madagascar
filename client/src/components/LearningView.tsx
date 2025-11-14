import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface LearningQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

interface LearningViewProps {
  categoryName: string;
  questions: LearningQuestion[];
  onBack: () => void;
}

export default function LearningView({ categoryName, questions, onBack }: LearningViewProps) {
  const { t } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          data-testid="button-back"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t('backToCategories')}
        </Button>
        <Badge variant="secondary" data-testid="badge-progress">
          {currentIndex + 1} / {questions.length}
        </Badge>
      </div>

      <Card className="p-8">
        <CardContent className="space-y-8 p-0">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-2">
              {categoryName}
            </h2>
            <p className="font-serif text-lg leading-relaxed" data-testid="text-question">
              {currentQuestion.questionText}
            </p>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const showFeedback = selectedAnswer !== null;

              return (
                <Button
                  key={index}
                  variant={
                    showFeedback
                      ? isCorrect
                        ? 'default'
                        : isSelected
                        ? 'destructive'
                        : 'outline'
                      : isSelected
                      ? 'default'
                      : 'outline'
                  }
                  className="w-full justify-start p-4 h-auto text-left"
                  onClick={() => setSelectedAnswer(index)}
                  data-testid={`button-option-${index}`}
                >
                  <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                  <span>{option}</span>
                </Button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div className="p-4 rounded-lg bg-muted" data-testid="feedback-message">
              <p className="text-sm">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    ✓ {t('correct')}
                  </span>
                ) : (
                  <span className="text-red-600 dark:text-red-400 font-medium">
                    ✗ {t('incorrect')} - {t('correctAnswerLabel')}: {String.fromCharCode(65 + currentQuestion.correctAnswer)}
                  </span>
                )}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          data-testid="button-previous"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t('previous')}
        </Button>
        <Button
          onClick={handleNext}
          disabled={currentIndex === questions.length - 1}
          data-testid="button-next"
        >
          {t('next')}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
