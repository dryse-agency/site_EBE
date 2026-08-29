'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteData } from '@/lib/site-data';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#inicio" aria-label="EBE Distribuidora — início">
          <span className="brand-mark">EBE</span>
          <span>
            <strong>{siteData.name}</strong>
            <small>Empório Bem Estar</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {siteData.navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a className="button button-small header-cta" href={siteData.links.maps} target="_blank" rel="noopener noreferrer">
          Visitar a loja <ArrowRight aria-hidden="true" size={17} />
        </a>

        <Button
          className="mobile-menu-button"
          variant="outline"
          size="icon-lg"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" />
        </Button>

        {open && createPortal((
          <div className="mobile-menu-layer">
            <button className="mobile-menu-overlay" aria-label="Fechar menu" onClick={() => setOpen(false)} />
            <aside className="mobile-sheet" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Menu de navegação">
              <Button
                ref={closeButtonRef}
                className="mobile-menu-close"
                variant="ghost"
                size="icon-lg"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden="true" />
              </Button>
              <div className="mobile-sheet-header">
                <strong>EBE Distribuidora</strong>
                <p>Vitaminas, suplementos e produtos naturais.</p>
              </div>
              <nav className="mobile-nav" aria-label="Navegação mobile">
                {siteData.navigation.map((item, index) => (
                  <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                    <span>0{index + 1}</span>{item.label}
                  </a>
                ))}
              </nav>
              <a className="button mobile-sheet-cta" href={siteData.links.maps} target="_blank" rel="noopener noreferrer">
                Como chegar <ArrowRight aria-hidden="true" size={18} />
              </a>
            </aside>
          </div>
        ), document.body)}
      </div>
    </header>
  );
}
