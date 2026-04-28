import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Footer from '@/components/Footer';
import { Phone, Mail, CalendarDays, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/use-toast';

function Contact() {
  const sections = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'features', label: 'Funcionalidades' },
    { id: 'recursos', label: 'Recursos' },
    { id: 'subscricoes', label: 'Subscrições' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const [showScrollMenu, setShowScrollMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setShowScrollMenu(y > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    accept: false,
  });
  const [status, setStatus] = useState({ success: false, error: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ success: false, error: '' });

    if (!form.name || !form.email || !form.message) {
      setStatus({ success: false, error: 'Por favor, preencha nome, email e mensagem.' });
      setIsLoading(false);
      return;
    }
    if (!form.accept) {
      setStatus({ success: false, error: 'É necessário aceitar a política de privacidade.' });
      setIsLoading(false);
      return;
    }

    try {
      const { error: insertError } = await supabase
        .from('contact_messages')
        .insert([{
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        }]);

      if (insertError) throw insertError;

      // Enviar email via PHP (opcional/adicional)
      try {
        await fetch('/send_email.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      } catch (phpErr) {
        console.warn('Erro ao disparar email via PHP, mas os dados foram guardados no Supabase:', phpErr);
      }

      setStatus({ success: true, error: '' });
      setForm({ name: '', email: '', subject: '', message: '', accept: false });
      
      toast({
        title: "✅ Mensagem Enviada",
        description: "Agradecemos o seu contacto. Responderemos em breve.",
      });
    } catch (err: any) {
      console.error('Erro ao enviar mensagem:', err);
      setStatus({ success: false, error: 'Ocorreu um erro ao enviar a sua mensagem. Por favor, tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Contacto | Dr. Alena</title>
        <meta name="description" content="Entre em contacto para dúvidas, agendamentos e informações." />
      </Helmet>

      {/* Header (igual ao da LP) */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/#inicio" aria-label="Ir ao início">
            <img src="/dr.alena.png" alt="Dr. Alena" className="h-10 w-auto object-contain" />
          </a>
        </div>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          <a href="/#inicio" className="hover:text-foreground">Inicio</a>
          <a href="/#sobre" className="hover:text-foreground">Sobre</a>
          <a href="/#features" className="hover:text-foreground">Funcionalidades</a>
          <a href="/#subscricoes" className="hover:text-foreground">Subscrições</a>
          <a href="/#recursos" className="hover:text-foreground">Recursos</a>
          <a href="/#faqs" className="hover:text-foreground">FAQs</a>
          <Link to="/contact#top" className="hover:text-foreground">Contacto</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="default">
            <Link to="/login">Login</Link>
          </Button>
        </div>
      </header>

      {/* Menu sticky (idêntico à LP) */}
      {showScrollMenu && (
        <div className="fixed top-4 left-0 right-0 z-40">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="metric-card rounded-full px-3 py-2 border backdrop-blur bg-background/80">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <a href="/#inicio" aria-label="Ir ao início">
                    <img src="/dr.alena.png" alt="Dr. Alena" className="h-8 w-auto object-contain shrink-0" />
                  </a>
                </div>

                {/* Menu */}
                <nav aria-label="Navegação por secções" className="hidden md:flex items-center gap-5 text-sm">
                  <a href="/#inicio" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Inicio</a>
                  <a href="/#sobre" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Sobre</a>
                  <a href="/#features" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Funcionalidades</a>
                  <a href="/#subscricoes" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Subscrições</a>
                  <a href="/#recursos" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Recursos</a>
                  <a href="/#faqs" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">FAQs</a>
                  <Link to="/contact#top" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">Contacto</Link>
                </nav>

                {/* Ações (Login) */}
                <div className="flex items-center gap-3">
                  <Button asChild size="sm">
                    <Link to="/login">Login</Link>
                  </Button>
                </div>
              </div>

              {/* Menu mobile scrollável */}
              <nav aria-label="Navegação por secções" className="md:hidden mt-2">
                <ul className="flex items-center gap-2 overflow-x-auto">
                  {sections.map((s) => (
                    <li key={s.id} className="shrink-0">
                      <a
                        href={`/#${s.id}`}
                        className="px-3 py-1.5 text-sm rounded-full text-muted-foreground hover:text-foreground"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                  <li className="shrink-0">
                    <Link to="/contact#top" className="px-3 py-1.5 text-sm rounded-full text-muted-foreground hover:text-foreground">Contacto</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Hero sem imagem */}
      <section className="bg-primary/5 border-b border-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
          <div className="grid gap-8 items-center">
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-extrabold gradient-text">Fale connosco</h1>
              <p className="text-muted-foreground mt-3 md:mt-4 max-w-xl mx-auto">
                Estamos aqui para ajudar. Envie-nos uma mensagem para dúvidas,
                informações sobre planos ou para agendar uma consulta.
              </p>
              <div className="mt-6 flex justify-center">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>contacto@dralena.online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário completo */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14">
        <div className="rounded-2xl border border-border p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold gradient-text">Envie a sua mensagem</h2>
          <p className="text-muted-foreground mt-2">Responderemos o mais breve possível.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nome</Label>
                <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Ex.: Ana Costa" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Ex.: ana@exemplo.com" />
              </div>
            </div>
            <div>
              <Label htmlFor="subject">Assunto</Label>
              <Input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Ex.: Dúvidas sobre planos" />
            </div>
            <div>
              <Label htmlFor="message">Mensagem</Label>
              <Textarea id="message" name="message" value={form.message} onChange={handleChange} rows={6} placeholder="Escreva a sua mensagem" />
            </div>
            <div className="flex items-center gap-2">
              <input id="accept" name="accept" type="checkbox" checked={form.accept} onChange={handleChange} className="h-4 w-4 rounded border-border" />
              <Label htmlFor="accept">Aceito a política de privacidade</Label>
            </div>

            {status.error && (
              <div className="rounded-md bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3">
                {status.error}
              </div>
            )}
            {status.success && (
              <div className="rounded-md bg-emerald-600/10 border border-emerald-600/30 text-emerald-700 px-4 py-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Mensagem enviada com sucesso!
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={isLoading} className="min-w-[160px]">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    A enviar...
                  </>
                ) : (
                  'Enviar mensagem'
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => setForm({ name: '', email: '', subject: '', message: '', accept: false })}>
                Limpar
              </Button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;