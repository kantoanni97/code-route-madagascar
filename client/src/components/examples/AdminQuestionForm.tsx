import { AppProvider } from '@/contexts/AppContext';
import AdminQuestionForm from '../AdminQuestionForm';

export default function AdminQuestionFormExample() {
  return (
    <AppProvider>
      <div className="p-8 max-w-4xl">
        <AdminQuestionForm />
      </div>
    </AppProvider>
  );
}
