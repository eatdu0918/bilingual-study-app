import { useUserStore } from '../store/userStore';
import { useVocabStore } from '../store/vocabStore';
import { RankBadge } from '../components/RankBadge';
import { Flame, Target, Book, Brain, MessageSquare, ArrowRight, Star, Sparkles, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
    const { level, streak, dailyProgress, dailyGoal, xp } = useUserStore();
    const { vocabList } = useVocabStore();

    const progressPercent = Math.min((dailyProgress / dailyGoal) * 100, 100);
    const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';

    // 0. Onboarding: Level Test for New Users (Level 1)
    if (level === 1) {
        return (
            <div className="p-6 max-w-4xl mx-auto space-y-8 h-full flex flex-col justify-center min-h-[80vh]">
                <div className="text-center space-y-4">
                    <div className="inline-block p-4 bg-indigo-100 rounded-full text-indigo-600 mb-4 animate-bounce">
                        <Target size={48} />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900">Welcome to Bilingual Study!</h1>
                    <p className="text-xl text-slate-500 max-w-lg mx-auto">
                        Before we start, let's check your English and Japanese levels to create a personalized plan.
                    </p>
                </div>

                <div className="flex justify-center">
                    <Link to="/level-test" className="group">
                        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-10 hover:border-indigo-500 hover:shadow-2xl transition-all text-center max-w-md">
                            <Brain size={64} className="mx-auto text-indigo-500 mb-6" />
                            <h3 className="text-3xl font-bold text-slate-900 mb-4">Start Level Test</h3>
                            <p className="text-slate-500 mb-8 text-lg">
                                Take a quick AI-powered test to determine your proficiency in English and Japanese.
                            </p>
                            <span className="inline-flex items-center gap-2 bg-indigo-600 text-white px-10 py-4 rounded-full font-bold text-lg group-hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                                Start Now <ArrowRight />
                            </span>
                        </div>
                    </Link>
                </div>

                <div className="text-center text-slate-400 text-sm">
                    This will only take about 3 minutes.
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-10">

            {/* 1. Hero / Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 pb-6 border-b border-slate-100">
                <div>
                    <div className="flex items-center gap-2 text-slate-500 font-medium mb-1">
                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                            <Flame size={12} fill="currentColor" /> {streak} Day Streak
                        </span>
                        <span>•</span>
                        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">{greeting}, Learner!</h1>
                    <p className="text-slate-500 text-lg">You're making great progress. Let's keep it up!</p>
                </div>

                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <div className="text-right">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Level</p>
                        <p className="text-xl font-bold text-primary-600">Level {level}</p>
                        <p className="text-xs text-slate-500">{xp} Total XP</p>
                    </div>
                    <RankBadge level={level} size="lg" />
                </div>
            </div>


            {/* 2. Today's Goals (Priority) */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                    <Target size={200} />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                            <Target className="text-primary-400" /> Daily Goal
                        </h2>
                        <p className="text-slate-300 mb-6 max-w-md">
                            Earn <span className="text-white font-bold">{dailyGoal} XP</span> today to maintain your streak.
                            You've earned <span className="text-primary-400 font-bold">{dailyProgress} XP</span> so far.
                        </p>

                        <div className="w-full bg-slate-700/50 rounded-full h-4 mb-2 backdrop-blur-sm">
                            <div
                                className="bg-gradient-to-r from-primary-500 to-indigo-500 h-4 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                        <div className="text-right text-sm font-medium text-slate-400">
                            {Math.round(progressPercent)}% Complete
                        </div>

                        {/* Daily Quest Entry */}
                        <div className="mt-8 pt-6 border-t border-white/10">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <Sparkles className="text-yellow-400" size={20} /> Today's Quest
                            </h3>
                            <Link to="/daily-quest">
                                <div className="bg-white/10 hover:bg-white/20 transition-all p-4 rounded-xl border border-white/10 flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-indigo-500/20 p-3 rounded-lg text-indigo-300">
                                            <Book size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg">Daily Adventure</p>
                                            <p className="text-slate-400 text-sm">Learn new words & practice conversation</p>
                                        </div>
                                    </div>
                                    <div className="bg-indigo-600 px-4 py-2 rounded-full font-bold text-sm group-hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/30">
                                        Start Now
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 min-w-[300px] border border-white/10 hidden md:block">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Sparkles size={18} className="text-yellow-400" /> Recommended Tasks
                        </h3>
                        <div className="space-y-3">
                            <Link to="/study/quiz" className="flex items-center justify-between bg-black/20 p-3 rounded-lg hover:bg-black/30 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="bg-purple-500/20 p-2 rounded-lg text-purple-300">
                                        <Brain size={16} />
                                    </div>
                                    <div className="text-sm">
                                        <p className="font-bold">Daily Quiz</p>
                                        <p className="text-xs text-slate-400">+15 XP Reward</p>
                                    </div>
                                </div>
                                <ArrowRight size={16} className="text-slate-500 group-hover:text-white transition-colors" />
                            </Link>

                            <Link to="/study/flashcards" className="flex items-center justify-between bg-black/20 p-3 rounded-lg hover:bg-black/30 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-500/20 p-2 rounded-lg text-blue-300">
                                        <RefreshCw size={16} />
                                    </div>
                                    <div className="text-sm">
                                        <p className="font-bold">Review Words</p>
                                        <p className="text-xs text-slate-400">{vocabList.length} words saved</p>
                                    </div>
                                </div>
                                <ArrowRight size={16} className="text-slate-500 group-hover:text-white transition-colors" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Learning Modules (Quick Access) */}
            <div>
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Star className="text-yellow-500" fill="currentColor" /> Jump Back In
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Roleplay Card (Featured) */}
                    <Link to="/study/roleplay" className="group col-span-1 md:col-span-1">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 h-full hover:border-emerald-300 hover:shadow-lg transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <MessageSquare size={100} />
                            </div>
                            <div className="bg-emerald-100 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                                <MessageSquare size={24} />
                            </div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">AI Roleplay</h4>
                            <p className="text-slate-500 text-sm mb-4">Practice real-life conversations with an AI tutor.</p>
                            <span className="text-emerald-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                                Start Talking <ArrowRight size={16} />
                            </span>
                        </div>
                    </Link>

                    {/* Vocabulary Card */}
                    <Link to="/vocabulary" className="group col-span-1 md:col-span-1">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 h-full hover:border-indigo-300 hover:shadow-lg transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Book size={100} />
                            </div>
                            <div className="bg-indigo-100 w-12 h-12 rounded-2xl flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                                <Book size={24} />
                            </div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">Vocabulary</h4>
                            <p className="text-slate-500 text-sm mb-4">Manage your personal word collection.</p>
                            <span className="text-indigo-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                                View List <ArrowRight size={16} />
                            </span>
                        </div>
                    </Link>

                    {/* Quiz Card */}
                    <Link to="/study/quiz" className="group col-span-1 md:col-span-1">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 h-full hover:border-purple-300 hover:shadow-lg transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Brain size={100} />
                            </div>
                            <div className="bg-purple-100 w-12 h-12 rounded-2xl flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                                <Brain size={24} />
                            </div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">AI Quiz</h4>
                            <p className="text-slate-500 text-sm mb-4">Test your knowledge and earn XP rewards.</p>
                            <span className="text-purple-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                                Take Quiz <ArrowRight size={16} />
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};
