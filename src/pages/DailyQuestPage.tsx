import { useEffect, useState } from 'react';
import { useQuestStore } from '../store/questStore';
import { useUserStore } from '../store/userStore';
import { aiService } from '../services/aiService';
import { Loader2, ArrowRight, Check, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DailyQuestPage = () => {
    const { currentQuest, startGeneration, setGeneratedQuest, updateStatus, completeQuest } = useQuestStore();
    const { englishLevel, addXp } = useUserStore();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Initial check for daily reset
        useQuestStore.getState().checkDailyReset();
    }, []);

    const handleGenerate = async () => {
        try {
            setLoading(true);
            startGeneration();
            const response = await aiService.generateDailyQuest(englishLevel);
            const data = JSON.parse(response);

            setGeneratedQuest(data.words, data.reading, data.dialogue);
            updateStatus('learning_words');
        } catch (error) {
            console.error('Failed to generate quest:', error);
            // Handle error state
        } finally {
            setLoading(false);
        }
    };

    const handleWordComplete = () => {
        updateStatus('reading');
    };

    const handleReadingComplete = () => {
        updateStatus('roleplay');
    };

    const handleRoleplayComplete = () => {
        // For now, just mark as completed and give XP. 
        // In Phase 2/3, we will add the Quiz step here.
        completeQuest(100);
        addXp(50); // specific reward for daily quest
    };

    if (loading || (currentQuest?.status === 'loading')) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
                <Loader2 className="animate-spin text-indigo-500 mb-4" size={48} />
                <h2 className="text-2xl font-bold text-slate-800">Creating your daily adventure...</h2>
                <p className="text-slate-500">AI is crafting a unique story just for you.</p>
            </div>
        );
    }

    if (!currentQuest || currentQuest.status === 'not_started') {
        return (
            <div className="max-w-4xl mx-auto p-6 text-center pt-20">
                <div className="bg-white rounded-3xl p-12 shadow-xl border border-indigo-100">
                    <div className="bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                        <BookOpen size={40} />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Ready for your Daily Quest?</h1>
                    <p className="text-xl text-slate-500 mb-8 max-w-lg mx-auto">
                        Learn 3 new words, read a short story, and practice a conversation adapted to your <strong>{englishLevel}</strong> level.
                    </p>
                    <button
                        onClick={handleGenerate}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold py-4 px-12 rounded-full transition-all shadow-lg shadow-indigo-200 transform hover:scale-105"
                    >
                        Start Adventure
                    </button>
                </div>
            </div>
        );
    }

    // 1. Learning Words Step
    if (currentQuest.status === 'learning_words') {
        return (
            <div className="max-w-2xl mx-auto p-6 pt-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">Today's Words</h2>
                    <span className="text-slate-400 text-sm">Step 1 of 3</span>
                </div>

                <div className="space-y-6">
                    {currentQuest.words.map((word, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="text-2xl font-bold text-indigo-600">{word.word}</h3>
                                <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500">New</div>
                            </div>
                            <p className="text-lg font-medium text-slate-800 mb-4">{word.meaning}</p>

                            <div className="bg-slate-50 p-4 rounded-xl">
                                <p className="text-slate-700 italic mb-2">"{word.exampleSentence}"</p>
                                <p className="text-slate-500 text-sm">{word.exampleTranslation}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleWordComplete}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors"
                    >
                        Next Step <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        );
    }

    // 2. Reading Step
    if (currentQuest.status === 'reading') {
        return (
            <div className="max-w-2xl mx-auto p-6 pt-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">Reading Practice</h2>
                    <span className="text-slate-400 text-sm">Step 2 of 3</span>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 mb-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{currentQuest.reading?.title}</h3>
                    <p className="text-lg text-slate-700 leading-relaxed mb-6 whitespace-pre-wrap">
                        {currentQuest.reading?.content}
                    </p>
                    <div className="border-t border-slate-100 pt-6">
                        <p className="text-slate-500 text-sm leading-relaxed">
                            {currentQuest.reading?.translation}
                        </p>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleReadingComplete}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors"
                    >
                        Next Step <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        );
    }

    // 3. Roleplay (View) Step
    if (currentQuest.status === 'roleplay') {
        return (
            <div className="max-w-2xl mx-auto p-6 pt-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">Dialogue Practice</h2>
                    <span className="text-slate-400 text-sm">Step 3 of 3</span>
                </div>

                <div className="space-y-4 mb-8">
                    {currentQuest.dialogue?.map((line, idx) => (
                        <div key={idx} className={`flex ${line.speaker === 'A' ? 'justify-start' : 'justify-end'}`}>
                            <div className={`max-w-[80%] p-4 rounded-2xl ${line.speaker === 'A'
                                ? 'bg-white border border-slate-200 rounded-tl-none'
                                : 'bg-indigo-50 border border-indigo-100 rounded-tr-none'
                                }`}>
                                <div className="text-xs font-bold text-slate-400 mb-1">Speaker {line.speaker}</div>
                                <p className="text-slate-800 font-medium mb-1">{line.text}</p>
                                <p className="text-slate-500 text-sm">{line.translation}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleRoleplayComplete}
                        className="flex items-center gap-2 bg-emerald-500 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-200"
                    >
                        Complete Quest <Check size={20} />
                    </button>
                </div>
            </div>
        );
    }

    // 4. Completed
    if (currentQuest.status === 'completed') {
        return (
            <div className="max-w-4xl mx-auto p-6 text-center pt-20">
                <div className="bg-white rounded-3xl p-12 shadow-xl border border-emerald-100">
                    <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 animate-bounce">
                        <Check size={48} />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Quest Completed!</h1>
                    <p className="text-xl text-slate-500 mb-8 max-w-lg mx-auto">
                        Great job! You've learned new words and practiced reading.
                    </p>

                    <div className="flex justify-center gap-8 mb-10">
                        <div className="text-center">
                            <p className="text-sm text-slate-400 uppercase font-bold tracking-wider">XP Earned</p>
                            <p className="text-4xl font-bold text-indigo-600">+50</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-slate-400 uppercase font-bold tracking-wider">Words Learned</p>
                            <p className="text-4xl font-bold text-emerald-600">{currentQuest.words.length}</p>
                        </div>
                    </div>

                    <div className="flex justify-center gap-4">
                        <Link to="/" className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-lg font-bold py-3 px-8 rounded-full transition-colors">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};
