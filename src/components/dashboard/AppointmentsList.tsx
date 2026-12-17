import React, { useState } from 'react';
import { addDays, format, isSameDay, startOfWeek } from 'date-fns';
import { pt } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import type { Appointment } from '@/lib/context/AppContext';

const statusStyles: Record<string, string> = {
  Confirmado: 'bg-success/10 text-success',
  Agendado: 'bg-warning/10 text-warning',
  Realizado: 'bg-primary/10 text-primary',
  Cancelado: 'bg-destructive/10 text-destructive',
};

const AppointmentsList: React.FC<{ appointments: Appointment[]; today: Date }> = ({ appointments, today }) => {
  const [picked, setPicked] = useState<Date | null>(null);
  const selected = picked ?? today;
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const list = appointments
    .filter(a => isSameDay(a.date, selected))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <section className="bg-card rounded-2xl p-4 shadow-sm">
      <h2 className="text-sm font-semibold mb-3">
        {isSameDay(selected, today) ? 'Agenda de hoje' : `Agenda de ${format(selected, "d 'de' MMMM", { locale: pt })}`}
      </h2>

      <div className="grid grid-cols-7 gap-1 mb-3">
        {week.map(day => {
          const active = isSameDay(day, selected);
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => setPicked(day)}
              aria-pressed={active}
              aria-label={format(day, "EEEE, d 'de' MMMM", { locale: pt })}
              className={`rounded-xl py-1.5 flex flex-col items-center transition-colors ${active ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
            >
              <span className={`text-[11px] ${active ? 'text-white/85' : 'text-muted-foreground'}`}>
                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][(day.getDay() + 6) % 7]}
              </span>
              <span className="text-sm font-bold tabular-nums">{format(day, 'dd')}</span>
            </button>
          );
        })}
      </div>

      {list.length === 0 && <p className="text-sm text-muted-foreground py-6 text-center">Sem consultas marcadas.</p>}
      <ul className="space-y-1.5 max-h-80 overflow-y-auto">
        {list.map(a => (
          <li key={a.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 px-3 py-2">
            <span className="text-sm font-bold tabular-nums">{format(a.date, 'HH:mm')}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold truncate">{a.client}</span>
              <span className="block text-xs text-muted-foreground truncate">{a.type}</span>
            </span>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyles[a.status] || 'bg-secondary text-muted-foreground'}`}>
              {a.status}
            </span>
          </li>
        ))}
      </ul>

      <Link to="/calendar" className="mt-3 flex h-10 items-center justify-center rounded-full border text-sm font-semibold hover:bg-secondary transition-colors">
        Abrir agenda
      </Link>
    </section>
  );
};

export default AppointmentsList;
