import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import ReactMarkdown from 'react-markdown';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}

export const AIChatPage = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: 'Hello! I am your AI language tutor. Let\'s practice English or Japanese together! What would you like to talk about?',
            timestamp: new Date().toISOString(),
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: input,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Construct a conversation prompt
            const context = messages.map(m => `${m.role}: ${m.content}`).join('\n');
            const prompt = `You are a helpful language tutor for English and Japanese.
      Context:
      ${context}
      User: ${input}
      Assistant:`;

            const responseText = await aiService.generateResponse(prompt);

            const botMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: responseText,
                timestamp: new Date().toISOString(),
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            const errorMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: 'Sorry, I keep having trouble connecting to the local AI server. Please make sure Ollama is running.',
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-100px)] flex flex-col p-4">
            <div className="bg-white rounded-t-2xl shadow-sm border border-slate-200 p-4 flex items-center gap-3">
                <div className="bg-primary-100 p-2 rounded-full text-primary-600">
                    <Bot size={24} />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-slate-800">AI Tutor Chat</h1>
                    <p className="text-xs text-slate-500">Powered by Local AI (Ollama)</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-4 border-x border-slate-200">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={clsx(
                            "flex gap-3 max-w-[80%]",
                            message.role === 'user' ? "ml-auto flex-row-reverse" : ""
                        )}
                    >
                        <div className={clsx(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                            message.role === 'user' ? "bg-indigo-100 text-indigo-600" : "bg-primary-100 text-primary-600"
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
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                            <Bot size={16} />
                        </div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2 text-slate-500">
                            <Loader2 size={16} className="animate-spin" />
                            <span className="text-sm">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="bg-white rounded-b-2xl shadow-sm border border-slate-200 p-4">
                <form onSubmit={handleSend} className="flex gap-2">
                    <input
                        type="text"
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                        placeholder="Type your message in English or Japanese..."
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
