import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/lib/supabase';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // 1. Criar utilizador no Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Falha ao criar utilizador.');

      // 2. Criar Organização
      const slug = clinicName.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      const { data: orgData, error: orgError } = await supabase
        .from('organizations')
        .insert([{ name: clinicName, slug }])
        .select()
        .single();

      if (orgError) throw orgError;

      // 3. Criar Perfil vinculado à Organização
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{ 
          id: authData.user.id, 
          email, 
          name: 'Administrador', 
          organization_id: orgData.id,
          role: 'Admin'
        }]);

      if (profileError) throw profileError;

      toast({
        title: "✅ Conta Criada!",
        description: "A sua clínica foi registada com sucesso. Bem-vindo(a) ao Dr. Alena.",
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao registar a clínica.');
      toast({
        title: "❌ Erro no Registo",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-background p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover brightness-50"
          alt="Fundo de clínica moderna"
          src="https://images.pexels.com/photos/3844581/pexels-photo-3844581.jpeg" />
        <div className="absolute inset-0 bg-background/90"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="metric-card rounded-[2.5rem] p-10 shadow-2xl border-primary/10"
        >
          <div className="flex justify-center mb-8">
            <img src="/dr.alena.png" alt="Logo" className="h-12" />
          </div>
          
          <h2 className="text-3xl font-extrabold text-foreground mb-2 text-center font-montserrat tracking-tight">Registar Clínica</h2>
          <p className="text-muted-foreground mb-8 text-center text-sm">Comece a digitalizar a sua prática hoje.</p>
          
          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="clinicName" className="ml-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Nome da Clínica</Label>
              <Input
                id="clinicName"
                placeholder="Ex: Clínica Saúde Total"
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                required
                className="rounded-full h-12 bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="ml-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Email Profissional</Label>
              <Input
                id="email"
                type="email"
                placeholder="medico@clinica.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-full h-12 bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="ml-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Palavra-passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-full h-12 bg-secondary/50 border-border/50"
              />
            </div>
            
            {error && <p className="text-rose-500 text-xs text-center font-medium bg-rose-500/10 py-2 rounded-lg">{error}</p>}
            
            <Button type="submit" disabled={isLoading} className="w-full !mt-8 h-12 rounded-full shadow-xl shadow-primary/20 text-base font-bold">
              {isLoading ? "A Processar..." : "Criar Minha Clínica"}
            </Button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              Já tem uma conta?{" "}
              <Link to="/login" className="text-primary hover:underline font-bold">Entrar</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
