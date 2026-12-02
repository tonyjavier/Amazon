# Amazon Service — réplica visual

## Direção visual

A referência fornecida define uma estética editorial dark-industrial: fundo quase preto com nuance verde, navegação mínima, um mosaico compacto de imagens no centro do hero e uma mensagem curta em alto contraste. O conteúdo original de comunicação visual e solda industrial permanece como base editorial para as seções abaixo da dobra.

### Design Movement
Editorial industrial minimalista, com inspiração em estúdios criativos independentes e fotografia de arquitetura.

### Core Principles
- Contraste alto, poucos elementos e muito espaço negativo.
- Verde-lima como assinatura de ação e energia.
- Mosaicos e recortes diagonais como referência a chapas, soldas e materiais.
- Movimento curto, funcional e desacelerado; nada compete com o CTA.

### Color Philosophy
O quase-preto `#070b09` cria uma superfície silenciosa para que o verde-lima `#6EDC8F` funcione como luz de oficina. `#14705A` e `#10201A` conectam a comunicação visual à ideia de estrutura metálica; `#D9B54A` é reservado para pequenos acentos de acabamento.

### Layout Paradigm
Hero de tela cheia com composição central deslocada apenas o suficiente para parecer editorial, navegação fixa e seções posteriores com ritmos alternados. O mosaico usa quatro cartões de proporções assimétricas em vez de uma grade rígida.

### Signature Elements
- Marca AS em neon no topo esquerdo.
- Mosaico de quatro painéis abstratos verde-industriais com zoom sutil.
- Headline curta com a primeira palavra em verde-lima e CTA cápsula.

### Interaction Philosophy
As interações são discretas: brilho suave no hover, deslocamento mínimo no CTA, rastro de luz do mouse nas seções escuras, arraste nas peças e caderno folheável. Tudo é desativado ou simplificado para reduced-motion/save-data.

### Animation
A entrada do hero segue o relógio de 2,31s solicitado, com máquina de estados `pending → running → complete`. O canvas metálico usa três.js somente no hero, pausa fora da viewport e cai para o gradiente CSS em caso de erro. O robô Spline é carregado sob demanda apenas quando sua seção se aproxima da viewport e mantém poster caso a cena não esteja configurada.

### Typography System
Barlow para texto corrido e navegação; Barlow Condensed para headlines e labels. Corpo compacto, uppercase apenas em navegação/CTAs, tracking generoso para microcopy.

### Brand Essence
Amazon Service transforma ideias comerciais em comunicação visual e estruturas metálicas instaladas. Personalidade: precisa, direta, confiável.

### Brand Voice
Headlines: diretas e memoráveis. CTAs: comerciais sem pressão. Exemplos: “Ideias que viram presença.” e “Vamos tirar isso do papel.”

### Wordmark & Logo
Marca compacta formada pelas letras AS em barras geométricas, lembrando perfis metálicos e setas de movimento.

### Signature Brand Color
Verde-lima `#6EDC8F`.

## Estrutura

- `index.html`: documento único com CSS, markup, canvas WebGL e todos os comportamentos em JavaScript sem React.
- `package.json`: servidor Vite mínimo para Preview e build estático.
- `public/manus-routes.json`: manifesto da rota única `/`.
