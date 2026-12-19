
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { VocabularyPage } from './pages/VocabularyPage';
import { StudyPage } from './pages/StudyPage';
import { FlashcardPage } from './pages/FlashcardPage';

import { AIChatPage } from './pages/AIChatPage';
import { QuizPage } from './pages/QuizPage';
import { RoleplayPage } from './pages/RoleplayPage';
import { LevelTestPage } from './pages/LevelTestPage';
import { DailyQuestPage } from './pages/DailyQuestPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="vocabulary" element={<VocabularyPage />} />
          <Route path="level-test" element={<LevelTestPage />} />
          <Route path="study" element={<StudyPage />} />
          <Route path="study/flashcards" element={<FlashcardPage />} />
          <Route path="study/chat" element={<AIChatPage />} />
          <Route path="study/quiz" element={<QuizPage />} />
          <Route path="study/roleplay" element={<RoleplayPage />} />
          <Route path="daily-quest" element={<DailyQuestPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}




export default App;
