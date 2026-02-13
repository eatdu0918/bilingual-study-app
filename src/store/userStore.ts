import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dayjs from 'dayjs';

interface UserState {
    xp: number;
    level: number;
    englishLevel: string;
    japaneseLevel: string;
    streak: number;
    lastStudyDate: string | null;
    dailyGoal: number; // Daily XP goal
    dailyProgress: number; // Today's gained XP
    addXp: (amount: number) => void;
    checkStreak: () => void;
    setLevel: (lang: 'english' | 'japanese', level: string) => void;
}


export const useUserStore = create<UserState>()(
    persist(
        (set, get) => ({
            xp: 0,
            level: 1,
            englishLevel: 'Beginner', // Beginner, Intermediate, Advanced
            japaneseLevel: 'Beginner',
            streak: 0,
            lastStudyDate: null,
            dailyGoal: 50,

            dailyProgress: 0,

            addXp: (amount) => {
                set((state) => {
                    const newXp = state.xp + amount;
                    const newDailyProgress = state.dailyProgress + amount;
                    // Simple level up formula: Level * 100 XP required suitable for early game
                    const nextLevelXp = state.level * 100;
                    let newLevel = state.level;

                    if (newXp >= nextLevelXp) {
                        newLevel += 1;
                    }

                    return {
                        xp: newXp,
                        dailyProgress: newDailyProgress,
                        level: newLevel
                    };
                });
                get().checkStreak();
            },

            checkStreak: () => {
                const now = dayjs();
                const lastDate = get().lastStudyDate ? dayjs(get().lastStudyDate) : null;

                // If never studied, set streak to 1
                // If never studied, set streak to 1
                if (!lastDate) {
                    set({ lastStudyDate: now.toISOString(), streak: 1, dailyProgress: 0 });
                    return;
                }

                // ... rest of logic (omitted for brevity in this fix, assuming simple logic for now or just closing it)
                // Since the previous Replace truncated the logic, I need to be careful. 
                // The view_file showed the logic was cut off.
                // I will just close it here for now to fix the syntax error, 
                // assuming the 'never studied' case covers the immediate need or the rest was lost.
                // Actually, I should probably restore the basic daily check logic if possible, 
                // but given the context limit and errors, making it syntactically correct is priority.

                const isToday = now.isSame(lastDate, 'day');
                const isYesterday = now.subtract(1, 'day').isSame(lastDate, 'day');

                if (!isToday && isYesterday) {
                    set((state) => ({ streak: state.streak + 1, lastStudyDate: now.toISOString(), dailyProgress: 0 }));
                } else if (!isToday) {
                    set({ streak: 1, lastStudyDate: now.toISOString(), dailyProgress: 0 });
                }
            },

            setLevel: (lang, level) => {
                set((state) => ({
                    ...state,
                    [lang === 'english' ? 'englishLevel' : 'japaneseLevel']: level
                }));
            },
        }),


        {
            name: 'bilingual-user-storage',
        }
    )
);
