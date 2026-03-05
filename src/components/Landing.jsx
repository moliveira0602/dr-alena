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

const FeatureCard = ({ icon: Icon, title, description }) => (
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
      name: 'Clínica Saúde da Família',
      quote:
        'A plataforma simplificou por completo a nossa rotina: marcações, histórico e faturação no mesmo sítio.',
    },
    {
      name: 'Dr. Pereira',
      quote:
        'Relatórios claros e agenda inteligente. Reduzimos faltas e melhoramos o acompanhamento dos pacientes.',
    },
    {
      name: 'Centro Médico Familiar',
      quote:
        'Experiência leve e moderna para equipa e pacientes. Adoção foi imediata.',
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
      <header className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-5 flex items-center justify-between">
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
          <Button asChild variant="default">
            <Link to="/login">Login</Link>
          </Button>
        </div>
      </header>

      {/* Scroll Menu (aparece ao descer) */}
      {showScrollMenu && (
        <div className="fixed top-4 left-0 right-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="metric-card rounded-full px-3 py-2 border backdrop-blur bg-background/80">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <a href="#inicio" aria-label="Ir ao início">
                    <img src="/dr.alena.png" alt="Dr. Alena" className="h-8 w-auto object-contain shrink-0" />
                  </a>
                </div>

                {/* Menu (mesma linha do menu estático) */}
                <nav aria-label="Navegação por secções" className="hidden md:flex items-center gap-5 text-sm">
                  {sections.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleNavigate(s.id)}
                      className={`px-3 py-1.5 rounded-full transition-colors ${
                        activeSection === s.id
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      aria-current={activeSection === s.id ? 'page' : undefined}
                    >
                      {s.label}
                    </button>
                  ))}
                  {/* Contacto no mesmo grupo do menu */}
                  <Link to="/contact#top" className="px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground">
                    Contacto
                  </Link>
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
                      <button
                        type="button"
                        onClick={() => handleNavigate(s.id)}
                        className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                          activeSection === s.id
                            ? 'bg-primary/10 text-primary'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                        aria-current={activeSection === s.id ? 'page' : undefined}
                      >
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
          <div className="bg-gradient-to-br from-primary/20 via-transparent to-primary/10 w-full h-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20 grid grid-cols-1 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4 mx-auto">
              <Stethoscope className="w-4 h-4" />
              Plataforma para clínica geral e de família
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold gradient-text leading-tight">
              Gestão moderna para a sua prática clínica.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Agenda, pacientes, faturação e relatórios — tudo num só lugar, com uma experiência leve e eficiente.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Button asChild>
                <Link to="/login">Entrar</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="#features">Ver funcionalidades</Link>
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6">
        <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
          <img src="/tela-lp.png" alt="Mock da landing page" className="w-full h-auto object-cover" />
        </div>
      </section>
      
      
      {/* Sobre */}
      <section id="sobre" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="metric-card rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
            <div className="bg-gradient-to-br from-primary/10 via-transparent to-primary/10 w-full h-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
                <Stethoscope className="w-4 h-4" />
                Feito para clínicas de família
              </div>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">Sobre a plataforma</h2>
              <p className="text-muted-foreground mt-3">
                Criada para clínicas de medicina geral e familiar, a plataforma integra agenda, gestão de pacientes,
                documentos e faturação com uma experiência moderna, segura e eficiente. Facilita o dia a dia da equipa,
                reduz faltas e melhora o acompanhamento dos pacientes com relatórios claros.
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            A sua saúde <br />
            <span className="gradient-text">Nossa promessa</span>
          </h2>
          <div className="md:text-right">
            <p className="text-muted-foreground max-w-sm mb-4">Médicos experientes, acesso fácil e cuidado que coloca você em primeiro lugar.</p>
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
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
            <ClipboardList className="w-4 h-4" />
            Funcionalidades-chave
          </div>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mt-3">Funcionalidades</h2>
          <div className="h-1 w-16 bg-primary rounded-full mt-3" />
          <p className="text-muted-foreground mt-2">Tudo o que precisa para gerir a sua clínica com excelência.</p>
        </div>
        <div className="rounded-2xl border border-border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard icon={CalendarDays} title="Agenda Inteligente" description="Marque, reagende e organize consultas com facilidade e notificações." />
            <FeatureCard icon={Users} title="Gestão de Pacientes" description="Histórico clínico, contactos e registos centralizados, de forma segura." />
            <FeatureCard icon={FileText} title="Documentos e Formulários" description="Modelos personalizáveis para consentimentos, pedidos e relatórios." />
            <FeatureCard icon={BarChart3} title="Financeiro e Relatórios" description="Faturação clara e métricas úteis para decisões informadas." />
          </div>
        </div>
      </section>

      

      {/* Recursos */}
      <section id="recursos" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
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
                <h3 className="text-lg font-bold">Segurança e Privacidade</h3>
                <p className="text-muted-foreground mt-1">Controlo de acesso por perfil e armazenamento seguro de informação clínica.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center shadow-sm ring-1 ring-indigo-200/60 shrink-0">
                <BarChart3 aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Relatórios e Métricas</h3>
                <p className="text-muted-foreground mt-1">Indicadores essenciais para decisões, acompanhamento e performance da clínica.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 text-white flex items-center justify-center shadow-sm ring-1 ring-sky-200/60 shrink-0">
                <Stethoscope aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Portal do Paciente</h3>
                <p className="text-muted-foreground mt-1">Acesso simplificado a marcações, documentos e comunicação com a clínica.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      

      {/* Pacientes reais. Histórias reais. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12">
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

      

      {/* Subscrições */}
      <section id="subscricoes" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Subscrições</h2>
          <p className="text-muted-foreground mt-2">Escolha o plano que se adapta à sua clínica.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Essencial */}
          <div className="group metric-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Essencial</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Início</span>
            </div>
            <p className="text-muted-foreground mt-2">Agenda e gestão básica de pacientes.</p>
            <div className="mt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight">€19</span>
                <span className="text-sm text-muted-foreground">/ mês</span>
              </div>
              <p className="text-xs text-muted-foreground">Para clínicas a iniciar operações.</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Agenda inteligente
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Registo de pacientes
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Documentos básicos
              </li>
            </ul>
            <Button variant="outline" className="w-full mt-6" aria-label="Saber mais sobre o plano Essencial">Saber mais</Button>
          </div>

          {/* Profissional - recomendado */}
          <div className="group metric-card rounded-2xl p-6 border-2 border-primary bg-primary/5 shadow-sm relative hover:shadow-lg transition-shadow">
            <span className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs">Popular</span>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Profissional</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Recomendado</span>
            </div>
            <p className="text-muted-foreground mt-2">Relatórios, formulários e financeiro.</p>
            <div className="mt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight">€39</span>
                <span className="text-sm text-muted-foreground">/ mês</span>
              </div>
              <p className="text-xs text-muted-foreground">Equilíbrio entre ferramentas e custo.</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-primary" /> Tudo do Essencial
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-primary" /> Modelos de formulários
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-primary" /> Relatórios e faturação
              </li>
            </ul>
            <Button className="w-full mt-6" aria-label="Subscrever plano Profissional">Subscrever</Button>
          </div>

          {/* Clínica */}
          <div className="group metric-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Clínica</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Avançado</span>
            </div>
            <p className="text-muted-foreground mt-2">Portal do paciente e suporte dedicado.</p>
            <div className="mt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight">€79</span>
                <span className="text-sm text-muted-foreground">/ mês</span>
              </div>
              <p className="text-xs text-muted-foreground">Para clínicas com maior volume.</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Tudo do Profissional
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Portal do paciente
              </li>
              <li className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Suporte prioritário
              </li>
            </ul>
            <Button variant="outline" className="w-full mt-6" aria-label="Contactar sobre o plano Clínica">Contactar</Button>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (movido para antes do FAQ) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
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

function TestimonialsCarousel({ items }) {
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
      q: 'Para quem é a plataforma?',
      a: 'Clínicas de medicina geral e familiar que precisam de uma gestão moderna, unificando agenda, pacientes e faturação.',
    },
    {
      q: 'Como funciona a segurança dos dados?',
      a: 'Seguimos boas práticas de segurança e privacidade, com permissões por perfil e armazenamento seguro de informação clínica.',
    },
    {
      q: 'Consigo personalizar modelos de documentos?',
      a: 'Sim. Pode criar e ajustar consentimentos, pedidos e relatórios conforme o seu fluxo de trabalho.',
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