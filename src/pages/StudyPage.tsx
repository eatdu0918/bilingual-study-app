
import { useNavigate } from 'react-router-dom';
import { BookOpen, BrainCircuit, MessageCircle, Gamepad2, Bot } from 'lucide-react';

export const StudyPage = () => {
    const navigate = useNavigate();

    const modes = [
        {
            id: 'flashcards',
            title: 'Flashcards',
            description: 'Review words with spaced repetition',
            icon: <BookOpen size={32} className="text-blue-500" />,
            color: 'bg-blue-50 hover:bg-blue-100',
            path: '/study/flashcards'
        },
        {
            id: 'quiz',
            title: 'Quiz Challenge',
            description: 'Test your knowledge with quizzes',
            icon: <BrainCircuit size={32} className="text-purple-500" />,
            color: 'bg-purple-50 hover:bg-purple-100',
            path: '/study/quiz'
        },
        {
            id: 'speaking',
            title: 'AI Roleplay',
            description: 'Practice real-life conversations',
            icon: <MessageCircle size={32} className="text-emerald-500" />,
            color: 'bg-emerald-50 hover:bg-emerald-100',
            path: '/study/roleplay'
        },

        {
            id: 'ai-chat',
            title: 'AI Tutor Chat',
            description: 'Practice conversation with AI',
            icon: <Bot size={32} className="text-indigo-500" />,
            color: 'bg-indigo-50 hover:bg-indigo-100',
            path: '/study/chat'
        },
        {
            id: 'game',
            title: 'Game Mode',
            description: 'Learn through interactive mini-games',
            icon: <Gamepad2 size={32} className="text-orange-500" />,
            color: 'bg-orange-50 hover:bg-orange-100',
            path: '/study/game'
        }
    ];

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Study Center</h1>
                <p className="text-slate-500 mt-1">Choose a mode to start learning</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {modes.map((mode) => (
                    <button
                        key={mode.id}
                        onClick={() => navigate(mode.path)}
                        className={`flex items-start p-6 rounded-2xl transition-all ${mode.color} border border-transparent hover:border-slate-200 hover:shadow-md text-left`}
                    >
                        <div className="bg-white p-4 rounded-xl shadow-sm mr-5">
                            {mode.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{mode.title}</h3>
                            <p className="text-slate-600 font-medium">{mode.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
