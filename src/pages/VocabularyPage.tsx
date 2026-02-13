import { useState } from 'react';
import { useVocabStore } from '../store/vocabStore';
import { VocabForm } from '../components/VocabForm';
import { Search, Trash2, Volume2 } from 'lucide-react';
import clsx from 'clsx';

export const VocabularyPage = () => {
    const { vocabList, removeVocab } = useVocabStore();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredList = vocabList.filter(item =>
        item.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.japanese.includes(searchTerm) ||
        item.korean.includes(searchTerm)
    );

    const speak = (text: string, lang: 'en-US' | 'ja-JP') => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Vocabulary</h1>
                    <p className="text-slate-500 mt-1">Manage your word collection across languages</p>
                </div>

                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search words..."
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {vocabList.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                    <p className="text-slate-500 text-lg">No words added yet. Start by adding your first word!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredList.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100 group relative">
                            <div className="flex justify-between items-start mb-4">
                                <span className={clsx(
                                    "px-3 py-1 rounded-full text-xs font-medium",
                                    item.category === 'General' ? "bg-slate-100 text-slate-600" :
                                        item.category === 'Travel' ? "bg-emerald-100 text-emerald-600" :
                                            item.category === 'Business' ? "bg-blue-100 text-blue-600" :
                                                "bg-purple-100 text-purple-600"
                                )}>
                                    {item.category}
                                </span>
                                <button
                                    onClick={() => removeVocab(item.id)}
                                    className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">English</p>
                                        <p className="text-xl font-bold text-slate-800">{item.english}</p>
                                    </div>
                                    <button onClick={() => speak(item.english, 'en-US')} className="text-primary-400 hover:text-primary-600 p-2 rounded-full hover:bg-primary-50 transition-colors">
                                        <Volume2 size={20} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                                    <div>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Japanese</p>
                                        <p className="text-xl font-bold text-slate-800 font-jp">{item.japanese}</p>
                                    </div>
                                    <button onClick={() => speak(item.japanese, 'ja-JP')} className="text-primary-400 hover:text-primary-600 p-2 rounded-full hover:bg-primary-50 transition-colors">
                                        <Volume2 size={20} />
                                    </button>
                                </div>

                                <div className="pt-3 border-t border-slate-50">
                                    <p className="text-slate-600 font-medium">{item.korean}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <VocabForm />
        </div>
    );
};
