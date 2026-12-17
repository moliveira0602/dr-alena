import React from 'react';
import { Link } from 'react-router-dom';

interface ActivityItem {
  id: number;
  icon: any;
  iconColor: string;
  message: string;
  time: string;
}

const ActivityFeed: React.FC<{ activities: ActivityItem[] }> = ({ activities }) => (
  <section className="bg-card rounded-2xl p-4 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-sm font-semibold">Notificações</h2>
      <Link to="/notifications" className="text-xs font-semibold text-primary hover:underline">Ver todas</Link>
    </div>
    {activities.length === 0 && <p className="text-sm text-muted-foreground">Sem notificações.</p>}
    <ul className="space-y-3">
      {activities.map(({ id, icon: Icon, iconColor, message, time }) => (
        <li key={id} className="flex gap-3">
          <span className="w-8 h-8 shrink-0 rounded-lg bg-secondary flex items-center justify-center">
            <Icon className={`w-4 h-4 ${iconColor}`} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm leading-snug">{message}</span>
            <span className="block text-xs text-muted-foreground mt-0.5">{time}</span>
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default ActivityFeed;
