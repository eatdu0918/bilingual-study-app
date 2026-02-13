import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dayjs from 'dayjs';

export interface VocabularyItem {
    id: string;
    english: string;
    japanese: string;
    korean: string;
    category: string;
    exampleSentence?: string;
    createdAt: string;
    nextReviewDate: string;
    reviewCount: number;
    streak: number; // For SRS
}

interface VocabStore {
    vocabList: VocabularyItem[];
    addVocab: (vocab: Omit<VocabularyItem, 'id' | 'createdAt' | 'nextReviewDate' | 'reviewCount' | 'streak'>) => void;
    removeVocab: (id: string) => void;
    updateVocab: (id: string, updatedVocab: Partial<VocabularyItem>) => void;
    getVocabById: (id: string) => VocabularyItem | undefined;
}

export const useVocabStore = create<VocabStore>()(
    persist(
        (set, get) => ({
            vocabList: [],
            addVocab: (vocab) => {
                const newItem: VocabularyItem = {
                    ...vocab,
                    id: crypto.randomUUID(),
                    createdAt: dayjs().toISOString(),
                    nextReviewDate: dayjs().toISOString(), // Immediately reviewable
                    reviewCount: 0,
                    streak: 0,
                };
                set((state) => ({ vocabList: [newItem, ...state.vocabList] }));
            },
            removeVocab: (id) => {
                set((state) => ({ vocabList: state.vocabList.filter((item) => item.id !== id) }));
            },
            updateVocab: (id, updatedVocab) => {
                set((state) => ({
                    vocabList: state.vocabList.map((item) =>
                        item.id === id ? { ...item, ...updatedVocab } : item
                    ),
                }));
            },
            getVocabById: (id) => get().vocabList.find((item) => item.id === id),
        }),
        {
            name: 'bilingual-vocab-storage',
        }
    )
);
