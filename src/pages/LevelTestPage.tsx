import { useState } from 'react';
import { aiService } from '../services/aiService';
import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';
import { Brain, CheckCircle2, XCircle, ArrowRight, Loader2, Award } from 'lucide-react';
import { motion } from 'framer-motion';



interface TestQuestion {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
}

export const LevelTestPage = () => {
    const navigate = useNavigate();
    const { setLevel } = useUserStore();

    // State
    const [step, setStep] = useState<'intro' | 'test' | 'result'>('intro');
    const [targetLang, setTargetLang] = useState<'english' | 'japanese'>('english');
    const [currentQuestion, setCurrentQuestion] = useState<TestQuestion | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [difficulty, setDifficulty] = useState('beginner');

    // Constants
    const MAX_QUESTIONS = 5;

    const startTest = (lang: 'english' | 'japanese') => {
        setTargetLang(lang);
        setStep('test');
        setScore(0);
        setQuestionCount(0);
        setDifficulty('beginner');
        generateQuestion(lang, 'beginner');
    };

    const generateQuestion = async (lang: 'english' | 'japanese', level: string) => {
        setIsLoading(true);
        setCurrentQuestion(null);
        setSelectedOption(null);

        try {
            const responseText = await aiService.generateLevelTest(lang, level);
            // Clean up potentially messy JSON response
            const jsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            const questionData: TestQuestion = JSON.parse(jsonStr);
            setCurrentQuestion(questionData);
        } catch (error) {
            console.error("Level Test Gen Error:", error);
            // Fallback for demo/error purposes
            setCurrentQuestion({
                question: "Error generating question. Please try again.",
                options: ["Retry"],
                answer: "Retry",
                explanation: "Connection to AI failed."
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnswer = (option: string) => {
        if (!currentQuestion || selectedOption) return;

        setSelectedOption(option);
        const isCorrect = option === currentQuestion.answer;

        if (isCorrect) {
            setScore(prev => prev + 1);
            // Increase difficulty if consecutively correct (simple logic)
            if (score > 1) setDifficulty('intermediate');
            if (score > 3) setDifficulty('advanced');
        }

        // Wait a moment then go next or finish
        setTimeout(() => {
            if (questionCount + 1 >= MAX_QUESTIONS) {
                finishTest();
            } else {
                setQuestionCount(prev => prev + 1);
                generateQuestion(targetLang, difficulty);
            }
        }, 2000);
    };

    const finishTest = () => {
        setStep('result');
        // Calculate final level based on score
        let finalLevel = 'Beginner';
        if (score >= 4) finalLevel = 'Advanced';
        else if (score >= 2) finalLevel = 'Intermediate';

        setLevel(targetLang, finalLevel);
    };

    // --- Render Views ---

    if (step === 'intro') {
        return (
            <div className="max-w-4xl mx-auto p-6 min-h-[80vh] flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-3xl inline-block shadow-lg text-white mb-4">
                        <Brain size={64} />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900">AI 레벨 테스트</h1>
                    <p className="text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
                        AI가 당신의 실력을 진단하고<br />
                        <span className="text-indigo-600 font-bold">딱 맞는 학습 커리큘럼</span>을 만들어 드립니다.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                        <button
                            onClick={() => startTest('english')}
                            className="group bg-white border-2 border-indigo-100 p-8 rounded-3xl hover:border-indigo-500 hover:shadow-xl transition-all"
                        >
                            <span className="text-4xl mb-4 block">🇺🇸</span>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">영어 테스트</h3>
                            <p className="text-slate-500">English Level Test</p>
                        </button>

                        <button
                            onClick={() => startTest('japanese')}
                            className="group bg-white border-2 border-rose-100 p-8 rounded-3xl hover:border-rose-500 hover:shadow-xl transition-all"
                        >
                            <span className="text-4xl mb-4 block">🇯🇵</span>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">일본어 테스트</h3>
                            <p className="text-slate-500">Japanese Level Test</p>
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (step === 'test') {
        return (
            <div className="max-w-2xl mx-auto p-6 min-h-[80vh] flex flex-col justify-center">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-sm font-bold text-slate-400 mb-2">
                        <span>Question {questionCount + 1} / {MAX_QUESTIONS}</span>
                        <span>{targetLang === 'english' ? 'English' : 'Japanese'} Test</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-indigo-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${((questionCount + 1) / MAX_QUESTIONS) * 100}%` }}
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="text-center py-20 space-y-4">
                        <Loader2 size={48} className="animate-spin text-indigo-500 mx-auto" />
                        <p className="text-slate-500 font-medium animate-pulse">AI가 문제를 생성하고 있습니다...</p>
                    </div>
                ) : currentQuestion ? (
                    <motion.div
                        key={questionCount}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <h2 className="text-2xl font-bold text-slate-800 leading-snug">
                            {currentQuestion.question}
                        </h2>

                        <div className="grid gap-3">
                            {currentQuestion.options.map((option, idx) => {
                                const isSelected = selectedOption === option;
                                const isCorrect = option === currentQuestion.answer;
                                let buttonClass = "w-full text-left p-5 rounded-2xl border-2 font-medium transition-all text-lg ";

                                if (selectedOption) {
                                    if (isSelected && isCorrect) buttonClass += "bg-green-50 border-green-500 text-green-700";
                                    else if (isSelected && !isCorrect) buttonClass += "bg-red-50 border-red-500 text-red-700";
                                    else if (isCorrect) buttonClass += "bg-green-50 border-green-500 text-green-700 opacity-50";
                                    else buttonClass += "border-slate-100 opacity-40";
                                } else {
                                    buttonClass += "border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 text-slate-700";
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleAnswer(option)}
                                        disabled={!!selectedOption}
                                        className={buttonClass}
                                    >
                                        <div className="flex items-center justify-between">
                                            {option}
                                            {selectedOption && isCorrect && <CheckCircle2 className="text-green-600" />}
                                            {selectedOption && isSelected && !isCorrect && <XCircle className="text-red-600" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {selectedOption && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-600 text-sm"
                            >
                                💡 <strong>해설:</strong> {currentQuestion.explanation}
                            </motion.div>
                        )}
                    </motion.div>
                ) : (
                    <div className="text-center text-red-500">Error loading question.</div>
                )}
            </div>
        );
    }

    if (step === 'result') {
        const finalLevel = score >= 4 ? 'Advanced' : score >= 2 ? 'Intermediate' : 'Beginner';

        return (
            <div className="max-w-xl mx-auto p-6 min-h-[80vh] flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-8"
                >
                    <div className="inline-block p-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full text-white shadow-2xl mb-4">
                        <Award size={80} />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        {targetLang === 'english' ? 'English' : 'Japanese'} Level Test 완료!
                    </h1>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                        <p className="text-slate-500 mb-2">당신의 레벨은</p>
                        <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
                            {finalLevel}
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            {finalLevel === 'Beginner' && "기초가 탄탄하시네요! 이제 실전 표현을 익혀볼까요?"}
                            {finalLevel === 'Intermediate' && "훌륭합니다! 더 자연스러운 표현을 익혀보세요."}
                            {finalLevel === 'Advanced' && "원어민 수준이시네요! 고급 어휘에 도전해 보세요."}
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                    >
                        학습 시작하기 <ArrowRight />
                    </button>
                </motion.div>
            </div>
        );
    }

    return null;
};
