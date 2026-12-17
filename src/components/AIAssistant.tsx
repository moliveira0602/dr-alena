import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User, MessageSquare, Zap, BarChart3, TrendingUp, ChevronRight, Mic, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/context/AppContext';

const AIAssistant = () => {
  const { clients, appointments, notifications, user } = useApp();
  const isDemo = user?.role === 'demo';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Olá! Eu sou a Dr. Alena, a sua inteligência de gestão clínica. Em que métrica ou processo gostaria de focar hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = '';
      const query = input.toLowerCase();

      const todayCount = appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length;

      if (!isDemo) {
        if (query.includes('clientes') || query.includes('pacientes')) {
          response = `Pacientes registados: ${clients.length}.`;
        } else if (query.includes('agenda') || query.includes('agendamentos')) {
          response = `Registos na agenda: ${appointments.length}. Consultas hoje: ${todayCount}.`;
        } else if (query.includes('notificações') || query.includes('alertas')) {
          response = `Alertas por ler: ${notifications.filter(n => !n.read).length}.`;
        } else {
          response = 'Por agora só consigo indicar o número de pacientes, de consultas e de alertas por ler.';
        }
      } else if (query.includes('clientes') || query.includes('pacientes')) {
        response = `Identifiquei ${clients.length} pacientes ativos. Notei uma oportunidade de reativação para 12 pacientes que não realizam procedimentos há mais de 6 meses.`;
      } else if (query.includes('agendamentos') || query.includes('agenda')) {
        response = `A sua agenda tem ${appointments.length} registos. Para hoje, o fluxo está otimizado com ${appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length} consultas, garantindo 85% de ocupação.`;
      } else if (query.includes('notificações') || query.includes('alertas')) {
        const unread = notifications.filter(n => !n.read).length;
        response = `Existem ${unread} alertas pendentes. Priorizei o alerta de stock crítico de Botox para evitar interrupções no fluxo de tratamentos de amanhã.`;
      } else if (query.includes('insight') || query.includes('sugestão')) {
        response = "Métrica de Valor: A sua taxa de conversão em avaliações de Bioestimuladores subiu 15% este mês. Sugiro expandir a campanha de 'Skin Quality' para o segmento VIP.";
      } else {
        response = "Entendido. Posso cruzar dados de faturação, agenda e stock para gerar um relatório de eficiência ou criar uma automação de marketing. Qual o próximo passo?";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const quickActions = [
    { label: 'Análise de Agenda', icon: BarChart3 },
    { label: 'Insights de Receita', icon: TrendingUp },
    { label: 'Sugestão de Marketing', icon: Zap },
  ];

  return (
    <>
      {/* Botão Flutuante Premium */}
      <motion.button
        className="fixed bottom-10 right-10 w-14 h-11 bg-primary rounded-2xl shadow-[0_15px_35px_rgba(var(--primary),0.3)] flex items-center justify-center text-primary-foreground z-[100] cursor-pointer ring-4 ring-primary/20 overflow-hidden group"
        whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <Sparkles className="w-7 h-7 relative z-10" />
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-3 right-3 w-3 h-3 bg-rose-500 rounded-full border-2 border-primary z-20 shadow-sm"
            />
          )}
        </AnimatePresence>
      </motion.button>

      {/* Janela de Chat High-Fidelity */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-36 right-10 w-[420px] h-[650px] bg-card/60 border border-white/10 rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] z-[100] flex flex-col overflow-hidden ring-1 ring-white/10"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-br from-primary/90 to-primary/40 text-white flex items-center justify-between relative overflow-hidden border-b border-white/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl -mr-16 -mt-16 animate-pulse" />
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 shadow-sm">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight leading-none mb-1">Dr. Alena AI</h3>
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                     <p className="text-xs font-bold opacity-80">Sistemas Analíticos</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2.5 rounded-full transition-all relative z-10 border border-white/5">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mensagens */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-black/5">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${msg.role === 'user' ? 'bg-secondary/50 border-white/5' : 'bg-primary border-primary/20'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4 text-muted-foreground" /> : <Bot className="w-4 h-4 text-white" />}
                    </div>
                    <div className={`p-4 rounded-xl text-sm font-medium leading-relaxed shadow-sm  ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-card/80 text-foreground rounded-tl-none border border-white/5'}`}>
                      {msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                   <div className="bg-card/80 border border-white/5 p-4 rounded-xl rounded-tl-none flex gap-1.5 shadow-sm">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions Premium */}
            <div className="px-6 py-4 flex flex-wrap gap-2 bg-black/10">
               {quickActions.map((action, i) => (
                 <motion.button 
                   key={i}
                   whileHover={{ scale: 1.05, y: -2, backgroundColor: 'rgba(var(--primary),0.1)' }}
                   whileTap={{ scale: 0.95 }}
                   onClick={() => setInput(action.label)}
                   className="text-xs font-bold bg-white/5 border border-white/5 px-4 py-2 rounded-full flex items-center gap-2 transition-all text-muted-foreground hover:text-primary hover:border-primary/30 shadow-sm"
                 >
                   <action.icon className="w-3 h-3" />
                   {action.label}
                 </motion.button>
               ))}
            </div>

            {/* Input Sleek */}
            <div className="p-6 pt-2 bg-black/10 border-t border-white/5">
              <div className="flex items-center gap-2 bg-background/40 border border-white/10 rounded-2xl p-2 pl-5 focus-within:ring-2 focus-within:ring-primary/40 focus-within:bg-background/60 transition-all shadow-sm">
                <input 
                  type="text" 
                  placeholder="Instrução analítica..." 
                  className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium placeholder:text-muted-foreground/50"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <div className="flex items-center gap-1">
                   <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 text-muted-foreground hover:text-primary transition-colors">
                      <Mic className="w-4 h-4" />
                   </Button>
                   <Button size="icon" className="rounded-full h-11 w-11 shrink-0 shadow-sm" onClick={handleSend}>
                      <Send className="w-4 h-4" />
                   </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
