# EBE Distribuidora

Site institucional da Empório Bem Estar Distribuidora, feito com React, TypeScript, Vinext, Vite, Tailwind CSS e Lucide.

## Desenvolvimento local

```sh
pnpm install
pnpm dev
```

Quando o domínio público estiver definido, crie `.env.local` a partir de `.env.example`. Informe em `NEXT_PUBLIC_SITE_URL` a origem do site, sem caminho ou barra no final. Esse valor ativa a URL canônica, as imagens absolutas de compartilhamento, o sitemap, a referência ao sitemap em robots.txt e a URL no JSON-LD. O código não presume um domínio de produção.

## Build e hospedagem

```sh
pnpm build
pnpm start
```

A compilação Vite usa a detecção de plataforma do Nitro para Vercel e Netlify. Conecte o repositório a um dos serviços, use `pnpm build` como comando de build e configure `NEXT_PUBLIC_SITE_URL` no ambiente de build quando o domínio estiver escolhido. `pnpm start` inicia uma prévia local Node da saída Nitro.
