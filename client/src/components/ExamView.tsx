import { useState, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export interface ExamQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

interface ExamViewProps {
  questions: ExamQuestion[];
  onSubmit: (answers: (number | null)[]) => void;
  onBack: () => void;
  duration: number;
}

export default function ExamView({ questions, onSubmit, onBack, duration }: ExamViewProps) {
  const { t } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(duration);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onSubmit(answers);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [answers, onSubmit]);

  const currentQuestion = questions[currentIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 300;

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setShowSubmitDialog(false);
    onSubmit(answers);
  };

  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-10 bg-background pb-4">
        <Card className="bg-card">
          <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className={`w-5 h-5 ${isWarning ? 'text-destructive' : 'text-muted-foreground'}`} />
                <span className={`text-2xl font-bold ${isWarning ? 'text-destructive' : ''}`} data-testid="text-timer">
                  {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
                </span>
              </div>
              {isWarning && (
                <Badge variant="destructive" className="gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {t('timeUp')}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {answeredCount} / {questions.length} répondu
              </span>
              <Button
                onClick={() => setShowSubmitDialog(true)}
                data-testid="button-submit-exam"
              >
                {t('submit')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-sm">{t('questions')}</h3>
              <div className="grid grid-cols-8 lg:grid-cols-5 gap-2">
                {questions.map((_, index) => (
                  <Button
                    key={index}
                    variant={currentIndex === index ? 'default' : answers[index] !== null ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentIndex(index)}
                    data-testid={`button-question-nav-${index}`}
                    className="aspect-square p-0"
                  >
                    {index + 1}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="p-8">
            <CardContent className="space-y-8 p-0">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline">{t(currentQuestion.category as any)}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {t('questions')} {currentIndex + 1}/{questions.length}
                  </span>
                </div>
                <p className="font-serif text-lg leading-relaxed mt-4" data-testid="text-exam-question">
                  {currentQuestion.questionText}
                </p>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = answers[currentIndex] === index;

                  return (
                    <Button
                      key={index}
                      variant={isSelected ? 'default' : 'outline'}
                      className="w-full justify-start p-4 h-auto text-left"
                      onClick={() => handleAnswerSelect(index)}
                      data-testid={`button-exam-option-${index}`}
                    >
                      <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                      <span>{option}</span>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('submit')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('confirmSubmit')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-submit">{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit} data-testid="button-confirm-submit">
              {t('submit')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
