import { useState, useEffect } from 'react';
import { useVocabStore } from '../store/vocabStore';
import { useUserStore } from '../store/userStore';
import { aiService } from '../services/aiService';
import { Brain, Loader2, CheckCircle2, XCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizData {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
}

export const QuizPage = () => {
    const { vocabList } = useVocabStore();
    const { addXp } = useUserStore();

    const [isLoading, setIsLoading] = useState(false);
    const [quiz, setQuiz] = useState<QuizData | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [error, setError] = useState<string | null>(null);

    const generateNewQuiz = async () => {
        if (vocabList.length === 0) return;

        setIsLoading(true);
        setError(null);
        setQuiz(null);
        setSelectedOption(null);
        setIsCorrect(null);

        try {
            // Pick a random word from the vocabulary
            const randomWord = vocabList[Math.floor(Math.random() * vocabList.length)];
            const responseText = await aiService.generateQuiz(randomWord.english);

            // Extract JSON from potential markdown code blocks
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const quizData: QuizData = JSON.parse(jsonMatch[0]);
                setQuiz(quizData);
            } else {
                throw new Error("Invalid quiz format received");
            }
        } catch (err) {
            console.error("Quiz Generation Error:", err);
            setError("Failed to generate quiz. Make sure Ollama is running.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        generateNewQuiz();
    }, []);

    const handleOptionSelect = (option: string) => {
        if (selectedOption || !quiz) return;

        setSelectedOption(option);
        const correct = option === quiz.answer;
        setIsCorrect(correct);

        if (correct) {
            addXp(15); // Reward for correct answer
        }
    };

    if (vocabList.length === 0) {
        return (
            <div className="max-w-2xl mx-auto p-12 text-center">
                <div className="bg-amber-100 p-6 rounded-full inline-block mb-6 text-amber-600">
                    <HelpCircle size={48} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">No Vocabulary Found</h2>
                <p className="text-slate-600 mb-8">Add some words to your vocabulary list first to generate AI quizzes!</p>
                <button
                    onClick={() => window.history.back()}
                    className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto p-6 min-h-[80vh] flex flex-col items-center justify-center">
            <div className="w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="bg-primary-600 p-6 text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Brain size={24} />
                        <h1 className="text-xl font-bold">AI Vocabulary Quiz</h1>
                    </div>
                </div>

                <div className="p-8">
                    {isLoading ? (
                        <div className="flex flex-col items-center py-12 gap-4">
                            <Loader2 size={48} className="animate-spin text-primary-500" />
                            <p className="text-slate-500 animate-pulse font-medium">Generating a fresh quiz for you...</p>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12">
                            <div className="text-red-500 mb-4 flex justify-center"><XCircle size={48} /></div>
                            <p className="text-slate-800 font-bold text-lg mb-6">{error}</p>
                            <button
                                onClick={generateNewQuiz}
                                className="bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700 transition"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : quiz && (
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <span className="text-sm font-bold text-primary-600 uppercase tracking-widest">Question</span>
                                <h2 className="text-2xl font-bold text-slate-800 leading-tight">{quiz.question}</h2>
                            </div>

                            <div className="grid grid-cols-1 gap-3">
                                {quiz.options.map((option, idx) => {
                                    const isSelected = selectedOption === option;
                                    const isRight = isCorrect !== null && option === quiz.answer;
                                    const isWrong = isCorrect !== null && isSelected && !isCorrect;

                                    return (
                                        <button
                                            key={idx}
                                            disabled={!!selectedOption}
                                            onClick={() => handleOptionSelect(option)}
                                            className={`
                                                w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium
                                                ${!selectedOption ? 'border-slate-100 hover:border-primary-500 hover:bg-primary-50' : ''}
                                                ${isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
                                                ${isRight ? 'bg-green-50 border-green-500 text-green-700' : ''}
                                                ${isWrong ? 'bg-red-50 border-red-500 text-red-700' : ''}
                                                ${selectedOption && !isRight && !isWrong ? 'opacity-50 border-slate-100' : ''}
                                            `}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span>{option}</span>
                                                {isRight && <CheckCircle2 size={20} className="text-green-500" />}
                                                {isWrong && <XCircle size={20} className="text-red-500" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence>
                                {isCorrect !== null && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="pt-6 border-t border-slate-100 space-y-4"
                                    >
                                        <div className={`p-4 rounded-xl ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                            <p className="font-bold mb-1">{isCorrect ? '✨ Excellent!' : '💡 Keep Learning!'}</p>
                                            <p className="text-sm opacity-90">{quiz.explanation}</p>
                                        </div>
                                        <button
                                            onClick={generateNewQuiz}
                                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition"
                                        >
                                            Next Quiz <ArrowRight size={20} />
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </div>

            <p className="mt-8 text-slate-400 text-sm flex items-center gap-2">
                <Brain size={14} /> Correct answers earn +15 XP
            </p>
        </div>
    );
};
