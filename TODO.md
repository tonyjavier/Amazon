# TODO — Amazon Service · redesign editorial

## Conteúdo e identidade

- [x] Entregar landing page responsiva com fundo preto esverdeado, navegação superior minimalista, marca compacta, mosaico central de quatro painéis, headline em verde-lima/branco, subtítulo e CTA arredondado.
- [x] Preservar os textos institucionais, paleta `#6EDC8F`, `#14705A`, `#10201A`, `#D9B54A`, tipografia Barlow, tema claro/escuro, WhatsApp configurável, carrossel de serviços, caderno, galeria, CTA e rodapé do HTML enviado.
- [x] Manter endereço, cidade, horário e Instagram como dados explicitamente não informados até confirmação; preservar o telefone e WhatsApp já presentes no projeto.

## Efeitos e acessibilidade

- [x] Implementar a máquina de estados `data-hero-intro="pending|running|complete"`, relógio `INTRO_MS = 2310`, pausa com aba oculta, fallback para reduced motion, save-data, erro de WebGL e `<noscript>` visível.
- [x] Implementar o fundo metálico WebGL do hero com três.js r128, uniforms de tempo/entrada/rolagem/pointer, limites de FPS e fallback CSS.
- [x] Manter a seção `#robo` entre serviços e motivos, com poster, carregamento lazy de Spline por versão fixa, câmera responsiva, acessibilidade, interação hover e fallback sem erro visível; a URL da cena permanece desativada enquanto não for fornecida.
- [x] Implementar a persiana do hero via ScrollTrigger somente quando motion e save-data permitirem, sem scroll horizontal em larguras móveis ou desktop.
- [x] Adicionar foco visível, alvos de toque mínimos, labels, navegação por teclado e ícones SVG; remover símbolos Unicode usados como ícones.

## SEO e segurança

- [x] Disponibilizar conteúdo rastreável no HTML inicial com título, descrição, palavras-chave, Open Graph, Twitter Card, `h1`, manifesto de rota e `robots.txt`.
- [x] Omitir canonical e `og:url` até haver um domínio público real confirmado; não publicar hosts internos do Preview como URLs canônicas.
- [x] Adicionar fallback `404.html` com `noindex`, revisar placeholders e registrar a auditoria defensiva em `SECURITY-AUDIT.md`.
- [x] Atualizar Vite para 8.4.0, confirmar `npm audit` sem vulnerabilidades e aplicar SRI SHA-384 aos scripts CDN.
- [x] Adicionar `sitemap.xml`, canonical e `og:url` usando a URL publicada confirmada pelo Manus; o host interno do Preview não é usado.

## Entrega Manus e GitHub

- [x] Inicializar o projeto Webdev Amazon Service, declarar `npm run dev` na porta 3000 e registrar diagnósticos HTML, CSS, JavaScript e JSON.
- [x] Validar build, conteúdo HTML sem JavaScript, manifesto, robots, fallback 404 e servidor do Preview.
- [x] Criar checkpoint no `main`, fazer push para `tonyjavier/Amazon` e publicar a versão inicial pelo MCP do Manus.
- [ ] Confirmar a visibilidade pública no cartão de publicação e verificar os headers HTTP finais após a abertura do acesso.

- [x] Refazer a homepage em linguagem editorial de oficina, com vídeo ambiental, serviços em lista, processo, estudos materiais e CTA direto.
- [x] Criar páginas públicas de privacidade/LGPD, cookies e termos de uso, ligadas no rodapé.
- [x] Implementar consentimento funcional para o cookie essencial `as_cookie_consent`, sem analytics ou cookies de marketing.


## Rodada final do redesign editorial

- [x] Incluir as quatro páginas estáticas no output `dist/` do Vite, com `legal.css` compartilhado.
- [x] Corrigir contraste do CTA, espaçamento de seções e recorte do wordmark em desktop e mobile.
- [x] Completar title, description e visualizações Open Graph das páginas públicas.
- [x] Validar o banner, modal, botão Voltar, Escape, preferências no rodapé e aceite do cookie essencial em navegador.
- [x] Confirmar vídeo H.264 silencioso, build final, detector visual limpo e `npm audit --omit=dev` sem vulnerabilidades.
