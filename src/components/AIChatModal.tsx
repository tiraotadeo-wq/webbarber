import React, { useState, useEffect, useRef } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { processUserMessage } from '../lib/ai/geminiClient';
import { db } from '../lib/database/db';
import { X, Send, Bot, Sparkles, User, Volume2, VolumeX, Mic, MicOff, CheckCircle2, ChevronRight, PhoneCall, RefreshCw, Calendar } from 'lucide-react';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOpenBookingWithDetails?: (serviceId?: string, profId?: string) => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user' | 'system';
  text: string;
  timestamp: string;
  tool_calls?: any[];
  appointment_preview?: any;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({
  isOpen,
  onClose,
  lang,
  onOpenBookingWithDetails
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = lang === 'es'
        ? `¡Hola! Soy el Asistente Digital y Concierge de **El o Ella Estetica Unidex** en Richmond, VA.\n\nPuedo informarte sobre precios de cortes, verificar la disponibilidad en tiempo real de Gustavo, Yari, Carlos y Elena, agendar tu cita, o responder tus dudas sobre nuestra ubicación en 4705 Walmsley Blvd.\n\n¿En qué puedo ayudarte hoy?`
        : `Hello! I am the AI Concierge and Digital Receptionist for **El o Ella Estetica Unidex** in Richmond, VA.\n\nI can provide exact service pricing, check real-time availability for Gustavo, Yari, Carlos, and Elena, book your chair, or give you directions to 4705 Walmsley Blvd.\n\nHow may I assist you today?`;

      setMessages([
        {
          id: 'msg-welcome',
          sender: 'ai',
          text: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [isOpen, lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const quickPrompts = lang === 'es'
    ? [
        '¿Cuánto cuesta un Fade + Barba?',
        '¿Tienen disponibilidad mañana para Gustavo?',
        '¿Dónde están ubicados en Richmond?',
        'Reservar Corte Maestro para hoy',
        '¿Qué promociones tienen activas?',
        'Hablar con un recepcionista humano'
      ]
    : [
        'What is the price of Skin Fade + Beard?',
        'Check availability for Gustavo tomorrow',
        'Where are you located in Richmond?',
        'Book Master Haircut today',
        'What active coupons or promos are available?',
        'Transfer me to human front desk'
      ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const result = await processUserMessage(query, 'conv-active-session', {
        name: 'Richmond Client',
        phone: '(804) 555-0192'
      });

      const aiMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: result.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        tool_calls: result.tool_calls,
        appointment_preview: result.appointment_preview
      };

      setMessages(prev => [...prev, aiMsg]);

      // Voice speech synthesis if enabled
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(result.text.replace(/[*#]/g, ''));
        utterance.lang = lang === 'es' ? 'es-US' : 'en-US';
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#0f0f0f] border border-gold-400/30 rounded-3xl shadow-2xl flex flex-col h-[85vh] max-h-[750px] overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#141414] border-b border-[#222] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl gold-gradient flex items-center justify-center text-black shadow-lg shadow-gold-400/20">
              <Bot className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">
                  {t.ai.title}
                </h3>
                <span className="flex items-center gap-1 text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live & Connected
                </span>
              </div>
              <p className="text-[11px] text-neutral-400">
                {lang === 'es' ? 'El o Ella Estetica Unidex · Atención 24/7' : 'Powered by Real Salon Tools & Database'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`p-2.5 rounded-xl border transition ${voiceEnabled ? 'bg-gold-400/20 border-gold-400 text-gold-400' : 'bg-[#1c1c1c] border-[#2c2c2c] text-neutral-400 hover:text-white'}`}
              title={voiceEnabled ? 'Disable Voice Playback' : 'Enable Voice Playback'}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-[#1c1c1c] hover:bg-[#2c2c2c] text-neutral-400 hover:text-white border border-[#2c2c2c] transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#0a0a0a]">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-end gap-2 max-w-[88%] sm:max-w-[80%]">
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-xl bg-gold-400/15 border border-gold-400/30 flex items-center justify-center text-gold-400 flex-shrink-0 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gold-400 text-black font-semibold rounded-br-none shadow-md'
                      : 'bg-[#151515] border border-[#262626] text-neutral-200 rounded-bl-none shadow-xl'
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {msg.text}
                  </div>

                  {/* Tool Calls Inspector Badge */}
                  {msg.tool_calls && msg.tool_calls.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-[#262626] space-y-1.5">
                      {msg.tool_calls.map((tool, idx) => (
                        <div key={idx} className="text-[10px] bg-black/50 border border-gold-400/20 px-2.5 py-1.5 rounded-lg text-gold-300 font-mono flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Tool: {tool.name}()</span>
                          </span>
                          <span className="text-neutral-400">Success</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inline Booked Appointment Card */}
                  {msg.appointment_preview && (
                    <div className="mt-3 p-3 bg-black/70 border border-gold-400/40 rounded-xl space-y-1.5 text-xs text-neutral-300">
                      <div className="flex justify-between font-bold text-white">
                        <span>{msg.appointment_preview.service_name}</span>
                        <span className="text-gold-400">${msg.appointment_preview.total_amount}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        With {msg.appointment_preview.professional_name} • {msg.appointment_preview.start_time.split('T')[0]}
                      </p>
                      <div className="pt-2 flex gap-2">
                        <button
                          onClick={() => { onClose(); onOpenBookingWithDetails?.(); }}
                          className="flex-1 py-1.5 bg-gold-400 text-black font-bold text-[11px] rounded-lg text-center"
                        >
                          View in Booking System
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <span className="text-[10px] text-neutral-500 px-2 mt-1 font-mono">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-neutral-400 text-xs py-2 animate-pulse">
              <div className="w-6 h-6 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <span>{t.ai.thinking}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions Chips */}
        <div className="px-4 py-2 bg-[#121212] border-t border-[#1c1c1c] overflow-x-auto flex items-center gap-2 scrollbar-none">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-gold-400 hover:text-black border border-[#2a2a2a] text-neutral-300 rounded-full text-[11px] font-medium whitespace-nowrap transition"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#141414] border-t border-[#222] flex items-center gap-3">
          <input
            type="text"
            placeholder={t.ai.input_placeholder}
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-xs sm:text-sm focus:border-gold-400 focus:outline-none"
          />

          <button
            disabled={!inputText.trim()}
            onClick={() => handleSendMessage()}
            className="p-3 gold-gradient text-black font-bold rounded-xl shadow-lg shadow-gold-400/20 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition"
          >
            <Send className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
