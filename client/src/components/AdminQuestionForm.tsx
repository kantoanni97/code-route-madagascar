import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const categories = ['signsPriority', 'parking', 'speed', 'safety', 'traffic', 'pedestrians'];

export default function AdminQuestionForm() {
  const { t } = useApp();
  const { toast } = useToast();
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState('0');
  const [category, setCategory] = useState('signsPriority');

  const createQuestionMutation = useMutation({
    mutationFn: async (data: {
      questionText: string;
      options: string[];
      correctAnswer: number;
      category: string;
    }) => {
      return await apiRequest('POST', '/api/questions', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/questions'] });
      toast({
        title: t('saveQuestion'),
        description: 'Question ajoutée avec succès',
      });
      setQuestionText('');
      setOptions(['', '', '', '']);
      setCorrectAnswer('0');
    },
    onError: () => {
      toast({
        title: 'Erreur',
        description: "Impossible d'ajouter la question",
        variant: 'destructive',
      });
    },
  });

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = () => {
    if (!questionText.trim() || options.some(opt => !opt.trim())) {
      toast({
        title: 'Erreur',
        description: 'Veuillez remplir tous les champs',
        variant: 'destructive',
      });
      return;
    }

    createQuestionMutation.mutate({
      questionText,
      options,
      correctAnswer: parseInt(correctAnswer),
      category,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('addQuestion')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="question" className="text-base font-medium">
            {t('questionText')}
          </Label>
          <Textarea
            id="question"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder={t('questionText')}
            rows={3}
            data-testid="input-question-text"
            className="font-serif text-base"
          />
        </div>

        <div className="space-y-4">
          <Label className="text-base font-medium">{t('correctAnswer')}</Label>
          <RadioGroup value={correctAnswer} onValueChange={setCorrectAnswer}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {options.map((option, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg border">
                  <RadioGroupItem 
                    value={index.toString()} 
                    id={`option-${index}`}
                    className="mt-1"
                    data-testid={`radio-option-${index}`}
                  />
                  <div className="flex-1 space-y-2">
                    <Label htmlFor={`option-${index}`} className="text-sm font-medium">
                      {t('option')} {index + 1}
                    </Label>
                    <Input
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`${t('option')} ${index + 1}`}
                      data-testid={`input-option-${index}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="category" className="text-base font-medium">
            {t('category')}
          </Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category" data-testid="select-category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {t(cat as any)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={() => {
              setQuestionText('');
              setOptions(['', '', '', '']);
              setCorrectAnswer('0');
            }}
            data-testid="button-cancel"
          >
            {t('cancel')}
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={createQuestionMutation.isPending}
            data-testid="button-save-question"
          >
            {createQuestionMutation.isPending ? 'Enregistrement...' : t('saveQuestion')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
