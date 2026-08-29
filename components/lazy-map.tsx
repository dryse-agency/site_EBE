'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { siteData } from '@/lib/site-data';

export function LazyMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!rootRef.current || shouldLoad) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px' },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div className="map-frame" ref={rootRef}>
      {shouldLoad ? (
        <iframe
          src={siteData.links.mapEmbed}
          title="Mapa da EBE Distribuidora em Marituba"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button className="map-placeholder" type="button" onClick={() => setShouldLoad(true)}>
          <span><MapPin aria-hidden="true" /></span>
          <strong>Ver localização no mapa</strong>
          <small>O mapa será carregado quando necessário.</small>
        </button>
      )}
    </div>
  );
}
