import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, SlidersHorizontal, Clock, CalendarDays } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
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
  Agendado: 'bg-warning',
  Confirmado: 'bg-success',
  Realizado: 'bg-primary', // Usando a nova cor semântica
  Cancelado: 'bg-destructive', // Usando a nova cor semântica
};

const typeColors = {
  Avaliação: 'border-primary',
  Procedimento: 'border-emerald-500', // Mantido para contraste, pode ser ajustado
  Retorno: 'border-indigo-500', // Mantido para contraste, pode ser ajustado
};

const DroppableDay = ({ id, isTodayDay, children }) => {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl p-3 border flex flex-col transition-colors ${isTodayDay ? 'bg-primary/10 border-primary' : 'bg-secondary border-border'} ${isOver ? 'ring-2 ring-primary' : ''}`}
    >
      {children}
    </div>
  );
};

const SortableAppointment = ({ appointment }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: appointment.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    willChange: 'transform',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`p-3 rounded-lg bg-card mb-2 cursor-grab active:cursor-grabbing border-l-4 ${typeColors[appointment.type]} shadow-sm hover:shadow-md transition-shadow break-words`}
    >
      <div className="flex justify-between items-center gap-2 min-w-0">
        <p className="font-bold text-foreground shrink-0">{format(appointment.date, 'HH:mm')}</p>
        <span className={`px-2 py-0.5 text-xs text-white rounded-full shrink-0 ${statusColors[appointment.status]}`}>{appointment.status}</span>
      </div>
      <p className="text-sm font-medium text-foreground mt-1 whitespace-normal break-words">{appointment.client}</p>
    </div>
  );
};

const Calendar = ({ appointments, setAppointments, addAppointment }) => {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 8, 15)); // Using a fixed date for consistency in demo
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
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Pode solicitá-la no seu próximo prompt! 🚀"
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
    return <h2 className="text-xl font-bold text-foreground capitalize">{title}</h2>;
  };
  
  const renderMonthlyView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart, { locale: pt });
    const endDate = endOfWeek(monthEnd, { locale: pt });
    const days = eachDayOfInterval({ start: startDate, end: endDate });
    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    return (
      <>
        <div className="grid grid-cols-7 text-center font-medium text-muted-foreground mb-2">
          {weekDays.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 grid-rows-6 gap-1 h-full overflow-y-auto">
          {days.map(day => {
            const dayAppointments = appointments.filter(app => isSameDay(app.date, day));
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDay = isToday(day);
            const isPastDay = isPast(day) && !isTodayDay;

            return (
              <div 
                key={day.toString()} 
                className={`relative rounded-lg p-2 border ${isTodayDay ? 'ring-2 ring-primary border-primary' : 'border-border'} 
                           ${isCurrentMonth ? 'bg-card' : 'bg-secondary/50'} 
                           ${isPastDay ? 'opacity-70' : ''} 
                           hover:bg-accent transition-colors cursor-pointer`}
                onClick={() => openDayModal(day)}
              >
                <span className={`text-sm font-semibold ${isCurrentMonth ? 'text-foreground' : 'text-muted-foreground/70'}`}>
                  {format(day, 'd')}
                </span>
                <div className="text-xs mt-1 space-y-1 overflow-hidden">
                  {dayAppointments.slice(0, 2).map(app => (
                     <div key={app.id} className={`px-2 py-0.5 rounded-md text-white text-xs truncate ${statusColors[app.status]} opacity-90`}>{app.client}</div>
                  ))}
                  {dayAppointments.length > 2 && <div className="text-muted-foreground text-xs mt-1">+ {dayAppointments.length - 2} mais</div>}
                </div>
              </div>
            )
          })}
        </div>
      </>
    );
  };

  const weekDays = useMemo(() => {
    const weekStart = startOfWeek(currentDate, { locale: pt });
    const daysAll = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
    return daysAll.filter(d => d.getDay() !== 0 && d.getDay() !== 6); // remove Sunday and Saturday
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
      <div className="grid grid-cols-5 gap-2 h-full">
        <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            {weekDays.map(day => {
              const dayKey = format(day, 'yyyy-MM-dd');
              const dayAppointmentsSorted = appointmentsByDay.get(dayKey) || [];
              const isTodayDay = isToday(day);
              const droppableId = `day-${dayKey}`;
              return (
                <DroppableDay key={day.toString()} id={droppableId} isTodayDay={isTodayDay}>
                  <div
                    className="text-center mb-4 flex flex-col items-center cursor-pointer hover:opacity-80"
                    onClick={() => openDayModal(day)}
                  >
                    <p className="font-bold text-foreground">{format(day, 'EEE', { locale: pt })}</p>
                    <div className="flex items-center gap-2">
                      <p className={`text-xl font-bold ${isTodayDay ? 'text-primary' : 'text-muted-foreground'}`}>{format(day, 'd')}</p>
                      <span className="px-2 py-0.5 text-xs rounded-full bg-accent text-accent-foreground">{dayAppointmentsSorted.length}</span>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto pr-1 min-h-[520px]">
                    <SortableContext items={dayAppointmentsSorted.map(a => a.id)} strategy={verticalListSortingStrategy}>
                      {dayAppointmentsSorted.length > 0 ? (
                        dayAppointmentsSorted.map(app => <SortableAppointment key={app.id} appointment={app} />)
                      ) : <div className="text-center text-muted-foreground mt-8 text-sm">Nenhum evento</div> }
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
                  <div className={`p-3 rounded-lg bg-card border-l-4 ${typeColors[app.type]} shadow-md w-64`}> 
                    <div className="flex justify-between items-center gap-2">
                      <p className="font-bold text-foreground">{format(app.date, 'HH:mm')}</p>
                      <span className={`px-2 py-0.5 text-xs text-white rounded-full ${statusColors[app.status]}`}>{app.status}</span>
                    </div>
                    <p className="text-sm font-medium text-foreground mt-1 whitespace-normal break-words">{app.client}</p>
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
    const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM
    const now = new Date();
    const isCurrentDay = isSameDay(currentDate, now);
    const currentHour = getHours(now);
    const currentMinute = getMinutes(now);

    return (
      <div className="h-full overflow-y-auto pr-2 relative">
        <div className="flex items-center justify-between mb-2 sticky top-0 bg-card z-30 py-2">
          <p className="text-sm font-semibold text-foreground capitalize">{format(currentDate, 'EEEE, dd/MM', { locale: pt })}</p>
          <Button variant="outline" size="sm" onClick={() => openDayModal(currentDate)}>Eventos do dia</Button>
        </div>
        {isCurrentDay && (
          <div 
            className="absolute left-20 right-0 h-0.5 bg-destructive z-10" // Usando a nova cor semântica
            style={{ top: `${((currentHour - 8) * 24) + (currentMinute / 60 * 24)}px` }} // Adjust based on h-24 per hour
          >
            <div className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-destructive"></div> {/* Usando a nova cor semântica */}
          </div>
        )}

        {hours.map(hour => (
          <div key={hour} className="flex items-start border-b border-dashed border-border h-24 relative">
            <div className="w-20 text-right pr-4 pt-1 sticky left-0 bg-card z-20">
              <p className="text-sm font-semibold text-muted-foreground">{`${hour}:00`}</p>
            </div>
            <div className="flex-1 h-full relative">
              {dayAppointments
                .filter(app => getHours(app.date) === hour)
                .map(app => {
                  const topPosition = (getMinutes(app.date) / 60) * 100;
                  return (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`absolute w-[calc(100%-0.5rem)] p-3 rounded-lg bg-card shadow-md border-l-4 ${typeColors[app.type]} hover:shadow-lg transition-shadow`}
                      style={{ top: `${topPosition}%` }}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-foreground">{app.client}</p>
                          <p className="text-sm text-muted-foreground">{app.type}</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className={`px-2 py-0.5 text-xs text-white rounded-full ${statusColors[app.status]}`}>{app.status}</span>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center"><Clock className="w-3 h-3 mr-1"/>{format(app.date, 'HH:mm')}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        ))}
        {dayAppointments.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <CalendarDays className="w-12 h-12 mx-auto mb-2" />
              <p className="text-lg">Nenhum evento para hoje.</p>
            </div>
          </div>
        )}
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
        toast({
          title: "Preencha todos os campos!",
          description: "É necessário preencher todos os campos para criar um agendamento.",
          variant: "destructive"
        });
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
      toast({
        title: "Agendamento Criado!",
        description: `Consulta para ${client} marcada para ${format(newAppointment.date, "dd/MM 'às' HH:mm")}.`
      });
      setIsOpen(false);
      setClient('');
      setType('');
    }

    return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center space-x-2 shadow-lg hover:shadow-primary/80 transition-all">
          <Plus className="w-5 h-5" />
          <span>Agendamento Rápido</span>
        </motion.button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader><DialogTitle>Novo Agendamento</DialogTitle></DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="client" className="text-right">Cliente</Label>
            <Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome do cliente" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">Tipo</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger className="col-span-3"><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Avaliação">Avaliação</SelectItem>
                <SelectItem value="Procedimento">Procedimento</SelectItem>
                <SelectItem value="Retorno">Retorno</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Data</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="time" className="text-right">Hora</Label>
            <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
          <Button type="submit" onClick={handleSave}>Salvar Agendamento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    );
  };

  const FilterPopover = () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline"><SlidersHorizontal className="w-4 h-4 mr-2" /> Filtros</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filtros Avançados</h4>
            <p className="text-sm text-muted-foreground">Filtre a agenda por profissional, sala ou equipamento.</p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="professional">Profissional</Label>
              <Select><SelectTrigger className="col-span-2 h-8"><SelectValue placeholder="Todos" /></SelectTrigger><SelectContent><SelectItem value="dra_maria">Dra. Maria</SelectItem><SelectItem value="dra_ana">Dra. Ana</SelectItem></SelectContent></Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="room">Sala</Label>
              <Select><SelectTrigger className="col-span-2 h-8"><SelectValue placeholder="Todos" /></SelectTrigger><SelectContent><SelectItem value="sala_1">Sala 1</SelectItem><SelectItem value="sala_2">Sala 2</SelectItem></SelectContent></Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="equipment">Equipamento</Label>
              <Select><SelectTrigger className="col-span-2 h-8"><SelectValue placeholder="Todos" /></SelectTrigger><SelectContent><SelectItem value="laser">Laser</SelectItem><SelectItem value="ultrassom">Ultrassom</SelectItem></SelectContent></Select>
            </div>
          </div>
           <Button onClick={handleFeatureClick}>Aplicar Filtros</Button>
        </div>
      </PopoverContent>
    </Popover>
  );

  return (
    <div className="flex flex-col h-full">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Agenda Inteligente</h1>
          <p className="text-muted-foreground mt-1">Arraste e solte para reagendar, filtre e organize.</p>
        </div>
        <div className="flex items-center gap-4">
          <QuickScheduleDialog />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="metric-card rounded-2xl p-4 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
            <Button variant={view === 'Diária' ? 'default' : 'ghost'} size="sm" onClick={() => setView('Diária')} className={view === 'Diária' ? "shadow-sm" : ""}>Diária</Button>
            <Button variant={view === 'Semanal' ? 'default' : 'ghost'} size="sm" onClick={() => setView('Semanal')} className={view === 'Semanal' ? "shadow-sm" : ""}>Semanal</Button>
            <Button variant={view === 'Mensal' ? 'default' : 'ghost'} size="sm" onClick={() => setView('Mensal')} className={view === 'Mensal' ? "shadow-sm" : ""}>Mensal</Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={prev}><ChevronLeft /></Button>
            {renderHeader()}
            <Button variant="ghost" size="icon" onClick={next}><ChevronRight /></Button>
          </div>
          <FilterPopover />
        </div>
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Modal de detalhes do dia na visão mensal */}
      <Dialog open={isDayModalOpen} onOpenChange={setIsDayModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {selectedDate ? `Eventos em ${format(selectedDate, 'dd/MM/yyyy')}` : 'Eventos do dia'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {selectedDate ? (
              (() => {
                const dayAppointments = appointments
                  .filter(app => isSameDay(app.date, selectedDate))
                  .sort((a, b) => a.date - b.date);
                if (dayAppointments.length === 0) {
                  return <p className="text-muted-foreground">Nenhum evento para este dia.</p>;
                }
                return dayAppointments.map(app => (
                  <div key={app.id} className={`p-3 rounded-lg bg-card border-l-4 ${typeColors[app.type]} shadow-sm`}> 
                    <div className="flex justify-between items-center gap-2">
                      <p className="font-semibold text-foreground">{app.client}</p>
                      <span className={`px-2 py-0.5 text-xs text-white rounded-full ${statusColors[app.status]}`}>{app.status}</span>
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {format(app.date, 'HH:mm')} • {app.type}
                    </div>
                  </div>
                ));
              })()
            ) : null}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Fechar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Calendar;