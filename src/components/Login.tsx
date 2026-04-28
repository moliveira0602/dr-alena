import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { User } from '@/lib/context/AppContext';
import { supabase } from '@/lib/supabase';

interface LoginProps {
  onLogin: (user: User) => void;
  users: Record<string, User>;
}

const Login: React.FC<LoginProps> = ({ onLogin, users }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const [logoError, setLogoError] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError('Credenciais inválidas ou erro de sistema.');
      toast({ title: '❌ Erro no Login', description: error.message, variant: 'destructive' });
    } else if (data.user) {
      // Fetch user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();
      
      const loggedInUser: User = {
        id: data.user.id,
        email: data.user.email || '',
        name: profile?.full_name || profile?.name || 'Utilizador',
        role: profile?.role || 'user',
        organization_id: profile?.organization_id || '',
        avatar: profile?.avatar || '',
        specialty: profile?.specialty || '',
        phone: profile?.phone || '',
        bio: profile?.bio || '',
      };
      
      onLogin(loggedInUser);
      toast({ title: `✅ Bem-vindo(a) de volta!` });
      navigate('/dashboard');
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-background p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover brightness-105 saturate-110"
          alt="Fundo de clínica geral e de família moderna e minimalista"
         src="https://images.pexels.com/photos/4609037/pexels-photo-4609037.jpeg" />
        <div className="absolute inset-0 bg-background/95"></div> {/* Opacidade aumentada para melhor contraste */}
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="mb-4 max-w-xs w-full flex justify-center lg:justify-start">
            {logoError ? (
              <span className="text-2xl md:text-3xl font-bold text-primary">DR. ALENA</span>
            ) : (
              <img
                src="/dr.alena.png"
                alt="DR. ALENA — Gestão Médica Inteligente"
                className="h-16 md:h-20 lg:h-24 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            )}
          </div>
          
          <p className="mt-3 text-lg text-muted-foreground max-w-lg">
            A plataforma exclusiva para gestão de excelência da sua clínica geral e de família.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md mx-auto"
        >
          <div className="metric-card rounded-2xl p-8 lg:p-10 shadow-xl"> {/* Sombra mais proeminente */}
            <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Login de Colaborador</h2>
            <p className="text-muted-foreground mb-6 text-center">Aceda à sua conta</p>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1.5 rounded-full px-4 h-11 bg-secondary/50 border-border/50 focus:ring-primary/20"
                />
              </div>
              <div>
                <Label htmlFor="password">Palavra-passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1.5 rounded-full px-4 h-11 bg-secondary/50 border-border/50 focus:ring-primary/20"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button type="submit" className="w-full !mt-8 h-11 rounded-full shadow-lg shadow-primary/20 text-base font-semibold">Entrar</Button>
              
              <div className="relative !mt-6">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-border/50"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Ou experimente</span>
                </div>
              </div>

              <Button 
                type="button" 
                variant="outline" 
                onClick={async () => {
                  setError('');
                  const { data, error } = await supabase.auth.signInWithPassword({
                    email: 'demo@dralena.online',
                    password: 'demo1234',
                  });

                  if (error) {
                    toast({ title: '❌ Erro no Acesso Demo', description: 'O utilizador demo ainda não foi criado no Supabase.', variant: 'destructive' });
                  } else {
                    // Update user state with demo user
                    const demoUser: User = {
                      id: data.user.id,
                      email: 'demo@dralena.online',
                      name: 'Demo User',
                      role: 'demo',
                      avatar_url: '',
                      email_verified: true,
                    };
                    onLogin(demoUser);
                    toast({ title: '🚀 Acesso Demo Ativado', description: 'Bem-vindo(a) à Dr. Alena!' });
                    navigate('/dashboard');
                  }
                }}
                className="w-full !mt-4 h-11 rounded-full border-primary/30 text-primary hover:bg-primary/5 font-medium transition-all"
              >
                Entrar direto no Painel Demo
              </Button>
            </form>
             <div className="text-center mt-6 space-x-2">
              <a href="#" className="text-sm text-primary hover:underline" onClick={(e) => e.preventDefault()}>Esqueceu-se da palavra-passe?</a>
              <span className="text-muted-foreground">|</span>
              <Link to="/portal" className="text-sm text-primary hover:underline font-semibold">Portal do Cliente</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;