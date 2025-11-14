import { AppProvider } from '@/contexts/AppContext';
import ResultsView from '../ResultsView';

export default function ResultsViewExample() {
  const mockResults = Array.from({ length: 10 }, (_, i) => ({
    questionText: `Question ${i + 1}: Quelle est la bonne réponse à cette question de code de la route?`,
    options: [
      'Première option possible',
      'Deuxième option possible',
      'Troisième option possible',
      'Quatrième option possible'
    ],
    userAnswer: Math.random() > 0.3 ? Math.floor(Math.random() * 4) : null,
    correctAnswer: Math.floor(Math.random() * 4),
    category: ['signsPriority', 'parking', 'speed', 'safety'][Math.floor(Math.random() * 4)]
  }));

  return (
    <AppProvider>
      <div className="p-8 max-w-4xl mx-auto">
        <ResultsView
          results={mockResults}
          onNewExam={() => console.log('New exam clicked')}
          onBackToHome={() => console.log('Back to home clicked')}
        />
      </div>
    </AppProvider>
  );
}
