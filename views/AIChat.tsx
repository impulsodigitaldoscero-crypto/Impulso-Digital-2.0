import React, { useState, useRef, useEffect } from 'react';
import { createHealthChat, sendMessageStream } from '../services/geminiService';
import { Message } from '../types';
import { Button } from '../components/Button';
import { Chat, GenerateContentResponse } from '@google/genai';
import { Send, Bot, User, Loader2, RefreshCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "¡Hola! Soy **TuSalu**, tu asistente personal de salud. ¿Cómo te sientes hoy? Puedes preguntarme sobre síntomas, nutrición o consejos generales de bienestar.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatInstance = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inicializar sesión de chat
    if (!chatInstance.current) {
      chatInstance.current = createHealthChat();
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatInstance.current || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseStream = await sendMessageStream(chatInstance.current, userMessage.content);
      
      const botMessageId = (Date.now() + 1).toString();
      setMessages(prev => [
        ...prev, 
        { 
          id: botMessageId, 
          role: 'model', 
          content: '', 
          timestamp: new Date(), 
          isStreaming: true 
        }
      ]);

      let fullText = '';
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === botMessageId 
                ? { ...msg, content: fullText } 
                : msg
            )
          );
        }
      }
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === botMessageId 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      );

    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
      setMessages(prev => [
        ...prev, 
        { 
          id: Date.now().toString(), 
          role: 'model', 
          content: "Lo siento, tengo problemas para conectarme en este momento. Por favor, inténtalo de nuevo más tarde.", 
          timestamp: new Date() 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] md:h-[calc(100vh-6rem)] max-w-4xl mx-auto border border-border rounded-xl bg-card shadow-sm overflow-hidden animate-in fade-in duration-500">
      {/* Encabezado */}
      <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-tusalu-blue to-tusalu-teal flex items-center justify-center text-white shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">TuSalu IA</h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              En línea • Impulsado por Gemini
            </p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
              setMessages([]);
              chatInstance.current = createHealthChat();
              setMessages([{
                  id: 'welcome-reset',
                  role: 'model',
                  content: "He borrado nuestro historial. ¿Cómo puedo ayudarte ahora?",
                  timestamp: new Date()
              }]);
          }}
          title="Borrar Chat"
        >
            <RefreshCcw className="w-4 h-4" />
        </Button>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-secondary/10">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-gradient-to-tr from-tusalu-blue to-tusalu-teal text-white'
            }`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            
            <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`rounded-2xl px-4 py-3 shadow-sm text-sm leading-relaxed prose prose-sm dark:prose-invert max-w-none ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-none' 
                    : 'bg-card border border-border rounded-tl-none'
                }`}
              >
               {msg.role === 'model' ? (
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
               ) : (
                   msg.content
               )}
               {msg.isStreaming && <span className="inline-block w-2 h-4 ml-1 bg-tusalu-blue animate-pulse"/>}
              </div>
              <span className="text-[10px] text-muted-foreground mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Entrada */}
      <div className="p-4 border-t border-border bg-card">
        <div className="relative flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe tus síntomas o haz una pregunta de salud..."
            className="flex-1 min-h-[50px] max-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
            rows={1}
            disabled={isLoading}
          />
          <Button 
            onClick={handleSend} 
            disabled={!input.trim() || isLoading}
            size="icon"
            className="mb-1 bg-tusalu-blue hover:bg-tusalu-blue-dark"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </Button>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-2">
          TuSalu IA puede cometer errores. Considera verificar la información de salud importante con un profesional.
        </p>
      </div>
    </div>
  );
};