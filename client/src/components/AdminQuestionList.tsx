import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pencil, Trash2 } from 'lucide-react';

export interface Question {
  id: string;
  questionText: string;
  category: string;
  optionsCount: number;
}

interface AdminQuestionListProps {
  questions: Question[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function AdminQuestionList({ questions, onEdit, onDelete }: AdminQuestionListProps) {
  const { t } = useApp();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('questionManagement')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {questions.map((question) => (
            <div
              key={question.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border hover-elevate"
              data-testid={`question-item-${question.id}`}
            >
              <div className="flex-1 space-y-2">
                <p className="font-serif text-base line-clamp-2">{question.questionText}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" data-testid={`badge-category-${question.id}`}>
                    {t(question.category as any)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {question.optionsCount} {t('option')}s
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onEdit(question.id)}
                  data-testid={`button-edit-${question.id}`}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onDelete(question.id)}
                  data-testid={`button-delete-${question.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
