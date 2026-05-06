"use client";
import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([
    { role: 'bot', text: 'مرحباً! أنا مساعدك الذكي في المطبخ. كيف يمكنني مساعدتك اليوم؟ 👩‍🍳' }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'bot', text: "عذراً، حدث خطأ في الشبكة. تأكد أن الخادم الخلفي يعمل." }]);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {isOpen && (
        <div className="bg-white w-80 h-96 rounded-2xl shadow-2xl mb-4 flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-4">
          <div className="bg-[var(--color-primary)] text-white p-4 flex justify-between items-center">
            <h3 className="font-bold">المساعد الذكي 👩‍🍳</h3>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✖</button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`max-w-[85%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-[var(--color-primary)] text-white self-end rounded-bl-none' : 'bg-white text-gray-800 border border-gray-100 self-start rounded-br-none'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-white text-gray-400 border border-gray-100 p-3 rounded-xl self-start rounded-br-none text-sm animate-pulse">
                يكتب...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="اكتب رسالتك..." 
              className="flex-1 bg-gray-100 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-sm"
            />
            <button onClick={sendMessage} disabled={isLoading} className="bg-[var(--color-primary)] text-white px-3 py-2 rounded-lg hover:opacity-90 disabled:opacity-50 text-sm font-bold">
              إرسال
            </button>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[var(--color-accent)] text-white rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center text-2xl"
      >
        💬
      </button>
    </div>
  );
}
