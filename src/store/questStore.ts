import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dayjs from 'dayjs';

export interface DailyQuestWord {
    word: string;
    meaning: string;
    exampleSentence: string;
    exampleTranslation: string;
}

export interface ReadingPassage {
    title: string;
    content: string;
    translation: string;
}

export interface DialogueLine {
    speaker: 'A' | 'B';
    text: string;
    translation: string;
}

export interface DailyQuest {
    date: string; // YYYY-MM-DD
    words: DailyQuestWord[];
    reading: ReadingPassage | null;
    dialogue: DialogueLine[] | null;
    status: 'not_started' | 'loading' | 'generated' | 'learning_words' | 'reading' | 'roleplay' | 'quiz' | 'completed';
    quizScore?: number;
}

interface QuestState {
    currentQuest: DailyQuest | null;

    // Actions
    startGeneration: () => void;
    setGeneratedQuest: (words: DailyQuestWord[], reading: ReadingPassage, dialogue: DialogueLine[]) => void;
    updateStatus: (status: DailyQuest['status']) => void;
    completeQuest: (score: number) => void;
    resetQuest: () => void; // For testing or manual reset
    checkDailyReset: () => void; // Checks if a new day has started and resets if needed
}

export const useQuestStore = create<QuestState>()(
    persist(
        (set, get) => ({
            currentQuest: null,

            startGeneration: () => {
                const today = dayjs().format('YYYY-MM-DD');
                set({
                    currentQuest: {
                        date: today,
                        words: [],
                        reading: null,
                        dialogue: null,
                        status: 'loading',
                    },
                });
            },

            setGeneratedQuest: (words, reading, dialogue) => {
                const current = get().currentQuest;
                if (!current) return;

                set({
                    currentQuest: {
                        ...current,
                        words,
                        reading,
                        dialogue,
                        status: 'generated',
                    },
                });
            },

            updateStatus: (status) => {
                const current = get().currentQuest;
                if (!current) return;
                set({
                    currentQuest: {
                        ...current,
                        status
                    }
                });
            },

            completeQuest: (score) => {
                const current = get().currentQuest;
                if (!current) return;
                set({
                    currentQuest: {
                        ...current,
                        status: 'completed',
                        quizScore: score
                    }
                });
            },

            resetQuest: () => set({ currentQuest: null }),

            checkDailyReset: () => {
                const current = get().currentQuest;
                const today = dayjs().format('YYYY-MM-DD');

                if (current && current.date !== today) {
                    // New day, reset quest
                    set({ currentQuest: null });
                }
            }
        }),
        {
            name: 'bilingual-quest-storage',
        }
    )
);
