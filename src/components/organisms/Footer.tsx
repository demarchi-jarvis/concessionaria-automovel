import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/utils'

const LINKS = {
  veiculos: [
    { label: 'Toyota', href: '#' },
    { label: 'Honda', href: '#' },
    { label: 'Volkswagen', href: '#' },
    { label: 'Ver estoque completo', href: '#estoque' },
  ],
  servicos: [
    { label: 'Financiamento', href: '#financiamento' },
    { label: 'Avaliação de seminovos', href: '#' },
    { label: 'Revisão e manutenção', href: '#' },
    { label: 'Seguros', href: '#' },
  ],
  empresa: [
    { label: 'Sobre nós', href: '#' },
    { label: 'Depoimentos', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Trabalhe conosco', href: '#' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" className="bg-navy-900 border-t border-border-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-action animate-pulse-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-action/50" />
              </div>
              <span className="font-serif text-2xl text-text-inverted">AutoPrime</span>
            </div>
            <p className="font-sans text-body-md text-text-muted max-w-xs leading-relaxed mb-6">
              Concessionária premium com os melhores veículos Toyota, Honda e Volkswagen.
              Excelência em cada detalhe.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a
                href={buildWhatsAppLink('Olá! Gostaria de falar com um consultor.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-sm text-text-muted
                  hover:text-action transition-colors group min-h-[44px]"
              >
                <Phone size={15} strokeWidth={1} className="text-action shrink-0" />
                (11) 9 9999-9999
              </a>
              <div className="flex items-center gap-3 font-sans text-sm text-text-muted">
                <Mail size={15} strokeWidth={1} className="text-action shrink-0" />
                contato@autoprime.com.br
              </div>
              <div className="flex items-start gap-3 font-sans text-sm text-text-muted">
                <MapPin size={15} strokeWidth={1} className="text-action shrink-0 mt-0.5" />
                <span>Av. Paulista, 1000 – Bela Vista<br />São Paulo, SP – CEP 01310-100</span>
              </div>
              <div className="flex items-center gap-3 font-sans text-sm text-text-muted">
                <Clock size={15} strokeWidth={1} className="text-action shrink-0" />
                Seg–Sex 8h–19h · Sáb 8h–17h
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-mono text-tech-sm text-action uppercase tracking-widest mb-5">
              Veículos
            </h3>
            <ul className="space-y-2.5">
              {LINKS.veiculos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-text-muted hover:text-text-inverted
                      transition-colors duration-200 min-h-[44px] inline-flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-tech-sm text-action uppercase tracking-widest mb-5">
              Serviços
            </h3>
            <ul className="space-y-2.5">
              {LINKS.servicos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-text-muted hover:text-text-inverted
                      transition-colors duration-200 min-h-[44px] inline-flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-tech-sm text-action uppercase tracking-widest mb-5">
              Empresa
            </h3>
            <ul className="space-y-2.5">
              {LINKS.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-text-muted hover:text-text-inverted
                      transition-colors duration-200 min-h-[44px] inline-flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-14 pt-8 border-t border-border-dark">
          <p className="font-mono text-tech-sm text-text-muted">
            © {currentYear} AutoPrime Concessionária. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="font-mono text-tech-sm text-text-muted hover:text-text-inverted transition-colors"
            >
              Privacidade
            </Link>
            <Link
              href="#"
              className="font-mono text-tech-sm text-text-muted hover:text-text-inverted transition-colors"
            >
              Termos
            </Link>
            <Link
              href="#"
              className="font-mono text-tech-sm text-text-muted hover:text-text-inverted transition-colors"
            >
              LGPD
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
