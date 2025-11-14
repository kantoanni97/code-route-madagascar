import { useState, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import LanguageToggle from '@/components/LanguageToggle';
import ModeSwitch from '@/components/ModeSwitch';
import ThemeToggle from '@/components/ThemeToggle';
import CategoryGrid from '@/components/CategoryGrid';
import AdminQuestionForm from '@/components/AdminQuestionForm';
import AdminQuestionList from '@/components/AdminQuestionList';
import LearningView from '@/components/LearningView';
import ExamView from '@/components/ExamView';
import ResultsView from '@/components/ResultsView';
import { TrafficCone, ParkingCircle, Gauge, ShieldCheck, Car, UserRound } from 'lucide-react';
import type { Question } from '@shared/schema';

type View = 'categories' | 'learning' | 'exam' | 'results' | 'admin';

export default function Home() {
  const { t, mode } = useApp();
  const [currentView, setCurrentView] = useState<View>(mode === 'admin' ? 'admin' : 'categories');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [examAnswers, setExamAnswers] = useState<(number | null)[]>([]);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);

  const { data: allQuestions = [], isLoading } = useQuery<Question[]>({
    queryKey: ['/api/questions'],
  });

  const deleteQuestionMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/questions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/questions'] });
    },
  });

  const saveExamMutation = useMutation({
    mutationFn: async (data: { answers: string; score: number; totalQuestions: number }) => {
      return await apiRequest('POST', '/api/exams', data);
    },
  });

  useEffect(() => {
    if (mode === 'student') {
      setCurrentView('categories');
    } else {
      setCurrentView('admin');
    }
  }, [mode]);

  const categoryIcons = {
    signsPriority: TrafficCone,
    parking: ParkingCircle,
    speed: Gauge,
    safety: ShieldCheck,
    traffic: Car,
    pedestrians: UserRound,
  };

  const categories = ['signsPriority', 'parking', 'speed', 'safety', 'traffic', 'pedestrians'].map(cat => ({
    id: cat,
    icon: categoryIcons[cat as keyof typeof categoryIcons],
    questionCount: allQuestions.filter(q => q.category === cat).length,
  }));

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentView('learning');
  };

  const handleStartExam = () => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(40, allQuestions.length));
    setExamQuestions(selected);
    setCurrentView('exam');
  };

  const handleExamSubmit = async (answers: (number | null)[]) => {
    setExamAnswers(answers);
    
    const correctCount = answers.filter((ans, idx) => ans === examQuestions[idx]?.correctAnswer).length;
    
    await saveExamMutation.mutateAsync({
      answers: JSON.stringify(answers),
      score: correctCount,
      totalQuestions: examQuestions.length,
    });
    
    setCurrentView('results');
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setCurrentView('categories');
  };

  const handleNewExam = () => {
    setExamAnswers([]);
    handleStartExam();
  };

  const getCategoryName = (id: string) => {
    const key = id as keyof typeof import('@/lib/translations').translations.fr;
    return t(key);
  };

  const categoryQuestions = selectedCategory
    ? allQuestions.filter(q => q.category === selectedCategory)
    : [];

  const adminQuestions = allQuestions.map(q => ({
    id: q.id,
    questionText: q.questionText,
    category: q.category,
    optionsCount: q.options.length,
  }));

  const renderView = () => {
    if (mode === 'admin') {
      return (
        <div className="space-y-8">
          <AdminQuestionForm />
          <AdminQuestionList
            questions={adminQuestions}
            onEdit={(id) => console.log('Edit question:', id)}
            onDelete={(id) => deleteQuestionMutation.mutate(id)}
          />
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-20">
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      );
    }

    switch (currentView) {
      case 'learning':
        return (
          <LearningView
            categoryName={selectedCategory ? getCategoryName(selectedCategory) : ''}
            questions={categoryQuestions}
            onBack={handleBackToCategories}
          />
        );
      
      case 'exam':
        return (
          <ExamView
            questions={examQuestions}
            duration={2400}
            onSubmit={handleExamSubmit}
            onBack={handleBackToCategories}
          />
        );
      
      case 'results':
        const results = examQuestions.map((q, i) => ({
          questionText: q.questionText,
          options: q.options,
          userAnswer: examAnswers[i],
          correctAnswer: q.correctAnswer,
          category: q.category,
        }));
        return (
          <ResultsView
            results={results}
            onNewExam={handleNewExam}
            onBackToHome={handleBackToCategories}
          />
        );
      
      default:
        return (
          <CategoryGrid
            categories={categories}
            onSelectCategory={handleSelectCategory}
            onStartExam={handleStartExam}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <h1 className="text-xl sm:text-2xl font-bold text-primary" data-testid="text-app-title">
              {t('appTitle')}
            </h1>
            <div className="flex items-center gap-4">
              <ModeSwitch />
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
}
