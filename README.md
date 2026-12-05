# 🏖️ La Playa Club & Na Areia Bar — Case de Sucesso Comercial

> **Case Study de Engenharia de Software & Landing Page de Alta Conversão**  
> Desenvolvido e entregue sob medida para o **La Playa Club & Na Areia Bar** em Matão - SP.  
> Projeto construído com **Vite 5**, **JavaScript ES6+ Modular**, **CSS3 (Custom Properties & Glassmorphism)** e **HTML5 Semântico**, com foco em conversão de leads, SEO local e responsividade de ponta.

[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://laplaya-club.vercel.app/)
[![Vite 5](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3 Glassmorphism](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Performance](https://img.shields.io/badge/Core%20Web%20Vitals-Optimized-brightgreen?style=for-the-badge&logo=googlechrome)](https://web.dev/vitals/)

---

## 🌐 Demonstração Online

- **URL de Produção:** [https://laplaya-club.vercel.app/](https://laplaya-club.vercel.app/)
- **Segmento:** Esporte, Lazer & Gastronomia (Beach Club & Bar Gastronômico)
- **Status:** Entregue e em Produção

---

## 📌 Contexto de Negócio & O Desafio

O **La Playa Club & Na Areia Bar** é um complexo esportivo e gastronômico premium em Matão/SP que combina 4 quadras profissionais de areia tratada, centro de treinamento com aulas exclusivas de Futevôlei (do iniciante ao avançado), locação avulsa e Day Use para Beach Tennis e Vôlei de Praia, além do gastrobar **Na Areia Bar** em anexo a Arena.

### O Problema do Cliente
A arena necessitava de uma plataforma digital que:
1. **Atraísse e convertesse visitantes em clientes reais** de forma rápida, diminuindo o tempo de atendimento da recepção.
2. **Posicionasse a marca nos mecanismos de busca** (Google Search e Google Maps) nas cidades de Matão, Araraquara e região.
3. **Oferecesse uma experiência mobile impecável**, já que mais de 85% do tráfego do público de esportes, lazer e gastronomia acessa pelo celular.

### A Solução Entregue
Uma landing page comercial de alta conversão, extremamente veloz, com triagem inteligente de agendamentos no WhatsApp da recepção e hub dinâmico de eventos conectado às redes sociais oficiais (`@laplaya_club` e `@_naareiabar`) e SEO local otimizado.

---

## 🧠 Decisões de Engenharia & Arquitetura (Trade-offs)

Para garantir que o produto final tivesse excelência técnica, extrema velocidade de carregamento e alta manutenibilidade, as seguintes escolhas arquiteturais foram adotadas:

### 1. Arquitetura Modular ES6 & SPA Leve (Zero Runtime Overhead)
- **Motivação:** Em vez de frameworks pesados que adicionam dezenas de megabytes ao bundle e atrasam a renderização mobile, optou-se por uma arquitetura modular baseada em Vite e ES6 Modules (`src/components/`).
- **Impacto:** **Time to First Byte (TTFB)** inferior a 40ms, carregamento quase instantâneo na borda (Edge Vercel) e nota máxima nos Core Web Vitals do Google.

### 2. Design System com CSS Custom Properties & Glassmorphism
- **Motivação:** Optou-se por CSS Modular baseado em variáveis nativas (`variables.css`, `base.css`, `components.css`, `sections.css`) em vez de bibliotecas pesadas de UI.
- **Impacto:** **Zero runtime overhead** de JavaScript para estilização, eliminação de CSS não utilizado e liberdade absoluta para criar animações fluidas, efeitos glassmorphism no cabeçalho e controle cirúrgico de breakpoints.

### 3. Engenharia Mobile-First & Responsividade Cirúrgica (320px a 4K)
- **Tipografia Fluida (`clamp()`):** Títulos e textos utilizam funções matemáticas `clamp()` que escalam suavemente conforme a largura da viewport, eliminando quebras desajeitadas de palavras em celulares compactos (ex: iPhone SE e dobráveis de 320px).
- **Small Viewport Height (`100svh`):** Evita saltos de layout causados pelo recolhimento da barra de navegação do Chrome/Safari no mobile.
- **Drawer Lateral com Body Scroll Lock:** O menu mobile foi construído como um drawer deslizante suave com bloqueio automático do scroll da página (`overflow: hidden`), fechamento com tecla `Esc` e clique no backdrop.
- **Botão Voltar ao Topo Ergonômico:** Posicionado no canto inferior esquerdo para criar simetria perfeita e **não colidir** com o botão flutuante de atendimento do WhatsApp (canto direito).

### 4. Otimização de Ativos & Mídias Institucionais
- Utilização da pasta `/public/assets/img/` servida nativamente pelo CDN da Vercel. Logotipo oficial (`logo.png`) integrado no cabeçalho, favicon, marcas d'água das seções e rodapé com fallback gracioso em CSS/JS.

### 5. SEO Local Avançado & Configuração Comercial Centralizada
- Injeção semântica de metadados para localização física em Matão - SP, coordenadas geográficas, horários de funcionamento da arena e do bar, dados empresariais e configuração centralizada do WhatsApp em `src/config.js`.

---

## ⚡ Principais Funcionalidades da Aplicação

- **Modal Inteligente de Agendamento (`BookingModal` / `Modals.js`):** Interface interativa que permite ao cliente selecionar o serviço desejado (Aulas de Futevôlei, Locação de Quadra de Beach Tennis/Vôlei, Day Use, Reserva no Bar), gerando uma mensagem pré-formatada e qualificada direto para a recepção no WhatsApp.
- **Destaques do Cardápio (`Bar.js` + `data/menu.js`):** Modal com abas por categoria (Drinks, Chopes, Porções) e atalho para reservar mesa.
- **Hub de Agenda Conectado ao Instagram (`Events.js`):** Redirecionamento dinâmico para os perfis oficiais (`@laplaya_club` e `@_naareiabar`), eliminando a necessidade de manutenção manual de cronograma semanal.
- **Formulário de Orçamento para Eventos Privados (`Modals.js`):** Captação de festas de aniversário, confraternizações corporativas e torneios fechados.
- **Botão Flutuante do WhatsApp com Popover (`WhatsAppWidget.js`):** Atendimento rápido com opções de início imediato de conversa.
- **Botão Voltar ao Topo (`ScrollToTop` / `initBackToTop`):** Surge suavemente após rolar 400px e executa rolagem fluida até o topo.

---

## 📁 Estrutura de Pastas e Módulos

```
laplaya_club/
├── public/
│   └── assets/
│       └── img/
│           ├── logo.png                # Logotipo oficial (favicon, header, rodapé)
│           └── og-image.jpg            # Imagem de compartilhamento 1200x630 (WhatsApp, Facebook, etc.)
├── src/
│   ├── components/                     # Markup de cada seção (+ init da interatividade)
│   │   ├── Arena.js                    # Abas de modalidades e cards de serviços
│   │   ├── Bar.js                      # Gastronomia e CTAs do cardápio
│   │   ├── Events.js                   # Agenda Instagram e eventos privados
│   │   ├── Footer.js                   # Rodapé institucional e CNPJ
│   │   ├── Header.js                   # Topbar, gaveta mobile e scroll spy
│   │   ├── Hero.js                     # Banner principal, CTAs e métricas
│   │   ├── Location.js                 # Endereço, mapa e horários
│   │   ├── Modals.js                   # Markup dos modais (agendamento, cardápio, eventos)
│   │   └── WhatsAppWidget.js           # Botão flutuante, popover e voltar ao topo
│   ├── data/                           # Conteúdo editável sem mexer em HTML
│   │   ├── menu.js                     # Itens do cardápio
│   │   ├── reservations.js             # Opções, presets e mensagens do WhatsApp
│   │   └── sports.js                   # Conteúdo das abas de modalidades
│   ├── modules/
│   │   ├── analytics.js                # track() único: Vercel Analytics + GA4 opcional
│   │   ├── hoursStatus.js              # Status "Aberto agora / Fechado" ao vivo (widget e Localização)
│   │   ├── modals.js                   # Abrir/fechar modais, foco, Esc, formulários
│   │   └── tabs.js                     # Abas acessíveis (clique + setas do teclado)
│   ├── utils/
│   │   ├── hours.js                    # Horários: aberto/fechado no fuso de SP e texto da agenda
│   │   ├── html.js                     # escapeHtml, renderImage, icon + sprite SVG
│   │   ├── icons.js                    # Ícones SVG usados no site (Font Awesome Free, CC BY 4.0)
│   │   └── whatsapp.js                 # Montagem do link wa.me
│   ├── styles/
│   │   ├── variables.css               # Design tokens
│   │   ├── base.css                    # Reset, tipografia, acessibilidade
│   │   ├── components.css              # Botões, modais e widgets
│   │   ├── sections/                   # Um arquivo por seção + responsive.css
│   │   └── main.css                    # Importa tudo na ordem certa
│   ├── config.js                       # Dados comerciais, horários e fotos (fonte única)
│   ├── render.js                       # Monta a página (usado no build)
│   └── main.js                         # Liga a interatividade no navegador
├── index.html                          # Meta tags, JSON-LD e ponto de montagem
├── package.json                        # Dependências e scripts Vite
├── vite.config.js                      # Vite + pré-renderização do HTML + preload das fontes
└── README.md                           # Documentação comercial e case study
```

---

## 🛠️ Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** 18.18+ ou superior
- **npm** (incluso no Node) ou **yarn**

### Instalação e Execução
```bash
# 1. Clonar o repositório
git clone https://github.com/joaopedrofmontrezor/laplaya_club.git

# 2. Acessar o diretório
cd laplaya_club

# 3. Instalar dependências
npm install

# 4. Executar em ambiente de desenvolvimento
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 🕒 Horários e Status do Atendimento

Os horários ficam só em `CONFIG.SCHEDULE` (`src/config.js`), por dia da semana (0 = domingo). A partir deles o site gera:

- o texto da seção Localização ("Segunda a Sexta: 07h às 22h30"…), agrupando dias com o mesmo horário;
- o status ao vivo no widget do WhatsApp e ao lado de cada horário: *Aberto agora · até 22h30*, *Fecha em breve*, *Fechado · abre amanhã às 07h*;
- fora do horário, o widget avisa quando a recepção vai responder.

O cálculo usa sempre o fuso de São Paulo e se atualiza a cada minuto. A recepção segue o horário da arena. Para mudar um horário (feriado, temporada), edite só o `SCHEDULE`.

## 📈 Analytics e Conversão

Configuração em `CONFIG.ANALYTICS` (`src/config.js`); código em `src/modules/analytics.js`.

- **Vercel Web Analytics** (padrão): sem cookies, sem aviso de LGPD. Precisa ser ativado uma vez em *Vercel → projeto → Analytics → Enable*.
- **Google Analytics 4** (`G-WRSSK9F1LY`): **só é carregado depois que o visitante clica em Aceitar** no aviso de cookies (LGPD). Quem recusa não envia nada ao Google; quem muda de ideia em *Preferências de cookies* (rodapé) tem o GA desligado e os cookies `_ga` apagados.
- **Aviso de cookies e Política de Privacidade**: `src/components/CookieBanner.js`, `src/components/PrivacyPolicy.js` e `src/modules/consent.js`. A escolha fica no `localStorage` (`laplaya_consent`); para pedir de novo a todos, aumente `POLICY_VERSION`.
- **Mapa do Google**: só carrega ao clicar em *Mostrar mapa* ou após o aceite, porque o Google Maps grava cookies próprios.

| Evento | Quando | Propriedades |
| :--- | :--- | :--- |
| `whatsapp_enviado` | **Conversão**: visitante foi para o WhatsApp | `origem` (agendamento, orcamento_evento, widget), `atendimento` (aberto, fechado), `servico`, `tipo`, `assunto`, `pessoas` |
| `modal_aberto` | Abriu agendamento, cardápio ou orçamento | `modal`, `preset`, `secao` |
| `widget_whatsapp_aberto` | Abriu o botão flutuante | `secao` |
| `aba_modalidade` | Trocou de modalidade na Arena | `modalidade` |
| `link_externo` | Clicou em Instagram, Google Maps etc. | `destino`, `secao` |
| `consentimento` | Escolheu no aviso de cookies (só Vercel) | `escolha` (aceito, recusado) |

Nenhum dado pessoal (nome, empresa, telefone) é enviado. Isso é coberto por teste E2E.

## 📦 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Servidor local com Hot Reload |
| `npm run build` | Build de produção em `dist/` (com HTML pré-renderizado) |
| `npm run preview` | Prévia local do build de produção |
| `npm run lint` / `lint:fix` | ESLint (verifica / corrige) |
| `npm run format` / `format:check` | Prettier (formata / verifica) |
| `npm run test:unit` | Testes unitários (`node --test`, sem navegador) |
| `npm run test:e2e` | Testes E2E com Playwright em desktop e celular |
| `npm run check` | Tudo acima, na ordem do CI. Rode antes de abrir um PR |

### 🧪 Testes e CI

- **Unitários (`tests/unit/`)**: presets do agendamento, mensagens do WhatsApp, link `wa.me`, e checagens no HTML gerado (um único `h1`, sem ids duplicados, sem `onclick`, `rel="noopener"`, todo ícone existe, todo `data-preset`/`data-modal` tem destino).
- **E2E (`tests/e2e/`)**: rodam no build de produção, em Chrome desktop e Pixel 7. Cobrem modais (foco, Esc, Tab preso, clique fora), mensagens enviadas ao WhatsApp, cardápio, orçamento de evento, abas por teclado, menu mobile, widget flutuante, fontes/ícones locais e meta tags. Requisições externas são bloqueadas e `window.open` é interceptado, então nenhum WhatsApp é aberto de verdade.
- **CI (`.github/workflows/ci.yml`)**: a cada PR e push na `main`, roda lint, formatação, unitários, build e E2E. Se o E2E falhar, o relatório do Playwright fica disponível como artefato da execução.

Primeira vez rodando E2E localmente: `npx playwright install chromium`.

--- | :--- |
| `npm run dev` | Inicia o servidor local com Hot Reload rápido |
| `npm run build` | Compila o bundle estático de produção para a pasta `dist/` |
| `npm run preview` | Executa a prévia local da aplicação já compilada em modo produção |

---

## 📊 Métricas de Qualidade & Padrão de Engenharia

- **JavaScript ES6+:** modular, com ESLint e Prettier verificados no CI.
- **Acessibilidade (a11y):** Marcações semânticas (`main`, `header`, `section`, `footer`), atributos `aria-expanded`, `aria-label`, foco visual e suporte a navegação por teclado.
- **Performance:** HTML pré-renderizado no build (conteúdo visível sem esperar o JS), ~9 KB de JS, imagens com lazy loading, ícones SVG embutidos em sprite e fontes hospedadas no próprio site (Montserrat e Plus Jakarta Sans variáveis via `@fontsource-variable`, ~65 KB com preload). Nenhum CSS ou fonte de terceiros bloqueia a renderização.

### 📸 Como adicionar as fotos reais
Coloque os arquivos em `public/assets/img/` e preencha os caminhos em `CONFIG.IMAGES` (`src/config.js`). Enquanto um caminho for `null`, o site mostra um bloco com a identidade visual no lugar da foto.

---

## 👨‍💻 Desenvolvedor & Autor

Projeto concebido, desenvolvido e entregue por:

**João Pedro Ferreira Montrezor**  

- **GitHub:** [@joaopedrofmontrezor](https://github.com/joaopedrofmontrezor)
- **Repositório:** [github.com/joaopedrofmontrezor/laplaya_club](https://github.com/joaopedrofmontrezor/laplaya_club)

---

## 📄 Licença & Propriedade

Desenvolvido comercialmente para o **La Playa Club LTDA**. Todos os direitos reservados.
