import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ClientPortalLogin = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    const portalPassword = localStorage.getItem('clientPortalPassword') || 'cliente2025';
    
    if (password === portalPassword) {
      sessionStorage.setItem('clientAuthenticated', 'true');
      toast({
        title: '✅ Acesso concedido!',
        description: 'Bem-vindo(a) ao Portal do Cliente.',
      });
      navigate('/portal/exames');
    } else {
      toast({
        title: '❌ Palavra-passe incorreta!',
        description: 'Por favor, verifique a palavra-passe e tente novamente.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-background p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="Fundo de clínica geral e de família moderna e minimalista"
          src="https://images.unsplash.com/photo-1675473086331-bfd4aebb45ac" />
        <div className="absolute inset-0 bg-background/90"></div> {/* Ajustado para um overlay mais suave */}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
      <img src="/dr.alena.png" alt="Logo" style={{ height: '3.5rem' }} className="mx-auto mb-4" />
          <h1 className="text-3xl font-bold gradient-text">Portal do Cliente</h1>
          <p className="text-muted-foreground mt-2">Aceda aos seus resultados de forma segura.</p>
        </div>

        <div className="metric-card rounded-2xl p-8 shadow-xl"> {/* Sombra mais proeminente */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label htmlFor="password">Palavra-passe de Aceder</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Insira a palavra-passe geral fornecida pela clínica para aceder ao portal.
              </p>
            </div>
            <Button type="submit" className="w-full">Entrar no Portal</Button>
          </form>
        </div>
         <div className="text-center mt-6">
            <Button variant="link" onClick={() => navigate('/')}>Voltar ao Login de Colaborador</Button>
        </div>
      </motion.div>
    </div>
  );
};

export default ClientPortalLogin;