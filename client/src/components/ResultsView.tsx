import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, RotateCcw, Home } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export interface ExamResult {
  questionText: string;
  options: string[];
  userAnswer: number | null;
  correctAnswer: number;
  category: string;
}

interface ResultsViewProps {
  results: ExamResult[];
  onNewExam: () => void;
  onBackToHome: () => void;
}

export default function ResultsView({ results, onNewExam, onBackToHome }: ResultsViewProps) {
  const { t } = useApp();

  const correctCount = results.filter((r) => r.userAnswer === r.correctAnswer).length;
  const incorrectCount = results.filter((r) => r.userAnswer !== r.correctAnswer && r.userAnswer !== null).length;
  const unansweredCount = results.filter((r) => r.userAnswer === null).length;
  const scorePercentage = Math.round((correctCount / results.length) * 100);
  const passed = scorePercentage >= 70;

  return (
    <div className="space-y-8">
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="p-8 text-center space-y-6">
          <div>
            <h2 className="text-4xl font-bold mb-2" data-testid="text-score">
              {scorePercentage}%
            </h2>
            <p className="text-xl text-muted-foreground">{t('score')}</p>
          </div>
          
          <Progress value={scorePercentage} className="h-3" data-testid="progress-score" />

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="text-correct-count">
                  {correctCount}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{t('correct')}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="text-2xl font-bold text-red-600 dark:text-red-400" data-testid="text-incorrect-count">
                  {incorrectCount}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{t('incorrect')}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-muted-foreground" data-testid="text-unanswered-count">
                  {unansweredCount}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Non répondu</p>
            </div>
          </div>

          <Badge variant={passed ? 'default' : 'destructive'} className="text-base px-4 py-2">
            {passed ? '✓ Réussi' : '✗ Échoué'}
          </Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('reviewMistakes')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-2">
            {results.map((result, index) => {
              const isCorrect = result.userAnswer === result.correctAnswer;
              const wasAnswered = result.userAnswer !== null;

              return (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border rounded-lg px-4"
                  data-testid={`accordion-result-${index}`}
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-3 text-left w-full">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                      )}
                      <div className="flex-1">
                        <span className="font-serif line-clamp-1">{result.questionText}</span>
                      </div>
                      <Badge variant="outline" className="shrink-0">
                        {t(result.category as any)}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-4">
                    <p className="font-serif text-base">{result.questionText}</p>
                    
                    <div className="space-y-2">
                      {result.options.map((option, optionIndex) => {
                        const isUserAnswer = result.userAnswer === optionIndex;
                        const isCorrectAnswer = result.correctAnswer === optionIndex;

                        return (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg border ${
                              isCorrectAnswer
                                ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
                                : isUserAnswer
                                ? 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
                                : ''
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{String.fromCharCode(65 + optionIndex)}.</span>
                              <span>{option}</span>
                              {isCorrectAnswer && (
                                <Badge variant="default" className="ml-auto">
                                  {t('correctAnswerLabel')}
                                </Badge>
                              )}
                              {isUserAnswer && !isCorrectAnswer && (
                                <Badge variant="destructive" className="ml-auto">
                                  {t('yourAnswer')}
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant="outline"
          onClick={onBackToHome}
          className="gap-2"
          data-testid="button-back-home"
        >
          <Home className="w-4 h-4" />
          {t('backToCategories')}
        </Button>
        <Button
          onClick={onNewExam}
          className="gap-2"
          data-testid="button-new-exam"
        >
          <RotateCcw className="w-4 h-4" />
          {t('newExam')}
        </Button>
      </div>
    </div>
  );
}
