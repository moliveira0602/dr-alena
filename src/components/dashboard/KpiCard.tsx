import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ArrowUpRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const KpiCard = ({ title, value, goal, progress, icon: Icon, color, tooltipText, onClick, valueClass }) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] ring-1 ring-primary/5 hover:ring-primary/20 cursor-pointer h-full flex flex-col"
    onClick={onClick}
  >
    <div className="flex items-center justify-between mb-6">
      <div className="p-3.5 rounded-2xl ring-1 ring-white/5 transition-transform group-hover:scale-110" style={{ backgroundColor: `${color}15` }}>
        <Icon className="w-6 h-6" style={{ color: color }} />
      </div>
      <div className="flex items-center gap-1.5">
         <TooltipProvider>
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <HelpCircle className="w-4 h-4 text-muted-foreground/30 hover:text-primary transition-colors cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="rounded-xl border-primary/10">
              <p className="text-[10px] font-bold uppercase tracking-widest">{tooltipText}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <ArrowUpRight className="w-4 h-4 text-primary/40" />
      </div>
    </div>
    
    <div className="flex flex-col flex-1">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
        {title}
      </h3>
      <p className={`text-4xl font-extrabold tracking-tighter font-montserrat ${valueClass || 'text-foreground'}`}>
        {value}
      </p>
      
      <div className="mt-auto pt-6">
        {goal && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60">Progresso Meta</span>
            <span className="text-[10px] font-extrabold text-foreground">{goal}</span>
          </div>
        )}
        
        {progress !== undefined && (
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full rounded-full absolute top-0 left-0"
              style={{ 
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}40`
              }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            />
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

export default KpiCard;
