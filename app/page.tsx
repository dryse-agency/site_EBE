import type { LucideIcon } from 'lucide-react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Droplets,
  Dumbbell,
  HeartHandshake,
  Leaf,
  MapPin,
  PackageCheck,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Tag,
  Wheat,
} from 'lucide-react';
import { LazyMap } from '@/components/lazy-map';
import { SiteHeader } from '@/components/site-header';
import { FacebookIcon, InstagramIcon } from '@/components/brand-icons';
import { siteData, structuredData } from '@/lib/site-data';

const categoryIcons: Record<string, LucideIcon> = {
  capsules: Pill,
  dumbbell: Dumbbell,
  leaf: Leaf,
  wheat: Wheat,
  droplets: Droplets,
  sparkles: Sparkles,
};

function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="section-kicker"><span aria-hidden="true" />{kicker}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function FiveStars() {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" aria-hidden="true" />)}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="inicio" tabIndex={-1}>
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Vitaminas <i /> Suplementos <i /> Produtos naturais</p>
              <h1>
                <span>Mais saúde, energia</span>{' '}
                <span>e bem-estar para</span>{' '}
                <span>a sua rotina.</span>
              </h1>
              <p className="hero-lead">
                Vitaminas, suplementos e uma grande variedade de produtos naturais, com qualidade,
                bons preços e um atendimento que faz a diferença.
              </p>
              <div className="hero-actions">
                <a className="button" href={siteData.links.maps} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" size={19} /> Como chegar
                </a>
                <a className="button button-ghost" href="#produtos">
                  Conhecer os produtos <ArrowDown aria-hidden="true" size={18} />
                </a>
              </div>
              <div className="rating-proof" aria-label="4,8 de 5 estrelas no Google, com 13 avaliações">
                <span className="stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" />)}
                </span>
                <strong>4,8 no Google</strong>
                <span>13 avaliações</span>
              </div>
            </div>

            <div className="logo-stage">
              <span className="stage-label">Empório Bem Estar</span>
              <div className="logo-frame">
                <Image
                  src="/ebe-logo.png"
                  alt="EBE — Empório Bem Estar Distribuidora"
                  width="886"
                  height="626"
                  decoding="async"
                  priority
                  unoptimized
                />
              </div>
              <div className="stage-note">
                <span className="stage-dot" aria-hidden="true" />
                <p><strong>Bem-estar por perto.</strong><br />Em Marituba, Pará.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-bar" aria-label="Indicadores de confiança">
          <div className="shell trust-grid">
            <div className="trust-item">
              <span className="trust-icon trust-icon-gold"><Star aria-hidden="true" fill="currentColor" /></span>
              <p><strong>4,8 estrelas</strong><span>no Google</span></p>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><Store aria-hidden="true" /></span>
              <p><strong>Ampla variedade</strong><span>de produtos</span></p>
            </div>
            <div className="trust-item">
              <span className="trust-icon trust-icon-gold"><Tag aria-hidden="true" /></span>
              <p><strong>Preços</strong><span>acessíveis</span></p>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><HeartHandshake aria-hidden="true" /></span>
              <p><strong>Atendimento</strong><span>elogiado</span></p>
            </div>
          </div>
        </section>

        <section className="section products-section" id="produtos" tabIndex={-1}>
          <div className="shell">
            <div className="products-heading-row">
              <SectionHeading
                kicker="Nosso mix"
                title="Tudo para complementar seu bem-estar"
                description="Encontre produtos para diferentes objetivos, necessidades e momentos da sua rotina."
              />
              <a className="text-link desktop-only-link" href={siteData.links.instagram} target="_blank" rel="noopener noreferrer">
                Veja novidades no Instagram <ArrowRight aria-hidden="true" size={18} />
              </a>
            </div>

            <div className="category-grid">
              {siteData.categories.map((category) => {
                const Icon = categoryIcons[category.icon];
                return (
                  <article className="category-card" key={category.title}>
                    <span className="category-icon"><Icon aria-hidden="true" size={24} strokeWidth={1.7} /></span>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </article>
                );
              })}
            </div>

            <a className="button products-mobile-cta" href={siteData.links.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> Veja novidades no Instagram
            </a>
          </div>
        </section>

        <section className="section about-section" id="diferenciais" tabIndex={-1}>
          <div className="shell about-grid">
            <div className="about-panel">
              <span className="about-panel-label">Escolhas para o dia a dia</span>
              <div className="about-mark" aria-hidden="true"><Leaf /></div>
              <p>Vitaminas</p><i aria-hidden="true" />
              <p>Suplementos</p><i aria-hidden="true" />
              <p>Produtos naturais</p>
            </div>

            <div className="about-copy">
              <SectionHeading kicker="Sobre a EBE" title="Variedade, qualidade e atendimento de verdade" />
              <p className="about-text">
                A EBE Distribuidora reúne vitaminas, suplementos e uma ampla variedade de produtos naturais
                para diferentes necessidades e estilos de vida. Nossa proposta é oferecer produtos selecionados,
                preços acessíveis e um atendimento próximo, ajudando cada cliente a encontrar as melhores opções
                para a sua rotina.
              </p>
              <div className="difference-list">
                <div><span><Store aria-hidden="true" /></span><p><strong>Variedade em um só lugar</strong><small>Opções para diferentes momentos da rotina.</small></p></div>
                <div><span><PackageCheck aria-hidden="true" /></span><p><strong>Produtos selecionados</strong><small>Um mix pensado para qualidade e bem-estar.</small></p></div>
                <div><span><HeartHandshake aria-hidden="true" /></span><p><strong>Atendimento receptivo</strong><small>Proximidade para ajudar em cada escolha.</small></p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section reviews-section" id="avaliacoes" tabIndex={-1}>
          <div className="shell">
            <div className="reviews-top">
              <SectionHeading kicker="Avaliações" title="Quem conhece, recomenda" />
              <div className="rating-summary">
                <strong>4,8 <span>de 5</span></strong>
                <FiveStars />
                <small>Com base em 13 avaliações no Google</small>
              </div>
            </div>

            <div className="review-grid">
              {siteData.reviews.map((review) => (
                <article className="review-card" key={review.name}>
                  <FiveStars />
                  <blockquote>“{review.text}”</blockquote>
                  <footer>
                    <span className="review-avatar" aria-hidden="true">{review.initials}</span>
                    <p><strong>{review.name}</strong><small>Avaliação do Google</small></p>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section location-section" id="localizacao" tabIndex={-1}>
          <div className="shell">
            <SectionHeading
              kicker="Visite a EBE"
              title="Sua loja de bem-estar em Marituba"
              description="Encontre vitaminas, suplementos e produtos naturais perto de você."
            />
            <div className="location-grid">
              <LazyMap />
              <div className="location-card">
                <div className="info-block">
                  <span><MapPin aria-hidden="true" /></span>
                  <div><small>Endereço</small><h3>{siteData.address.display}</h3><p>CEP {siteData.address.postalCode}</p></div>
                </div>
                <a className="button route-button" href={siteData.links.maps} target="_blank" rel="noopener noreferrer">
                  Abrir rota no Google Maps <ArrowRight aria-hidden="true" size={18} />
                </a>
                <div className="hours-card">
                  <div className="hours-title"><Clock3 aria-hidden="true" /><strong>Horários de funcionamento</strong></div>
                  {siteData.openingHours.map((item) => (
                    <div className="hours-row" key={item.days}>
                      <span>{item.days}</span><strong className={item.hours === 'Fechado' ? 'closed' : ''}>{item.hours}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section social-section" id="redes" tabIndex={-1}>
          <div className="shell">
            <SectionHeading
              kicker="Conecte-se"
              title="Acompanhe a EBE nas redes sociais"
              description="Veja produtos, novidades, dicas e ofertas publicadas pela loja."
              align="center"
            />
            <div className="social-grid">
              <a className="social-card instagram-card" href={siteData.links.instagram} target="_blank" rel="noopener noreferrer">
                <span className="social-icon"><InstagramIcon /></span>
                <div><small>@ebedistribuidora</small><h3>Instagram</h3><p>Confira nossos produtos e novidades.</p></div>
                <ArrowRight className="social-arrow" aria-hidden="true" />
              </a>
              <a className="social-card facebook-card" href={siteData.links.facebook} target="_blank" rel="noopener noreferrer">
                <span className="social-icon"><FacebookIcon /></span>
                <div><small>Empório Bem Estar</small><h3>Facebook</h3><p>Acompanhe as publicações da EBE.</p></div>
                <ArrowRight className="social-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="cta-ring cta-ring-one" aria-hidden="true" />
          <div className="cta-ring cta-ring-two" aria-hidden="true" />
          <div className="shell final-cta-inner">
            <span className="cta-icon"><ShieldCheck aria-hidden="true" /></span>
            <h2>Encontre o que precisa para cuidar melhor da sua rotina.</h2>
            <p>Visite a EBE Distribuidora e conheça nossa variedade de vitaminas, suplementos e produtos naturais.</p>
            <div className="cta-actions">
              <a className="button button-gold" href={siteData.links.maps} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" size={18} /> Como chegar
              </a>
              <a className="button button-on-dark" href={siteData.links.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Ver no Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Image src="/ebe-logo.png" alt="EBE — Empório Bem Estar Distribuidora" width="886" height="626" loading="lazy" unoptimized />
            <h2>{siteData.fullName}</h2>
            <p>Vitaminas, suplementos e uma ampla variedade de produtos naturais em Marituba–PA.</p>
          </div>
          <div className="footer-column">
            <h3>Navegação</h3>
            {siteData.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </div>
          <div className="footer-column">
            <h3>Visite a EBE</h3>
            <p>{siteData.address.display}<br />CEP {siteData.address.postalCode}</p>
            <p>Seg., qua., sex. e sáb.<br />08:00–12:00 e 16:00–19:00</p>
            <p>Ter. e qui.<br />08:00–12:00 e 16:00–18:30</p>
            <p>Domingo<br />Fechado</p>
          </div>
          <div className="footer-column">
            <h3>Conecte-se</h3>
            <a href={siteData.links.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon /> Instagram</a>
            <a href={siteData.links.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon /> Facebook</a>
            <a href={siteData.links.maps} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> Google Maps</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} EBE Distribuidora. Todos os direitos reservados.</span>
          <span>Saúde, energia e bem-estar para sua rotina.</span>
        </div>
      </footer>

      <nav className="mobile-bottom-bar" aria-label="Ações rápidas">
        <a href={siteData.links.maps} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" />Como chegar</a>
        <a href={siteData.links.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon />Instagram</a>
      </nav>
    </>
  );
}
