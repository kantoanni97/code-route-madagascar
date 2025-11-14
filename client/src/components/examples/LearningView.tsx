import { AppProvider } from '@/contexts/AppContext';
import LearningView from '../LearningView';

export default function LearningViewExample() {
  const mockQuestions = [
    {
      id: '1',
      questionText: "Quelle est la vitesse maximale autorisée en ville à Madagascar?",
      options: ['30 km/h', '40 km/h', '50 km/h', '60 km/h'],
      correctAnswer: 2
    },
    {
      id: '2',
      questionText: "Que devez-vous faire à un stop?",
      options: [
        'Ralentir seulement',
        "S'arrêter complètement",
        'Klaxonner',
        'Continuer si la voie est libre'
      ],
      correctAnswer: 1
    }
  ];

  return (
    <AppProvider>
      <div className="p-8 max-w-4xl mx-auto">
        <LearningView
          categoryName="Limitations de vitesse"
          questions={mockQuestions}
          onBack={() => console.log('Back to categories')}
        />
      </div>
    </AppProvider>
  );
}
