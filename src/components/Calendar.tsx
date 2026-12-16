import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, SlidersHorizontal, Clock, CalendarDays } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, addDays, isSameMonth, isToday, isSameDay, getHours, getMinutes, isPast } from 'date-fns';
import { pt } from 'date-fns/locale';
import { DndContext, closestCenter, useDroppable, DragOverlay } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const statusColors = {
  Agendado: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Confirmado: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Realizado: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
  Cancelado: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
};

const typeColors = {
  Avaliação: 'bg-primary/5 border-primary/20',
  Procedimento: 'bg-emerald-500/5 border-emerald-500/20',
  Retorno: 'bg-indigo-500/5 border-indigo-500/20',
};

const typeIndicator = {
  Avaliação: 'bg-primary',
  Procedimento: 'bg-emerald-500',
  Retorno: 'bg-indigo-500',
};

const DroppableDay = ({ id, isTodayDay, children }) => {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={`rounded-[3rem] p-6 border flex flex-col transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] relative overflow-hidden ${
        isTodayDay 
          ? 'bg-primary/10 border-primary/30 ring-1 ring-primary/20 shadow-[0_0_40px_rgba(var(--primary),0.05)]' 
          : 'bg-card/40 backdrop-blur-xl border-border/40 ring-1 ring-white/5'
      } ${isOver ? 'scale-[1.02] ring-primary/40 bg-primary/5' : ''}`}
    >
      {isTodayDay && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-b-full shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
      )}
      {children}
    </div>
  );
};

const SortableAppointment = ({ appointment }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: appointment.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    willChange: 'transform',
    zIndex: isDragging ? 50 : 1,
    opacity: isDragging ? 0.3 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group p-5 rounded-3xl border transition-all duration-400 ease-framer cursor-grab active:cursor-grabbing mb-4 relative overflow-hidden ${typeColors[appointment.type]} ${isDragging ? 'shadow-2xl' : 'hover:shadow-xl hover:scale-[1.02] hover:border-primary/30'}`}
    >
      <div className={`absolute top-0 left-0 w-1 h-full ${typeIndicator[appointment.type]}`} />
      
      <div className="flex justify-between items-start gap-2 mb-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5 w-fit">
            <Clock className="w-3 h-3 text-primary/60" />
            <p className="font-extrabold text-[11px] text-foreground font-montserrat tracking-tight">{format(appointment.date, 'HH:mm')}</p>
          </div>
        </div>
        <span className={`px-2.5 py-0.5 text-[11px] font-black uppercase tracking-[0.15em] rounded-full border ${statusColors[appointment.status]}`}>
          {appointment.status}
        </span>
      </div>
      
      <div>
        <p className="text-sm font-extrabold text-foreground group-hover:text-primary transition-colors font-montserrat leading-none mb-1.5">{appointment.client}</p>
        <div className="flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${typeIndicator[appointment.type]}`} />
           <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-black opacity-60 group-hover:opacity-100 transition-opacity">{appointment.type}</p>
        </div>
      </div>
    </div>
  );
};

const Calendar = () => {
  const { appointments, setAppointments, addAppointment } = useApp();
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [view, setView] = useState('Semanal');
  const [isDayModalOpen, setIsDayModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const openDayModal = (day) => {
    setSelectedDate(day);
    setIsDayModalOpen(true);
  };

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento!",
      description: "Pode solicitar esta funcionalidade no seu próximo prompt! 🚀"
    });
  };

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active?.id ?? null);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    setAppointments((items) => {
      const sourceIndex = items.findIndex(item => item.id === active.id);
      if (sourceIndex < 0) return items;
      const movedItem = { ...items[sourceIndex] };

      let targetDayDate = null;
      const overId = String(over.id);

      if (overId.startsWith('day-')) {
        const iso = overId.replace('day-', '');
        const [y, m, d] = iso.split('-').map(Number);
        targetDayDate = new Date(y, m - 1, d, movedItem.date.getHours(), movedItem.date.getMinutes());
      } else {
        const targetItem = items.find(item => item.id === overId);
        if (!targetItem) return items;
        const y = targetItem.date.getFullYear();
        const m = targetItem.date.getMonth();
        const d = targetItem.date.getDate();
        targetDayDate = new Date(y, m, d, movedItem.date.getHours(), movedItem.date.getMinutes());
      }

      movedItem.date = targetDayDate;
      const next = [...items];
      next[sourceIndex] = movedItem;

      toast({ title: `✨ Consulta de ${movedItem.client} movida para ${format(targetDayDate, "dd/MM")}!` });
      return next;
    });
    setActiveId(null);
  };

  const next = () => {
    if (view === 'Mensal') setCurrentDate(addMonths(currentDate, 1));
    else if (view === 'Semanal') setCurrentDate(addDays(currentDate, 7));
    else setCurrentDate(addDays(currentDate, 1));
  };
  const prev = () => {
    if (view === 'Mensal') setCurrentDate(subMonths(currentDate, 1));
    else if (view === 'Semanal') setCurrentDate(addDays(currentDate, -7));
    else setCurrentDate(addDays(currentDate, -1));
  };

  const renderHeader = () => {
    let title = '';
    if (view === 'Mensal') title = format(currentDate, 'MMMM yyyy', { locale: pt });
    else if (view === 'Semanal') {
      const start = startOfWeek(currentDate, { locale: pt });
      const end = endOfWeek(currentDate, { locale: pt });
      title = `${format(start, 'd MMM', { locale: pt })} - ${format(end, 'd MMM, yyyy', { locale: pt })}`;
    } else {
      title = format(currentDate, 'd MMMM, yyyy', { locale: pt });
    }
    return <h2 className="text-xl font-extrabold text-foreground capitalize font-montserrat tracking-tight">{title}</h2>;
  };
  
  const renderMonthlyView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart, { locale: pt });
    const endDate = endOfWeek(monthEnd, { locale: pt });
    const days = eachDayOfInterval({ start: startDate, end: endDate });
    const weekDaysNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    return (
      <div className="h-full flex flex-col">
        <div className="grid grid-cols-7 text-center font-bold text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
          {weekDaysNames.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-3 flex-grow overflow-y-auto no-scrollbar pb-4">
          {days.map(day => {
            const dayAppointments = appointments.filter(app => isSameDay(app.date, day));
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDay = isToday(day);
            const isPastDay = isPast(day) && !isTodayDay;

            return (
              <motion.div 
                key={day.toString()} 
                whileHover={{ y: -4 }}
                className={`relative rounded-3xl p-4 border transition-all duration-400 ease-framer cursor-pointer group h-32 overflow-hidden ring-1 ${
                  isTodayDay 
                    ? 'ring-primary/40 border-primary/50 bg-primary/5' 
                    : 'border-border/30 ring-primary/5 bg-card/20'
                } ${!isCurrentMonth ? 'opacity-30' : ''} ${isPastDay ? 'grayscale-[0.5]' : ''} hover:bg-card/40 hover:border-primary/20`}
                onClick={() => openDayModal(day)}
              >
                <span className={`text-lg font-extrabold font-montserrat ${isTodayDay ? 'text-primary' : 'text-foreground/40 group-hover:text-foreground/80 transition-colors'}`}>
                  {format(day, 'd')}
                </span>
                <div className="mt-2 space-y-1">
                  {dayAppointments.slice(0, 2).map(app => (
                     <div key={app.id} className={`px-2 py-0.5 rounded-full text-[11px] font-bold truncate border shadow-sm ${statusColors[app.status]}`}>
                       {app.client}
                     </div>
                  ))}
                  {dayAppointments.length > 2 && <div className="text-[11px] font-bold text-primary/60 mt-1 ml-1">+ {dayAppointments.length - 2} mais</div>}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    );
  };

  const weekDays = useMemo(() => {
    const weekStart = startOfWeek(currentDate, { locale: pt });
    const daysAll = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
    return daysAll.filter(d => d.getDay() !== 0 && d.getDay() !== 6); 
  }, [currentDate]);

  const appointmentsByDay = useMemo(() => {
    const map = new Map();
    weekDays.forEach(day => {
      const key = format(day, 'yyyy-MM-dd');
      const dayAppointments = appointments.filter(app => isSameDay(app.date, day));
      const dayAppointmentsSorted = [...dayAppointments].sort((a, b) => a.date - b.date);
      map.set(key, dayAppointmentsSorted);
    });
    return map;
  }, [appointments, weekDays]);

  const renderWeeklyView = () => {
    return (
      <div className="grid grid-cols-5 gap-3 xl:gap-6 h-full min-w-[640px]">
        <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            {weekDays.map(day => {
              const dayKey = format(day, 'yyyy-MM-dd');
              const dayAppointmentsSorted = appointmentsByDay.get(dayKey) || [];
              const isTodayDay = isToday(day);
              const droppableId = `day-${dayKey}`;
              return (
                <DroppableDay key={day.toString()} id={droppableId} isTodayDay={isTodayDay}>
                  <div
                    className="text-center mb-8 flex flex-col items-center cursor-pointer group"
                    onClick={() => openDayModal(day)}
                  >
                    <div className="px-4 py-1 bg-white/5 rounded-full border border-white/5 mb-3 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">
                        {format(day, 'EEEE', { locale: pt })}
                      </p>
                    </div>
                    <p className={`text-4xl font-black font-montserrat tracking-tighter ${isTodayDay ? 'text-primary' : 'text-foreground'}`}>
                      {format(day, 'd')}
                    </p>
                  </div>
                  <div className="flex-1 overflow-y-auto pr-1 min-h-[520px] no-scrollbar space-y-1">
                    <SortableContext items={dayAppointmentsSorted.map(a => a.id)} strategy={verticalListSortingStrategy}>
                      {dayAppointmentsSorted.length > 0 ? (
                        dayAppointmentsSorted.map(app => <SortableAppointment key={app.id} appointment={app} />)
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center opacity-20 py-20 grayscale">
                          <CalendarDays className="w-8 h-8 mb-2" />
                          <p className="text-[11px] font-bold uppercase tracking-widest">Sem Eventos</p>
                        </div>
                      )}
                    </SortableContext>
                  </div>
                </DroppableDay>
              )
            })}
            <DragOverlay dropAnimation={null}>
              {activeId ? (() => {
                const app = appointments.find(a => a.id === activeId);
                if (!app) return null;
                return (
                  <div className={`p-4 rounded-2xl bg-card border border-primary/20 border-l-4 ${typeColors[app.type]} shadow-2xl w-64 ring-1 ring-primary/20 scale-105 rotate-2`}> 
                    <div className="flex justify-between items-center gap-2 mb-2">
                      <p className="font-extrabold text-foreground font-montserrat tracking-tight">{format(app.date, 'HH:mm')}</p>
                      <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-widest rounded-full border ${statusColors[app.status]}`}>
                        {app.status}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-foreground/80 leading-snug">{app.client}</p>
                  </div>
                );
              })() : null}
            </DragOverlay>
        </DndContext>
      </div>
    );
  };
  
  const renderDailyView = () => {
    const dayAppointments = appointments.filter(app => isSameDay(app.date, currentDate)).sort((a, b) => a.date - b.date);
    const hours = Array.from({ length: 12 }, (_, i) => i + 8); 
    const now = new Date();
    const isCurrentDay = isSameDay(currentDate, now);
    const currentHour = getHours(now);
    const currentMinute = getMinutes(now);

    return (
      <div className="h-full overflow-y-auto pr-2 relative no-scrollbar">
        <div className="flex items-center justify-between mb-6 sticky top-0 bg-background/80 backdrop-blur-md z-30 py-4 px-4 rounded-full border border-border/40">
          <p className="text-sm font-bold text-foreground capitalize flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            {format(currentDate, 'EEEE, dd MMMM', { locale: pt })}
          </p>
          <Button variant="ghost" size="sm" className="rounded-full h-8 px-4 hover:bg-white/5" onClick={() => openDayModal(currentDate)}>Relatório Diário</Button>
        </div>
        
        <div className="relative">
          {isCurrentDay && (
            <div 
              className="absolute left-24 right-0 h-[2px] bg-primary/40 z-20 flex items-center"
              style={{ top: `${((currentHour - 8) * 96) + (currentMinute / 60 * 96)}px` }} 
            >
              <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50 ring-4 ring-primary/20 -ml-1.5" />
              <div className="ml-2 bg-primary text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-lg">AGORA</div>
            </div>
          )}

          {hours.map(hour => (
            <div key={hour} className="flex items-start border-b border-border/20 h-24 relative group">
              <div className="w-24 text-right pr-6 pt-2 sticky left-0 bg-background/50 z-10 transition-colors group-hover:bg-primary/5">
                <p className="text-sm font-extrabold font-montserrat text-muted-foreground group-hover:text-primary transition-colors">{`${hour}:00`}</p>
              </div>
              <div className="flex-1 h-full relative">
                {dayAppointments
                  .filter(app => getHours(app.date) === hour)
                  .map(app => {
                    const topPosition = (getMinutes(app.date) / 60) * 100;
                    return (
                      <motion.div
                        key={app.id}
                        initial={{ opacity: 0, scale: 0.95, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        whileHover={{ scale: 1.01, x: 4 }}
                        className={`absolute w-[calc(100%-1rem)] p-6 rounded-[2.5rem] border shadow-2xl transition-all duration-400 z-10 ${typeColors[app.type]}`}
                        style={{ top: `${topPosition}%` }}
                      >
                        <div className={`absolute top-0 left-0 w-1.5 h-full ${typeIndicator[app.type]}`} />
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-primary text-sm shadow-inner font-montserrat">
                              {app.client.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-black text-xl text-foreground tracking-tight font-montserrat">{app.client}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className={`w-1.5 h-1.5 rounded-full ${typeIndicator[app.type]}`} />
                                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-60">{app.type}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <span className={`px-4 py-1 text-[11px] font-black uppercase tracking-[0.15em] rounded-full border ${statusColors[app.status]}`}>{app.status}</span>
                            <div className="px-4 py-2 bg-white/5 rounded-2xl border border-white/5">
                              <p className="text-lg font-black font-montserrat flex items-center gap-2 tracking-tighter">
                                <Clock className="w-4 h-4 text-primary"/>
                                {format(app.date, 'HH:mm')}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderView = () => {
    switch (view) {
      case 'Mensal': return renderMonthlyView();
      case 'Semanal': return renderWeeklyView();
      case 'Diária': return renderDailyView();
      default: return null;
    }
  };

  const QuickScheduleDialog = () => {
    const [client, setClient] = useState('');
    const [type, setType] = useState('');
    const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [time, setTime] = useState('09:00');
    const [isOpen, setIsOpen] = useState(false);

    const handleSave = () => {
      if(!client || !type || !date || !time) {
        toast({ title: "Preencha todos os campos!", variant: "destructive" });
        return;
      }
      const [year, month, day] = date.split('-').map(Number);
      const [hour, minute] = time.split(':').map(Number);

      const newAppointment = {
        id: `app-${Date.now()}`,
        date: new Date(year, month - 1, day, hour, minute),
        client,
        type,
        status: 'Agendado'
      };
      addAppointment(newAppointment);
      toast({ title: "✅ Agendamento Criado!", description: `Consulta para ${client} marcada.` });
      setIsOpen(false);
      setClient('');
      setType('');
    }

    return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.button 
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.98 }} 
          className="bg-primary text-primary-foreground h-12 px-8 rounded-full font-bold flex items-center space-x-2 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Agendamento</span>
        </motion.button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-8 border-primary/10">
        <DialogHeader>
          <DialogTitle className="text-3xl font-extrabold tracking-tight font-montserrat">Marcar Consulta</DialogTitle>
          <DialogDescription>Inicie um novo ciclo de atendimento para o seu paciente.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-6">
          <div className="space-y-2">
            <Label htmlFor="client" className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground ml-4">Paciente</Label>
            <Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome do paciente" className="rounded-full h-12 bg-secondary/30 px-6 border-border/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type" className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground ml-4">Tipo de Procedimento</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger className="rounded-full h-12 bg-secondary/30 px-6 border-border/50"><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
              <SelectContent className="rounded-2xl">
                <SelectItem value="Avaliação">Avaliação</SelectItem>
                <SelectItem value="Procedimento">Procedimento</SelectItem>
                <SelectItem value="Retorno">Retorno</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground ml-4">Data</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-full h-12 bg-secondary/30 px-6 border-border/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground ml-4">Hora</Label>
              <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="rounded-full h-12 bg-secondary/30 px-6 border-border/50" />
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <DialogClose asChild><Button variant="ghost" className="rounded-full px-8 h-12">Cancelar</Button></DialogClose>
          <Button onClick={handleSave} className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">Finalizar Marcação</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    );
  };

  const FilterPopover = () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="rounded-full h-10 px-6 hover:bg-white/5 border border-border/40">
          <SlidersHorizontal className="w-4 h-4 mr-2" /> 
          Filtros
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 rounded-[2rem] p-6 border-primary/10 shadow-2xl backdrop-blur-xl bg-card/90">
        <div className="grid gap-6">
          <div className="space-y-2">
            <h4 className="text-lg font-bold font-montserrat">Filtros Avançados</h4>
            <p className="text-sm text-muted-foreground">Otimize a visualização da sua equipa.</p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Profissional</Label>
              <Select><SelectTrigger className="rounded-full h-10 bg-secondary/30 border-border/40"><SelectValue placeholder="Todos" /></SelectTrigger><SelectContent className="rounded-xl"><SelectItem value="dra_maria">Dra. Maria</SelectItem><SelectItem value="dra_ana">Dra. Ana</SelectItem></SelectContent></Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Sala Clínica</Label>
              <Select><SelectTrigger className="rounded-full h-10 bg-secondary/30 border-border/40"><SelectValue placeholder="Todas" /></SelectTrigger><SelectContent className="rounded-xl"><SelectItem value="sala_1">Consultório A</SelectItem><SelectItem value="sala_2">Consultório B</SelectItem></SelectContent></Select>
            </div>
          </div>
          <Button onClick={handleFeatureClick} className="rounded-full w-full h-11">Aplicar Preferências</Button>
        </div>
      </PopoverContent>
    </Popover>
  );

  return (
    <div className="flex flex-col h-full space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">
            Agenda Inteligente
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Gestão dinâmica de atendimentos e produtividade clínica.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <QuickScheduleDialog />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.1 }} 
        className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 flex-grow flex flex-col ring-1 ring-primary/5 shadow-2xl shadow-primary/5"
      >
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-1 p-1.5 bg-background/50 rounded-full border border-border/30">
            {['Diária', 'Semanal', 'Mensal'].map((v) => (
              <Button 
                key={v}
                variant={view === v ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setView(v)} 
                className={`rounded-full px-6 transition-all font-bold text-xs ${view === v ? "shadow-lg" : ""}`}
              >
                {v}
              </Button>
            ))}
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5" onClick={prev}><ChevronLeft /></Button>
              <div className="min-w-[180px] text-center">
                {renderHeader()}
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5" onClick={next}><ChevronRight /></Button>
            </div>
            
            <div className="h-6 w-[1px] bg-border/40" />
            
            <FilterPopover />
          </div>
        </div>
        
        <div className="flex-grow min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={view} 
              initial={{ opacity: 0, scale: 0.98 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 1.02 }} 
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }} 
              className="h-full overflow-x-auto"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Modal de detalhes do dia na visão mensal */}
      <Dialog open={isDayModalOpen} onOpenChange={setIsDayModalOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-8 border-primary/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold font-montserrat">
              {selectedDate ? `Eventos: ${format(selectedDate, 'dd/MM/yyyy')}` : 'Eventos do dia'}
            </DialogTitle>
            <DialogDescription>Listagem completa de atendimentos agendados.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 my-6">
            {selectedDate ? (
              (() => {
                const dayAppointments = appointments
                  .filter(app => isSameDay(app.date, selectedDate))
                  .sort((a, b) => a.date - b.date);
                if (dayAppointments.length === 0) {
                  return (
                    <div className="text-center py-10 opacity-30">
                       <CalendarDays className="w-12 h-12 mx-auto mb-2" />
                       <p className="font-bold uppercase tracking-widest text-xs">Vazio</p>
                    </div>
                  );
                }
                return dayAppointments.map(app => (
                  <div key={app.id} className={`p-4 rounded-2xl bg-card/60 border border-border/40 border-l-4 ${typeColors[app.type]} shadow-sm flex justify-between items-center group hover:bg-card transition-colors`}> 
                    <div>
                      <p className="font-bold text-foreground text-lg tracking-tight font-montserrat">{app.client}</p>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-2 font-bold uppercase tracking-widest mt-1">
                        <Clock className="w-3 h-3 text-primary" />
                        {format(app.date, 'HH:mm')} • {app.type}
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-widest rounded-full border ${statusColors[app.status]}`}>
                      {app.status}
                    </span>
                  </div>
                ));
              })()
            ) : null}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost" className="rounded-full w-full h-12">Fechar Visualização</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Calendar;