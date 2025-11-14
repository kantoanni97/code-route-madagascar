import { AppProvider } from '@/contexts/AppContext';
import ExamView from '../ExamView';

export default function ExamViewExample() {
  const mockQuestions = Array.from({ length: 40 }, (_, i) => ({
    id: `q${i + 1}`,
    questionText: `Question ${i + 1}: Quelle est la bonne réponse à cette question de code de la route?`,
    options: [
      'Première option possible',
      'Deuxième option possible',
      'Troisième option possible',
      'Quatrième option possible'
    ],
    correctAnswer: Math.floor(Math.random() * 4),
    category: ['signsPriority', 'parking', 'speed', 'safety'][Math.floor(Math.random() * 4)]
  }));

  return (
    <AppProvider>
      <div className="p-8">
        <ExamView
          questions={mockQuestions}
          duration={2400}
          onSubmit={(answers) => console.log('Exam submitted:', answers)}
          onBack={() => console.log('Back clicked')}
        />
      </div>
    </AppProvider>
  );
}
