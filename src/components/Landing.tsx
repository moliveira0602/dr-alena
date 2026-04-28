import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CalendarDays, Users, FileText, BarChart3, ShieldCheck, Stethoscope, ChevronLeft, ChevronRight, ArrowUpRight, ClipboardList, CalendarCheck, HeartPulse, Star, CheckCircle } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Disclosure } from '@headlessui/react';
import useEmblaCarousel from 'embla-carousel-react';
// HeroImage removida conforme solicitação
import Footer from './Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="metric-card rounded-2xl p-6 card-hover"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
    </div>
    <p className="text-muted-foreground">{description}</p>
  </motion.div>
);

export default function Landing() {
  const testimonials = [
    {
      name: 'Clínica HealthCare Prime',
      quote:
        'A Dr. Alena redefiniu a nossa eficiência operacional. A integração entre agenda clínica e faturação é impecável.',
    },
    {
      name: 'Dr. Ricardo Silva',
      quote:
        'A clareza dos relatórios e a inteligência do fluxo de trabalho permitiram-nos focar 100% no acompanhamento do paciente.',
    },
    {
      name: 'Centro Clínico Integrado',
      quote:
        'Uma interface de alta fidelidade que combina robustez técnica com uma experiência de utilizador sem precedentes.',
    },
  ];

  // Scroll menu / scrollspy
  const sections = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'features', label: 'Funcionalidades' },
    { id: 'recursos', label: 'Recursos' },
    { id: 'subscricoes', label: 'Subscrições' },
    { id: 'faqs', label: 'FAQs' },
  ];
  const [activeSection, setActiveSection] = useState('inicio');
  const [showScrollMenu, setShowScrollMenu] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          // Pick the section closest to the top
          visible.sort(
            (a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top
          );
          setActiveSection(visible[0].target.id);
        }
      },
      {
        // Tune when a section is considered active
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setShowScrollMenu(y > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP animations: hero, section titles, cards
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero title and CTA
    gsap.fromTo(
      '#inicio .gradient-text',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
    gsap.fromTo(
      '#inicio .mt-8',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power2.out' }
    );

    // Section titles fade-up on scroll
    const titles = gsap.utils.toArray('section h2.gradient-text');
    titles.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Cards fade-up on scroll
    const cards = gsap.utils.toArray('.metric-card');
    cards.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="#inicio" aria-label="Ir ao início">
            <img src="/dr.alena.png" alt="Dr. Alena" className="h-10 w-auto object-contain" />
          </a>
        </div>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          <a href="#inicio" className="hover:text-foreground">Inicio</a>
          <a href="#sobre" className="hover:text-foreground">Sobre</a>
          <a href="#features" className="hover:text-foreground">Funcionalidades</a>
          <a href="#subscricoes" className="hover:text-foreground">Subscrições</a>
          <a href="#recursos" className="hover:text-foreground">Recursos</a>
          <a href="#faqs" className="hover:text-foreground">FAQs</a>
          <Link to="/contact#top" className="hover:text-foreground">Contacto</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden sm:flex">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild variant="default">
            <Link to="/signup">Registar Clínica</Link>
          </Button>
        </div>
      </header>

      {/* Scroll Menu (aparece ao descer) */}
      {showScrollMenu && (
        <div className="fixed top-6 left-0 right-0 z-40 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-background/70 backdrop-blur-xl rounded-full px-6 py-2 border border-white/10 shadow-2xl shadow-primary/10 ring-1 ring-primary/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a href="#inicio" aria-label="Ir ao início">
                    <img src="/dr.alena.png" alt="Dr. Alena" className="h-8 w-auto object-contain shrink-0" />
                  </a>
                </div>

                <nav aria-label="Navegação por secções" className="hidden md:flex items-center gap-1 text-sm">
                  {sections.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleNavigate(s.id)}
                      className={`px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                        activeSection === s.id
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      aria-current={activeSection === s.id ? 'page' : undefined}
                    >
                      {s.label}
                    </button>
                  ))}
                </nav>

                <div className="flex items-center gap-3">
                  <Button asChild size="sm" className="rounded-full px-5">
                    <Link to="/login">Login</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
          <div className="bg-gradient-to-br from-primary/20 via-transparent to-primary/10 w-full h-full" />
        </div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20 grid grid-cols-1 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4 mx-auto">
              <Stethoscope className="w-4 h-4" />
              A excelência operacional que a sua clínica merece
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-[-0.06em] leading-[0.9] text-foreground mb-6">
              Gestão inteligente para a <br className="hidden md:block" /> medicina de família.
            </h1>
            <p className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Uma plataforma de alta fidelidade que integra cada detalhe da sua prática — da agenda inteligente à faturação automatizada — permitindo-lhe focar-se no que realmente importa: o paciente.
            </p>
            <div className="mt-12 flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg shadow-xl shadow-primary/20">
                <Link to="/signup">Criar conta grátis</Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="rounded-full px-10 h-14 text-lg bg-card/50">
                <Link to="/login">Aceder à conta</Link>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-muted-foreground justify-center">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Segurança e privacidade</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                <span>Relatórios claros</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      

      {/* CTA Intermédio — movido para antes do Footer */}

      {/* Ilustração da Plataforma — removida conforme solicitação */}

      {/* Telas da Plataforma — removido conforme solicitação */}

      {/* Imagem abaixo da hero */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-6">
        <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
          <img src="/tela-lp.png" alt="Mock da landing page" className="w-full h-auto object-cover" />
        </div>
      </section>
      
      
      {/* Sobre */}
      <section id="sobre" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="metric-card rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
            <div className="bg-gradient-to-br from-primary/10 via-transparent to-primary/10 w-full h-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
                <Stethoscope className="w-4 h-4" />
                Experiência centrada no médico
              </div>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">Redefina o fluxo da sua clínica</h2>
              <p className="text-muted-foreground mt-3">
                Desenvolvida especificamente para a medicina geral e familiar, a Dr. Alena elimina a fricção administrativa através de uma interface intuitiva e robusta. Transforme dados em decisões e marcações em relações de confiança através de um ecossistema digital seguro e eficiente.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2 text-foreground">
                  <CheckCircle className="w-5 h-5 text-primary" /> Agenda integrada e notificações
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <CheckCircle className="w-5 h-5 text-primary" /> Gestão de pacientes centralizada
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <CheckCircle className="w-5 h-5 text-primary" /> Financeiro e relatórios claros
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="metric-card rounded-xl p-5 text-center">
                <p className="text-sm text-muted-foreground">Clínicas ativas</p>
                <p className="text-3xl font-bold text-foreground">+50</p>
              </div>
              <div className="metric-card rounded-xl p-5 text-center">
                <p className="text-sm text-muted-foreground">Onboarding médio</p>
                <p className="text-3xl font-bold text-foreground">48h</p>
              </div>
              <div className="metric-card rounded-xl p-5 text-center">
                <p className="text-sm text-muted-foreground">Profissionais ativos</p>
                <p className="text-3xl font-bold text-foreground">200+</p>
              </div>
              <div className="metric-card rounded-xl p-5 text-center">
                <p className="text-sm text-muted-foreground">Satisfação média</p>
                <p className="text-3xl font-bold text-foreground">4.8/5</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sua saúde, nossa promessa */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            O cuidado do paciente <br />
            <span className="gradient-text">Elevado ao próximo nível</span>
          </h2>
          <div className="md:text-right">
            <p className="text-muted-foreground max-w-sm mb-4">Combinamos rigor clínico com tecnologia de ponta para criar um ambiente onde a eficiência e a humanização coexistem.</p>
            <Link to="/contact#top">
              <Button className="rounded-full">Comece hoje</Button>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="relative group">
            <img
              src="/tela-medico.jpg"
              alt="Médicos de confiança"
              loading="lazy"
              decoding="async"
              className="rounded-xl w-full h-64 object-cover ring-1 ring-border shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <h3 className="font-bold text-xl mt-4">Médicos de confiança</h3>
            <p className="text-muted-foreground mt-2">Especialistas certificados que cuidam de você.</p>
          </div>
          {/* Card 2 */}
          <div className="relative group">
            <img
              src="/tela-inteligente.png"
              alt="Agenda inteligente"
              loading="lazy"
              decoding="async"
              className="rounded-xl w-full h-64 object-cover ring-1 ring-border shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <h3 className="font-bold text-xl mt-4">Agenda inteligente</h3>
            <p className="text-muted-foreground mt-2">Otimiza horários, reduz faltas e facilita a rotina.</p>
          </div>
          {/* Card 3 */}
          <div className="relative group">
            <img
              src="/tela-medical.jpg"
              alt="Cuidado personalizado"
              loading="lazy"
              decoding="async"
              className="rounded-xl w-full h-64 object-cover ring-1 ring-border shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <h3 className="font-bold text-xl mt-4">Cuidado personalizado</h3>
            <p className="text-muted-foreground mt-2">Planos ajustados a cada etapa da vida.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
            <ClipboardList className="w-4 h-4" />
            Funcionalidades-chave
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-3">Funcionalidades</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mt-6" />
          <p className="text-xl text-muted-foreground mt-4">Tudo o que precisa para gerir a sua clínica com excelência.</p>
        </div>
        <div className="rounded-2xl border border-border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard icon={CalendarDays} title="Fluxo de Trabalho Inteligente" description="Otimização algorítmica de horários e lembretes automatizados para reduzir drasticamente as faltas." />
            <FeatureCard icon={Users} title="Ecossistema do Paciente" description="Histórico clínico digital unificado com visualização cronológica e acesso rápido a dados vitais." />
            <FeatureCard icon={FileText} title="Inteligência Documental" description="Automatização de formulários e consentimentos com modelos dinâmicos adaptados à sua especialidade." />
            <FeatureCard icon={BarChart3} title="Performance Operacional" description="Análise preditiva de faturação e métricas de desempenho em tempo real para uma gestão baseada em dados." />
          </div>
        </div>
      </section>

      

      {/* Recursos */}
      <section id="recursos" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Recursos</h2>
          <p className="text-muted-foreground mt-2">Capacidades que sustentam uma operação clínica moderna.</p>
        </div>
        <div className="rounded-2xl p-6 bg-primary/5 border border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-card border border-border p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-sm ring-1 ring-emerald-200/60 shrink-0">
                <ShieldCheck aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Soberania de Dados</h3>
                <p className="text-muted-foreground mt-1">Encriptação de nível militar e protocolos rigorosos de privacidade e conformidade clínica.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center shadow-sm ring-1 ring-indigo-200/60 shrink-0">
                <BarChart3 aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Métricas de Valor</h3>
                <p className="text-muted-foreground mt-1">Transforme a complexidade operacional em indicadores claros de performance e saúde financeira.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 text-white flex items-center justify-center shadow-sm ring-1 ring-sky-200/60 shrink-0">
                <Stethoscope aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Conectividade de Cuidado</h3>
                <p className="text-muted-foreground mt-1">Portal integrado para pacientes, facilitando a autonomia e a comunicação contínua com a clínica.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      

      {/* Pacientes reais. Histórias reais. */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Pacientes reais. Histórias reais.</h2>
          <p className="text-muted-foreground mt-2">Depoimentos que refletem a experiência de quem confia em nós.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {quote:'Atendimento rápido e humano. Recomendo a toda a família.', author:'Mariana'},
            {quote:'Relatórios claros e comunicação simples com a equipa.', author:'Carlos'},
            {quote:'Fiquei impressionado com a organização e a segurança.', author:'Ana'},
          ].map((t,idx)=> (
            <div key={idx} className="metric-card rounded-2xl p-6">
              <div className="flex items-center gap-1 text-primary mb-2">
                {[...Array(5)].map((_,i)=> <Star key={i} className="w-4 h-4" />)}
              </div>
              <p className="text-foreground">“{t.quote}”</p>
              <p className="text-muted-foreground text-sm mt-2">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>

      

      {/* Subscrições / Soluções */}
      <section id="subscricoes" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
            <ShieldCheck className="w-4 h-4" />
            Planos Adaptados à Sua Escala
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Soluções por Medida</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            A Dr. Alena não é um software de prateleira. É uma infraestrutura personalizada para a sua prática médica. Contacte-nos para uma proposta exclusiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Essential */}
          <div className="group metric-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Essential</h3>
              <p className="text-muted-foreground text-sm mt-2">Para consultórios e médicos independentes.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">Sob Consulta</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              {['Agenda Inteligente', 'Fichas Clínicas Digitais', 'Faturação Certificada', 'Suporte Via Email'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="w-full py-6 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Link to="/contact#top">Solicitar Proposta</Link>
            </Button>
          </div>

          {/* Premium - Destaque */}
          <div className="group metric-card rounded-3xl p-8 border-2 border-primary bg-primary/[0.03] shadow-xl relative flex flex-col transform md:scale-105 transition-all duration-500">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full tracking-widest uppercase">
              Recomendado
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-primary">Premium</h3>
              <p className="text-muted-foreground text-sm mt-2">Personalização total para clínicas em expansão.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">Customizado</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow text-sm">
              {['Tudo no Essential', 'Portal do Paciente Dedicado', 'Módulo de Teleconsulta', 'Gestão Financeira Avançada', 'Suporte Prioritário 24/7'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full py-6 rounded-xl shadow-lg shadow-primary/20">
              <Link to="/contact#top">Consultar Especialista</Link>
            </Button>
          </div>

          {/* Enterprise */}
          <div className="group metric-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Hospitalar</h3>
              <p className="text-muted-foreground text-sm mt-2">Infraestrutura robusta para grupos médicos.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">Enterprise</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow text-sm">
              {['Infraestrutura Dedicada', 'Integração de APIs / HL7', 'Formação On-site da Equipa', 'Gestor de Conta Exclusivo', 'SLA Garantido'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="w-full py-6 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Link to="/contact#top">Falar com Vendas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (movido para antes do FAQ) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Depoimentos</h2>
          <p className="text-muted-foreground mt-2">O que profissionais e clínicas dizem.</p>
        </div>
        <TestimonialsCarousel items={testimonials} />
      </section>
      {/* FAQ */}
      <section id="faqs" className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">Perguntas Frequentes</h2>
          <p className="text-muted-foreground mt-2">Esclareça dúvidas comuns sobre a plataforma.</p>
        </div>
        <div className="prose prose-invert max-w-none">
          <FAQ />
        </div>
      </section>

      {/* CTA ao final removido (reposicionado acima) */}

      {/* CTA final removido conforme solicitação */}

      {/* Footer */}
      <Footer />
    </div>
  );
}

interface TestimonialItem {
  name: string;
  quote: string;
}

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-8">
          {items.map((t, i) => (
            <div key={i} className="min-w-[320px] md:min-w-[420px] lg:min-w-[480px]">
              <div className="metric-card rounded-2xl p-8 h-full flex flex-col justify-center">
                <p className="text-foreground text-lg md:text-xl leading-relaxed text-center">“{t.quote}”</p>
                <p className="text-muted-foreground mt-4 text-center">— {t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Anterior
        </Button>
        <div className="flex items-center gap-2">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi && emblaApi.scrollTo(idx)}
              className={`h-2 w-2 rounded-full ${selectedIndex === idx ? 'bg-primary' : 'bg-muted'} transition-colors`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => emblaApi && emblaApi.scrollNext()}
          className="flex items-center gap-2"
        >
          Próximo
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function FAQ() {
  const faqs = [
    {
      q: 'Para quem é indicada a plataforma Dr. Alena?',
      a: 'A Dr. Alena foi desenhada para médicos e clínicas de medicina geral e familiar que exigem uma gestão de alta performance, unificando fluxos clínicos, administrativos e financeiros num ecossistema digital coeso.',
    },
    {
      q: 'Como é garantida a segurança e integridade dos dados?',
      a: 'Implementamos protocolos rigorosos de encriptação e soberania de dados, assegurando conformidade total com as normas de privacidade clínica e controlo granular de acessos por perfil profissional.',
    },
    {
      q: 'É possível personalizar os fluxos documentais?',
      a: 'Sim. A plataforma oferece inteligência documental avançada, permitindo a criação e ajuste dinâmico de modelos de consentimentos, relatórios e fichas clínicas para se adaptarem perfeitamente à sua prática.',
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => (
        <Disclosure key={idx}>
          {({ open }) => (
            <div className="rounded-xl border border-border overflow-hidden">
              <Disclosure.Button className="w-full text-left px-4 py-4 flex items-center justify-between">
                <span className="font-medium text-foreground">{item.q}</span>
                <span className="text-sm text-muted-foreground">{open ? '–' : '+'}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 py-4 text-muted-foreground">
                {item.a}
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}