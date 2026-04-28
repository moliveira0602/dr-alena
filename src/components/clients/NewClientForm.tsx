import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const clientSchema = z.object({
  name: z.string().min(3, { message: "O nome deve ter pelo menos 3 caracteres" }),
  email: z.string().email({ message: "Email inválido" }),
  phone: z.string().min(9, { message: "Telefone deve ter pelo menos 9 dígitos" }),
});

type ClientFormData = z.infer<typeof clientSchema>;

interface NewClientFormProps {
  onSave: (data: ClientFormData) => void;
  onCancel: () => void;
}

const NewClientForm: React.FC<NewClientFormProps> = ({ onSave, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema)
  });

  const onSubmit = (data: ClientFormData) => {
    onSave(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <DialogHeader>
        <DialogTitle className="text-3xl font-bold tracking-tight font-montserrat">Novo Registo de Paciente</DialogTitle>
        <DialogDescription className="text-muted-foreground">
          Inicie o protocolo clínico preenchendo as informações básicas abaixo.
        </DialogDescription>
      </DialogHeader>
      
      <div className="grid gap-6 py-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome Completo</Label>
          <Input 
            id="name" 
            placeholder="Ex: Maria Silva"
            {...register('name')} 
            className={`rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20 ${errors.name ? 'border-destructive' : ''}`}
          />
          {errors.name && <p className="text-[10px] text-destructive ml-4">{errors.name.message}</p>}
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Email de Contacto</Label>
            <Input 
              id="email" 
              type="email"
              placeholder="maria@exemplo.pt"
              {...register('email')} 
              className={`rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20 ${errors.email ? 'border-destructive' : ''}`}
            />
            {errors.email && <p className="text-[10px] text-destructive ml-4">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Telefone / WhatsApp</Label>
            <Input 
              id="phone" 
              type="tel"
              placeholder="+351 912 345 678"
              {...register('phone')} 
              className={`rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20 ${errors.phone ? 'border-destructive' : ''}`}
            />
            {errors.phone && <p className="text-[10px] text-destructive ml-4">{errors.phone.message}</p>}
          </div>
        </div>
      </div>

      <DialogFooter className="gap-2 sm:gap-0">
        <Button type="button" variant="ghost" onClick={onCancel} className="rounded-full px-8 h-12 hover:bg-white/5">Cancelar</Button>
        <Button type="submit" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">Finalizar Registo</Button>
      </DialogFooter>
    </form>
  )
}

export default NewClientForm;
