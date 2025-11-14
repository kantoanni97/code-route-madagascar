import { AppProvider } from '@/contexts/AppContext';
import AdminQuestionList from '../AdminQuestionList';

export default function AdminQuestionListExample() {
  const mockQuestions = [
    {
      id: '1',
      questionText: "Quelle est la vitesse maximale autorisée en ville à Madagascar?",
      category: 'speed',
      optionsCount: 4
    },
    {
      id: '2',
      questionText: "Que signifie un panneau triangulaire rouge et blanc?",
      category: 'signsPriority',
      optionsCount: 4
    },
    {
      id: '3',
      questionText: "Est-il autorisé de stationner devant une bouche d'incendie?",
      category: 'parking',
      optionsCount: 4
    }
  ];

  return (
    <AppProvider>
      <div className="p-8 max-w-4xl">
        <AdminQuestionList
          questions={mockQuestions}
          onEdit={(id) => console.log('Edit question:', id)}
          onDelete={(id) => console.log('Delete question:', id)}
        />
      </div>
    </AppProvider>
  );
}
