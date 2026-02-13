import React, { useState } from 'react';
import { useVocabStore } from '../store/vocabStore';
import { Plus, X } from 'lucide-react';

export const VocabForm = () => {
    const addVocab = useVocabStore((state) => state.addVocab);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        english: '',
        japanese: '',
        korean: '',
        category: 'General',
        exampleSentence: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.english || !formData.korean) return;

        addVocab(formData);
        setFormData({
            english: '',
            japanese: '',
            korean: '',
            category: 'General',
            exampleSentence: '',
        });
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-all transform hover:scale-105"
            >
                <Plus size={24} />
            </button>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-slate-800">Add New Word</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">English</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            placeholder="Ex: Apple"
                            value={formData.english}
                            onChange={(e) => setFormData({ ...formData, english: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Japanese (Kana/Kanji)</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            placeholder="Ex: りんご"
                            value={formData.japanese}
                            onChange={(e) => setFormData({ ...formData, japanese: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Korean Meaning</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            placeholder="Ex: 사과"
                            value={formData.korean}
                            onChange={(e) => setFormData({ ...formData, korean: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                        <select
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="General">General</option>
                            <option value="Travel">Travel</option>
                            <option value="Business">Business</option>
                            <option value="Daily Life">Daily Life</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors mt-6"
                    >
                        Add Word
                    </button>
                </form>
            </div>
        </div>
    );
};
