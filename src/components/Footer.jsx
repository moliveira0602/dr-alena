import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t mt-0">
      {/* CTA acima do footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="my-8 md:my-12 rounded-2xl border border-border bg-primary/10">
          <div className="px-6 md:px-10 py-10 md:py-12 text-center">
        <h3 className="text-xl md:text-2xl font-bold text-foreground">Marque já a sua consulta.</h3>
        <p className="text-muted-foreground mt-2">Rápido e simples, com horários flexíveis pensados para si.</p>
            <div className="mt-6">
              <Button asChild>
                <Link to="/contact#top">Fale connosco</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Coluna 1: Marca e social */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/dr.alena.png" alt="Dr. Alena" className="h-10 w-auto object-contain" />
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Na Dr. Alena, o seu cuidado é simples, humano e eficiente. Estamos aqui para ajudar a gerir a sua clínica.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" aria-label="Instagram" className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Ligações rápidas */}
          <div>
            <h4 className="font-semibold">Ligações rápidas</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#sobre" className="hover:text-foreground">Sobre</a></li>
              <li><a href="#features" className="hover:text-foreground">Funcionalidades</a></li>
              <li><a href="#subscricoes" className="hover:text-foreground">Subscrições</a></li>
              <li><Link to="/contact#top" className="hover:text-foreground">Contacto</Link></li>
              <li><Link to="/login" className="hover:text-foreground">Login</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Contactos */}
          <div>
            <h4 className="font-semibold">Contactos</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Lisboa, Portugal</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +351 900 000 000</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> contacto@dra-alena.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {currentYear} Dr. Alena. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://etos.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Etos.pt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;