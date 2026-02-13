import { useState, useEffect } from 'react';
import { useVocabStore, VocabularyItem } from '../store/vocabStore';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Check, X, RotateCw } from 'lucide-react';

import dayjs from 'dayjs';

export const FlashcardPage = () => {
    const { vocabList, updateVocab } = useVocabStore();
    const [sessionDeck, setSessionDeck] = useState<VocabularyItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionComplete, setSessionComplete] = useState(false);

    useEffect(() => {
        // SRS Logic: Filter words due for review or new words
        const now = dayjs();
        const dueWords = vocabList.filter(item =>
            dayjs(item.nextReviewDate).isBefore(now) || item.reviewCount === 0
        ).sort((a, b) => dayjs(a.nextReviewDate).unix() - dayjs(b.nextReviewDate).unix());

        setSessionDeck(dueWords.slice(0, 10)); // Limit session to 10 words
    }, [vocabList]);

    const handleNext = (remembered: boolean) => {
        const currentCard = sessionDeck[currentIndex];

        // Simple SRS Algorithm
        let nextReview;
        let newStreak = currentCard.streak;

        if (remembered) {
            newStreak += 1;
            const daysToAdd = Math.pow(2, newStreak); // Exponential backoff: 2, 4, 8, 16...
            nextReview = dayjs().add(daysToAdd, 'day').toISOString();
        } else {
            newStreak = 0; // Reset streak on fail
            nextReview = dayjs().add(10, 'minute').toISOString(); // Review again soon
        }

        updateVocab(currentCard.id, {
            streak: newStreak,
            nextReviewDate: nextReview,
            reviewCount: currentCard.reviewCount + 1
        });

        if (currentIndex < sessionDeck.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
        } else {
            setSessionComplete(true);
        }
    };

    if (sessionDeck.length === 0 && !sessionComplete) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh]">
                <div className="bg-green-100 p-6 rounded-full mb-6">
                    <Check size={48} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">All Caught Up!</h2>
                <p className="text-slate-600">No cards due for review right now. Great job!</p>
            </div>
        );
    }

    if (sessionComplete) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh]">
                <div className="bg-blue-100 p-6 rounded-full mb-6">
                    <RefreshCw size={48} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Session Complete!</h2>
                <p className="text-slate-600 mb-8">You've reviewed {sessionDeck.length} words.</p>
                <button
                    onClick={() => window.history.back()}
                    className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition"
                >
                    Back to Study Menu
                </button>
            </div>
        );
    }

    const currentCard = sessionDeck[currentIndex];

    return (
        <div className="max-w-xl mx-auto p-6 h-[calc(100vh-80px)] flex flex-col justify-center">
            <div className="mb-6 flex justify-between items-center text-slate-500 font-medium">
                <span>Session Progress</span>
                <span>{currentIndex + 1} / {sessionDeck.length}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 rounded-full h-2 mb-8">
                <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / sessionDeck.length) * 100}%` }}
                />
            </div>

            <div className="relative h-96 w-full perspective-1000 group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <motion.div
                    className="relative w-full h-full preserve-3d transition-all duration-500"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {/* Front */}
                    <div className="absolute inset-0 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 border border-slate-100 backface-hidden">
                        <span className="text-sm uppercase tracking-widest text-slate-400 mb-4 font-bold">English</span>
                        <h2 className="text-4xl font-bold text-slate-800 text-center">{currentCard.english}</h2>

                        <div className="absolute bottom-6 text-slate-400 flex items-center gap-2 text-sm font-medium">
                            <RotateCw size={16} /> Tap to flip
                        </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 bg-slate-900 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 border border-slate-800 backface-hidden" style={{ transform: "rotateY(180deg)" }}>
                        <div className="space-y-8 text-center">
                            <div>
                                <span className="text-xs uppercase tracking-widest text-slate-400 mb-1 block">Japanese</span>
                                <h2 className="text-3xl font-bold text-white font-jp">{currentCard.japanese}</h2>
                            </div>
                            <div>
                                <span className="text-xs uppercase tracking-widest text-slate-400 mb-1 block">Meaning</span>
                                <h2 className="text-2xl font-bold text-slate-200">{currentCard.korean}</h2>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {isFlipped && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex gap-4 mt-8"
                    >
                        <button
                            onClick={(e) => { e.stopPropagation(); handleNext(false); }}
                            className="flex-1 flex items-center justify-center gap-2 bg-red-100 text-red-700 py-4 rounded-xl font-bold hover:bg-red-200 transition-colors"
                        >
                            <X size={20} /> Hard
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleNext(true); }}
                            className="flex-1 flex items-center justify-center gap-2 bg-green-100 text-green-700 py-4 rounded-xl font-bold hover:bg-green-200 transition-colors"
                        >
                            <Check size={20} /> Easy
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
