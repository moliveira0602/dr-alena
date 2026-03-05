import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Login = ({ onLogin, users }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const [logoError, setLogoError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (users[email] && password === 'password') { // Simple password check for demo
      setError('');
      toast({
        title: `✅ Login bem-sucedido!`,
        description: `Bem-vindo(a) de volta, ${users[email].name}.`,
      });
      onLogin(users[email]);
      navigate('/dashboard');
    } else {
      setError('Email ou palavra-passe inválidos.');
    }
  };
  
  const handleQuickLogin = (userEmail) => {
    onLogin(users[userEmail]);
    navigate('/dashboard');
    toast({
        title: `✅ Login rápido!`,
        description: `A entrar como ${users[userEmail].name}.`,
    });
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-background p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover brightness-105 saturate-110"
          alt="Fundo de clínica geral e de família moderna e minimalista"
         src="https://images.pexels.com/photos/4609037/pexels-photo-4609037.jpeg" />
        <div className="absolute inset-0 bg-background/95"></div> {/* Opacidade aumentada para melhor contraste */}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
          <div className="mt-8 border-t pt-6 w-full max-w-md">
             <h3 className="text-center lg:text-left text-sm font-semibold text-muted-foreground mb-4">ACESSOS RÁPIDOS PARA TESTES</h3>
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button variant="outline" onClick={() => handleQuickLogin('superadmin@clinica.com')}>Super Admin</Button>
                <Button variant="outline" onClick={() => handleQuickLogin('dr.saude@clinica.com')}>Admin</Button>
                <Button variant="outline" onClick={() => handleQuickLogin('joao.pereira@clinica.com')}>Profissional</Button>
             </div>
             <p className="text-center lg:text-left text-xs text-muted-foreground mt-3">Use a palavra-passe: <code className="font-mono bg-secondary px-1 py-0.5 rounded">password</code></p>
          </div>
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
                  className="mt-1"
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
                  className="mt-1"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button type="submit" className="w-full !mt-6">Entrar</Button>
            </form>
             <div className="text-center mt-4 space-x-2">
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