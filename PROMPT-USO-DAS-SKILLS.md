# Prompt para aplicar as skills ao projeto Amazon Service

Você é o agente responsável por elevar o projeto anexado `amazonservice(5).zip` ao nível de acabamento, clareza e presença editorial do site de referência:

https://mateoruiz-bbcvnme8.manus.space

## Contexto do projeto

O projeto já existe e deve ser aprimorado, não recriado do zero. Antes de editar, inspecione a estrutura atual, preserve o que já funciona e confirme a stack. O projeto atual é um site estático de uma página, concentrado em `index.html`, com `package.json`, `app.config.ts` e `public/manus-routes.json`.

A empresa é a Amazon Service, especializada em comunicação visual e solda industrial. O site deve comunicar precisão, resistência, profissionalismo e facilidade para pedir orçamento. O CTA principal é contato pelo WhatsApp.

A referência deve orientar a qualidade editorial e o ritmo da apresentação, não ser copiada literalmente. Preserve a identidade própria da Amazon Service: fundo quase preto com nuance verde, verde-lima como cor de ação, acentos metálicos/dourados, tipografia condensada para display e uma composição inspirada em chapas, soldas, recortes, placas e estruturas.

## Skills que devem ser usadas, na ordem correta

### 1. UI/UX Pro Max — direção inicial e sistema visual

Use `ui-ux-pro-max` primeiro para pesquisar e definir:

- direção visual editorial-industrial adequada à comunicação visual e à solda;
- tokens de cor, contraste, espaçamento, tipografia e estados;
- regras responsivas para mobile, tablet e desktop;
- hierarquia de H1, H2 e H3;
- comportamento de CTAs, navegação, cards, galeria, carrossel e controles;
- recomendações específicas para HTML/CSS/JavaScript estático.

Faça as buscas locais da skill antes de escolher a direção. Não use recomendações genéricas de SaaS, dashboard ou glassmorphism se elas não servirem ao negócio.

### 2. Impeccable — redesign, craft e anti-template

Use `impeccable` para tratar a página como uma landing page pública no modo `Persuade`, com momentos de `Experience` para portfólio e galeria.

Antes de editar:

- execute o carregamento de contexto da skill;
- leia o `plan.md` e o `TODO.md` existentes;
- documente a direção visual aprovada e a intenção de cada seção;
- leia o `craft-floor` antes da primeira edição de UI.

Depois, aplique os comandos conceitualmente nesta sequência:

1. `shape` ou `new-work` para confirmar a direção sem apagar a identidade existente;
2. `typeset` para ajustar a hierarquia e evitar headlines longas ou quebradas de modo acidental;
3. `layout` para corrigir ritmo, alinhamento, respiro e composição editorial;
4. `animate` apenas onde o movimento ajuda a explicar material, processo ou navegação;
5. `clarify` para substituir microcopy genérica por texto comercial claro;
6. `adapt` para validar 375 px, 768 px e desktop amplo;
7. `audit` para acessibilidade, performance, overflow e estados;
8. `polish` como última passada visual.

Evite o “AI slop”: não adicionar gradientes decorativos sem função, excesso de cards iguais, ícones dentro de quadrados coloridos, números inventados, depoimentos falsos, logos fictícios ou seções padrão sem prova real.

A ideia visual deve nascer do próprio negócio. Use como matéria narrativa o caminho “da ideia à instalação”, os materiais metálicos, o corte, a solda, a fachada, o letreiro e o resultado instalado. A página deve ter um elemento vivo com fallback simples, sem bloquear o conteúdo nem a rolagem.

### 3. Apple Design — revisão de craft e acessibilidade

Use `apple-design` como uma revisão de princípios e acessibilidade aplicáveis à web, não como instrução para transformar o site em um app Apple.

Carregue apenas as referências necessárias, especialmente:

- acessibilidade;
- layout;
- tipografia;
- cor;
- motion;
- writing;
- branding, se necessário.

Verifique:

- contraste real entre texto, fundo e CTA;
- foco visível e navegação por teclado;
- alvos de toque de pelo menos 44 × 44 px no mobile;
- labels acessíveis para controles icon-only;
- respeito a `prefers-reduced-motion` e `prefers-contrast` quando possível;
- leitura em zoom e tamanhos de fonte maiores;
- se a animação é opcional e nunca carrega sozinha o significado;
- se cada componente familiar conserva comportamento familiar.

Registre os achados como correções concretas de HTML/CSS/JavaScript. Não invente tab bar, Liquid Glass, gestos nativos ou padrões de iOS para este site web.

### 4. REA — auditoria defensiva, SEO e anti-template

Use somente o recorte defensivo do REA instalado como `rea-web-audit`.

Não use módulos ofensivos, exploração ativa, bypass, exfiltração ou payloads. Para este projeto, faça apenas:

- auditoria passiva de headers, scripts, dependências e exposição acidental de segredos;
- verificação de links externos, URLs de WhatsApp e carregamento de CDNs;
- revisão de SEO técnico e on-page;
- revisão anti-template da direção visual e da substância da página.

## Objetivos obrigatórios de SEO

Implemente SEO diretamente no HTML inicial, sem depender de JavaScript para preencher o `<head>` ou o conteúdo principal:

- `<title>` específico, humano e com cerca de 50–60 caracteres;
- `<meta name="description">` entre aproximadamente 120–160 caracteres;
- `og:type`, `og:title`, `og:description`, `og:url`, `og:site_name` e `og:image`;
- Twitter Card equivalente;
- canonical usando somente o domínio público real, sem inventar URL interna ou de Preview;
- `lang="pt-BR"`, favicon e identidade visual coerente;
- um único H1 claro e H2/H3 com hierarquia verdadeira;
- JSON-LD `LocalBusiness` ou `Organization` somente com dados confirmados;
- `sitemap.xml` e `robots.txt` consistentes com as rotas públicas;
- atualização de `public/manus-routes.json` com todas as páginas públicas reais;
- página 404 real ou estratégia de fallback que não gere soft-404, quando a stack permitir.

Não publique endereço, cidade, horário, Instagram ou outros dados atualmente marcados como placeholder até que estejam confirmados. Se faltarem dados, deixe a estrutura pronta e sinalize exatamente o que o proprietário precisa preencher.

## Regras de implementação

- Preserve o conteúdo factual existente; não invente clientes, números, cases, avaliações, fotos ou resultados.
- Reutilize o logo e os assets fornecidos. Gere ou busque imagens somente se houver autorização e uma função editorial definida para cada asset.
- Mantenha o site leve. Evite que Three.js, GSAP ou Spline bloqueiem o primeiro conteúdo ou a navegação.
- Mantenha fallback sem JavaScript para o hero, serviços, portfólio e CTA.
- Garanta que o site continue utilizável com `prefers-reduced-motion`, `saveData`, WebGL indisponível e telas pequenas.
- Remova placeholders visuais que pareçam conteúdo real. Onde não houver fotos próprias, use composições honestas de materiais, tipografia e diagramas, não imagens falsas de projetos.
- Não introduza servidor, banco de dados, autenticação ou dependência externa sem justificar e pedir autorização.
- Preserve `app.config.ts`, o `logoUrl` existente e o manifesto de rotas, alterando-os apenas quando necessário.

## Processo obrigatório

1. Inspecione o projeto e a referência.
2. Gere uma nota curta de direção visual e conteúdo, incluindo a ideia central da página.
3. Faça as buscas de recomendação do UI/UX Pro Max.
4. Execute a análise de contexto do Impeccable e leia o craft floor.
5. Edite o projeto em lotes pequenos e legíveis.
6. Verifique diagnósticos da linguagem antes e depois das edições.
7. Sirva a Preview usando o comando declarado pelo Manus.
8. Valide por HTTP o HTML inicial, o manifesto de rotas, `sitemap.xml` e `robots.txt`.
9. Faça revisão visual em pelo menos 375 px, 768 px e desktop amplo.
10. Corrija apenas problemas confirmados e repita a verificação afetada.
11. Atualize `plan.md` e `TODO.md` com o estado real.
12. Entregue o site em checkpoint do Manus quando o fluxo do projeto estiver configurado.

## Critérios de aceitação

O resultado só está pronto quando:

- a primeira tela responde claramente o que a Amazon Service faz e qual é o próximo passo;
- a página tem uma direção visual própria, com qualidade editorial comparável à referência, sem ser uma cópia;
- a composição funciona em mobile e desktop sem overflow horizontal;
- o CTA de orçamento é evidente, acessível e aponta para WhatsApp com mensagem contextual;
- o conteúdo principal está presente no HTML inicial;
- títulos, descrições, canonical, Open Graph, Twitter Card, sitemap e robots estão coerentes;
- não existem placeholders apresentados como dados reais;
- não existem segredos no HTML, CSS ou JavaScript público;
- animações têm propósito, fallback e suporte a reduced motion;
- o relatório final lista o que foi implementado, o que ficou pendente por falta de dados e quais URLs/arquivos foram verificados.

Não finalize com uma explicação genérica. Mostre evidências objetivas: arquivos alterados, rotas verificadas, metadados encontrados e pendências que dependem do proprietário.
