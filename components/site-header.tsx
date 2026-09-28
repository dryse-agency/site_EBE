'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { siteData } from '@/lib/site-data';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(true);

  const closeMenu = (restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const triggerButton = triggerButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = document.getElementById('mobile-navigation');
      const items = dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!items?.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      if (restoreFocusRef.current) {
        requestAnimationFrame(() => triggerButton?.focus());
      }
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#inicio" aria-label="EBE Distribuidora — início">
          <Image
            className="brand-logo"
            src="/ebe-logo.png"
            alt=""
            width="886"
            height="626"
            priority
            unoptimized
          />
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
          ref={triggerButtonRef}
          className="mobile-menu-button"
          variant="outline"
          size="icon-lg"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls={open ? 'mobile-navigation' : undefined}
          onClick={() => {
            restoreFocusRef.current = true;
            setOpen(true);
          }}
        >
          <Menu aria-hidden="true" />
        </Button>

        {open && createPortal((
          <div className="mobile-menu-layer">
            <button className="mobile-menu-overlay" aria-label="Fechar menu" onClick={() => closeMenu()} />
            <dialog open className="mobile-sheet" id="mobile-navigation" aria-modal="true" aria-label="Menu de navegação">
              <Button
                ref={closeButtonRef}
                className="mobile-menu-close"
                variant="ghost"
                size="icon-lg"
                aria-label="Fechar menu"
                onClick={() => closeMenu()}
              >
                <X aria-hidden="true" />
              </Button>
              <div className="mobile-sheet-header">
                <strong>EBE Distribuidora</strong>
                <p>Vitaminas, suplementos e produtos naturais.</p>
              </div>
              <nav className="mobile-nav" aria-label="Navegação mobile">
                {siteData.navigation.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      closeMenu(false);
                      requestAnimationFrame(() => {
                        document.querySelector<HTMLElement>(item.href)?.focus({ preventScroll: true });
                      });
                    }}
                  >
                    <span>0{index + 1}</span>{item.label}
                  </a>
                ))}
              </nav>
              <a className="button mobile-sheet-cta" href={siteData.links.maps} target="_blank" rel="noopener noreferrer" onClick={() => closeMenu()}>
                Como chegar <ArrowRight aria-hidden="true" size={18} />
              </a>
            </dialog>
          </div>
        ), document.body)}
      </div>
    </header>
  );
}
