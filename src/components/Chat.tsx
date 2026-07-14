import { useState, useRef, useEffect } from 'react';

export const Chat = () => {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    console.log('handleSend called', { input, isLoading });
    if (!input || isLoading) return;
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: newMessages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }))
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      setMessages([...newMessages, { role: 'model', text: data.response }]);
    } catch (error: any) {
      setMessages([...newMessages, { role: 'model', text: `Ошибка: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col relative">
      <header className="h-20 flex items-center justify-between px-10 border-b border-[#E6E0D5] bg-[#F5F2ED]/80 backdrop-blur-md">
        <h2 className="font-serif italic text-xl">Ваш кофейный гид <span className="text-xs font-sans not-italic font-normal opacity-40 ml-2">Gemini 3.5 Flash</span></h2>
      </header>

      <div className="flex-1 p-10 overflow-hidden flex flex-col">
        <div className="flex-1 space-y-6 overflow-y-auto pr-4 scrollbar-hide">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-5 rounded-3xl ${m.role === 'user' 
                ? 'bg-[#3D2B1F] text-white rounded-tr-none shadow-md' 
                : 'bg-white shadow-sm border border-[#E6E0D5] rounded-tl-none'}`}>
                <p className="text-sm leading-relaxed">{m.text}</p>
                {m.role !== 'user' && <p className="text-xs text-[#8C7B6C] italic mt-3">Ваш AI-ассистент</p>}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="mt-6 relative">
          <input 
            className="w-full bg-white border border-[#E6E0D5] rounded-2xl py-4 px-6 pr-24 text-sm focus:outline-none focus:ring-2 focus:ring-[#A67B5B] shadow-sm"
            placeholder="Напишите ваш вопрос о кофе..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <button 
            className={`absolute z-10 right-2 top-2 bottom-2 px-6 bg-[#A67B5B] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#8C6445]'}`}
            onClick={handleSend}
            disabled={isLoading}
          >
            {isLoading ? '...' : 'Отправить'}
          </button>
        </div>
      </div>
    </main>
  );
};
