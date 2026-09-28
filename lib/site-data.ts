const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = configuredSiteUrl ? new URL(configuredSiteUrl).origin : undefined;

export const siteData = {
  url: siteUrl,
  name: 'EBE Distribuidora',
  fullName: 'Empório Bem Estar Distribuidora',
  description: 'Vitaminas, suplementos e produtos naturais em Marituba–PA.',
  address: {
    street: 'Rua do Fio, 66',
    district: 'Novo Horizonte',
    city: 'Marituba',
    state: 'PA',
    postalCode: '67208-130',
    display: 'Rua do Fio, 66 — Novo Horizonte, Marituba–PA',
  },
  links: {
    instagram: 'https://www.instagram.com/ebedistribuidora/',
    facebook: 'https://www.facebook.com/emporiobemestarsaudepravida',
    maps: 'https://maps.app.goo.gl/en1EANhtg9dKGBY67',
    mapEmbed:
      'https://www.google.com/maps?q=Rua%20do%20Fio%2C%2066%2C%20Novo%20Horizonte%2C%20Marituba%20PA%2067208-130&output=embed',
  },
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Produtos', href: '#produtos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Localização', href: '#localizacao' },
  ],
  categories: [
    {
      title: 'Vitaminas e minerais',
      description: 'Opções para complementar sua rotina de cuidados e alimentação.',
      icon: 'capsules',
    },
    {
      title: 'Suplementos esportivos',
      description: 'Produtos voltados à prática esportiva, energia, recuperação e desempenho.',
      icon: 'dumbbell',
    },
    {
      title: 'Produtos naturais',
      description: 'Uma grande variedade de opções naturais para o dia a dia.',
      icon: 'leaf',
    },
    {
      title: 'Grãos, sementes e cereais',
      description: 'Alternativas versáteis para uma alimentação mais equilibrada.',
      icon: 'wheat',
    },
    {
      title: 'Óleos e extratos naturais',
      description: 'Produtos naturais para diferentes formas de cuidado e utilização.',
      icon: 'droplets',
    },
    {
      title: 'Cuidados pessoais',
      description: 'Seleção complementar de cosméticos e produtos para o autocuidado.',
      icon: 'sparkles',
    },
  ],
  reviews: [
    { name: 'Rosa Maria', initials: 'RM', text: 'Local bem receptivo e com produtos muito bons.' },
    {
      name: 'Novo Cosmo',
      initials: 'NC',
      text: 'Ótimo lugar, preços bons de suplementos! Sempre compro e recomendo.',
    },
    {
      name: 'Fernando José Ferreira',
      initials: 'FJ',
      text: 'Minha experiência foi excelente. Fui muito bem recebido e encontrei produtos de ótima qualidade, com preços acessíveis. Recomendo.',
    },
    {
      name: 'Jefferson Marques',
      initials: 'JM',
      text: 'Uma grande variedade e excelente atendimento.',
    },
  ],
  openingHours: [
    { days: 'Segunda, quarta, sexta e sábado', hours: '08:00–12:00 e 16:00–19:00' },
    { days: 'Terça e quinta', hours: '08:00–12:00 e 16:00–18:30' },
    { days: 'Domingo', hours: 'Fechado' },
  ],
} as const;

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: siteData.fullName,
  alternateName: siteData.name,
  description: siteData.description,
  url: siteData.url,
  image: siteData.url ? `${siteData.url}/og.png` : undefined,
  hasMap: siteData.links.maps,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteData.address.street,
    addressLocality: siteData.address.city,
    addressRegion: siteData.address.state,
    postalCode: siteData.address.postalCode,
    addressCountry: 'BR',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '13',
    bestRating: '5',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '12:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      opens: '16:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Thursday'],
      opens: '08:00',
      closes: '12:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Thursday'],
      opens: '16:00',
      closes: '18:30',
    },
  ],
  sameAs: [siteData.links.instagram, siteData.links.facebook],
};
