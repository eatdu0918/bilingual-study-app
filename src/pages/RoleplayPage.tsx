import { useState, useRef, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { useUserStore } from '../store/userStore';
import { Send, Bot, User, Loader2, MessageSquare, ChevronLeft, MapPin, Utensils, Plane, Hotel } from 'lucide-react';
import clsx from 'clsx';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

interface Scenario {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    prompt: string;
    initialMessage: string;
}

const SCENARIOS: Scenario[] = [
    {
        id: 'restaurant',
        title: 'Ordering in a Restaurant',
        description: 'Practice ordering food and drinks at a local restaurant.',
        icon: <Utensils size={24} />,
        color: 'bg-orange-500',
        prompt: 'You are a waiter at a busy Japanese/English restaurant. The user is a customer. Greet them and help them order. Keep responses concise and natural.',
        initialMessage: 'Welcome! Are you ready to order, or do you need a few more minutes?'
    },
    {
        id: 'airport',
        title: 'Airport Check-in',
        description: 'Practice checking in for your flight and handling luggage.',
        icon: <Plane size={24} />,
        color: 'bg-blue-500',
        prompt: 'You are an airport check-in agent. Help the user check in for their flight to Tokyo. Ask for their passport and ticket.',
        initialMessage: 'Good morning! May I see your passport and flight booking, please?'
    },
    {
        id: 'hotel',
        title: 'Hotel Check-out',
        description: 'Practice checking out of a hotel and handling the bill.',
        icon: <Hotel size={24} />,
        color: 'bg-indigo-500',
        prompt: 'You are a hotel receptionist. The user is checking out. Ask about their stay and process the payment.',
        initialMessage: 'Hello! I hope you enjoyed your stay. Would you like to check out now?'
    },
    {
        id: 'directions',
        title: 'Asking for Directions',
        description: 'Practice asking for and understanding directions in a city.',
        icon: <MapPin size={24} />,
        color: 'bg-emerald-500',
        prompt: 'You are a local resident. The user will ask you for directions to the nearest train station. Explain clearly.',
        initialMessage: 'Excuse me, you look a bit lost. Can I help you find somewhere?'
    }
];

export const RoleplayPage = () => {
    const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { addXp } = useUserStore();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const startRoleplay = (scenario: Scenario) => {
        setSelectedScenario(scenario);
        setMessages([
            {
                id: 'welcome',
                role: 'assistant',
                content: scenario.initialMessage
            }
        ]);
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !selectedScenario) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: input,
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const context = messages.map(m => `${m.role}: ${m.content}`).join('\n');
            const prompt = `${selectedScenario.prompt}\nContext:\n${context}\nUser: ${input}\nAssistant:`;

            const responseText = await aiService.generateResponse(prompt);

            const botMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: responseText,
            };

            setMessages(prev => [...prev, botMessage]);
            addXp(5); // XP per interaction to encourage conversation
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!selectedScenario) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                        <MessageSquare className="text-primary-600" />
                        AI Roleplay Tutor
                    </h1>
                    <p className="text-slate-500 mt-2">Practice real-life conversations in a safe environment.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SCENARIOS.map((scenario) => (
                        <button
                            key={scenario.id}
                            onClick={() => startRoleplay(scenario)}
                            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 text-left hover:shadow-md hover:border-primary-200 transition-all group"
                        >
                            <div className={`${scenario.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 shadow-sm`}>
                                {scenario.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{scenario.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{scenario.description}</p>
                            <div className="mt-4 flex items-center text-primary-600 font-bold text-sm">
                                Start Session <ChevronLeft className="rotate-180 ml-1 group-hover:translate-x-1 transition-transform" size={16} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-100px)] flex flex-col p-4">
            <div className="bg-white rounded-t-2xl shadow-sm border border-slate-200 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setSelectedScenario(null)}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div className={`${selectedScenario.color} p-2 rounded-lg text-white`}>
                        {selectedScenario.icon}
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-800">{selectedScenario.title}</h1>
                        <p className="text-xs text-slate-500">Roleplay Session</p>
                    </div>
                </div>
                <div className="text-xs font-bold bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                    +5 XP per message
                </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-4 border-x border-slate-200">
                <AnimatePresence>
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={clsx(
                                "flex gap-3 max-w-[85%]",
                                message.role === 'user' ? "ml-auto flex-row-reverse" : ""
                            )}
                        >
                            <div className={clsx(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                                message.role === 'user' ? "bg-indigo-600 text-white" : "bg-white text-primary-600 border border-slate-100"
                            )}>
                                {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>

                            <div className={clsx(
                                "p-4 rounded-2xl shadow-sm prose prose-sm max-w-none",
                                message.role === 'user'
                                    ? "bg-indigo-600 text-white rounded-tr-none prose-invert"
                                    : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
                            )}>
                                <ReactMarkdown>{message.content}</ReactMarkdown>
                            </div>
                        </motion.div>
                    ))}
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-3 max-w-[80%]"
                        >
                            <div className="w-8 h-8 rounded-full bg-white text-primary-600 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2 text-slate-500">
                                <Loader2 size={16} className="animate-spin" />
                                <span className="text-sm">Typing...</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>


            <div className="bg-white rounded-b-2xl shadow-sm border border-slate-200 p-4">
                <form onSubmit={handleSend} className="flex gap-2">
                    <input
                        type="text"
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                        placeholder="Respond in English or Japanese..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isLoading || !input.trim()}
                    >
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};
