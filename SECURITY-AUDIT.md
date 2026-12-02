# Auditoria defensiva — Amazon Service

Data da auditoria: 2026-12-02

## 1. Resumo executivo

A aplicação é uma landing page estática, sem endpoints próprios, autenticação, banco de dados, formulários de servidor ou webhooks. O risco de exposição de dados no bundle é baixo. A superfície principal é o HTML com JavaScript inline, três bibliotecas CDN e links de contato para WhatsApp.

## 2. Verificações realizadas

- HTML inicial contém conteúdo público, um `<h1>`, título, descrição, Open Graph e Twitter Card.
- Não foram encontrados handlers inline, URLs `javascript:`, chamadas `eval()`, chaves privadas, tokens Stripe, credenciais de banco ou chaves AWS.
- O manifesto `public/manus-routes.json` declara apenas `/`.
- `robots.txt` permite rastreamento público e bloqueia `/api/`, que não é usado pela aplicação.
- O fallback `public/404.html` contém `noindex` e retorno para `/`.
- Dependências de produção: não há dependências; `npm audit --omit=dev` retornou zero vulnerabilidades.
- Dependências de desenvolvimento: Vite 8.4.0 e dependências transitivas retornaram zero vulnerabilidades no `npm audit`.
- GSAP, ScrollTrigger e Three.js usam `integrity` SHA-384 e `crossorigin="anonymous"`.
- Placeholders de endereço, cidade, horário e Instagram permanecem explicitamente marcados como não informados; não são apresentados como dados reais.

## 3. Hardening aplicado

- Foco visível e alvos de toque mínimos de 44 px nos controles principais.
- Navegação por teclado para o carrossel de serviços, galeria e caderno de projetos.
- Fallback para reduced motion, `saveData`, ausência de WebGL e ausência de JavaScript.
- Poster preservado quando a cena 3D não está configurada ou falha ao carregar.
- Metadados sociais usam somente URLs absolutas públicas já existentes para a marca; canonical e `og:url` não são emitidos enquanto o domínio público real não estiver configurado.
- Não foram adicionados `X-Frame-Options` ou `frame-ancestors` restritivos, pois isso quebraria o Preview em iframe do Manus.

## 4. Pendências de infraestrutura

- Os headers HTTP finais de produção, incluindo HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`, dependem do gateway de publicação do Manus ou de um domínio/CDN configurado. Eles devem ser conferidos na URL publicada.
- Após a URL pública final ser confirmada, adicionar `canonical`, `og:url` e um `sitemap.xml` com a URL absoluta. Não usar o host interno do Preview como canonical.
- A cena Spline permanece desativada até que uma URL real seja fornecida em `ROBOT_SCENE_URL`.

## 5. Conclusão

Nenhum achado crítico ou alto foi identificado no código estático ou nas dependências finais. A entrega está pronta para checkpoint e publicação, condicionada à verificação dos headers e da URL pública final do Manus.
