/* ==========================================================================
   LA PLAYA CLUB & NA AREIA BAR - APPLICATION CONFIGURATION
   Fonte única de dados comerciais. Altere aqui e todo o site é atualizado.
   ========================================================================== */

export const CONFIG = {
  SITE_URL: 'https://laplaya-club.vercel.app/',

  // WhatsApp da recepção: código do país (55) + DDD (16) + número
  WHATSAPP_PHONE: '5516999641866',

  // Redes Sociais Oficiais
  INSTAGRAM_CLUB: 'https://instagram.com/laplaya_club',
  INSTAGRAM_CLUB_HANDLE: '@laplaya_club',
  INSTAGRAM_BAR: 'https://instagram.com/_naareiabar',
  INSTAGRAM_BAR_HANDLE: '@_naareiabar',

  // Dados da Empresa
  COMPANY_NAME: 'La Playa Club LTDA',
  CNPJ: '47.479.182/0001-99',
  ADDRESS_STREET: 'Av. Baldan, 3050 - Residencial das Acácias',
  ADDRESS_CITY: 'Matão - SP',
  ADDRESS_CEP: '15990-536',
  GOOGLE_MAPS_URL: 'https://maps.google.com/?q=Av.+Baldan,+3050+-+Residencial+das+Ac%C3%A1cias,+Mat%C3%A3o+-+SP',
  GOOGLE_MAPS_EMBED:
    'https://www.google.com/maps?q=Av.+Baldan,+3050+-+Residencial+das+Ac%C3%A1cias,+Mat%C3%A3o+-+SP&output=embed',

  // Horários de funcionamento (fuso de São Paulo). Fonte única: o texto da
  // seção Localização e o status "aberto/fechado" do site saem daqui.
  // Dias: 0 = domingo ... 6 = sábado. Fechamento à meia-noite = '24:00'.
  // Sem horários depois da meia-noite (ex.: 18h às 2h) por enquanto.
  SCHEDULE: {
    // Arena, aulas, quadras e recepção do WhatsApp
    arena: {
      0: [['07:00', '20:00']],
      1: [['07:00', '22:30']],
      2: [['07:00', '22:30']],
      3: [['07:00', '22:30']],
      4: [['07:00', '22:30']],
      5: [['07:00', '22:30']],
      6: [['07:00', '20:00']]
    },
    bar: {
      3: [['17:00', '23:30']],
      4: [['17:00', '23:30']],
      5: [['17:00', '23:30']],
      6: [['11:00', '24:00']],
      0: [['11:00', '21:00']]
    }
  },

  // Métricas de acesso e conversão (src/modules/analytics.js)
  ANALYTICS: {
    // Vercel Web Analytics: sem cookies. Ative em Vercel > projeto > Analytics.
    vercel: true,
    // Google Analytics 4 (opcional): cole o ID "G-XXXXXXXXXX" para ativar.
    // Começa com consentimento negado (sem cookies) até existir o aviso de LGPD.
    ga4Id: 'G-WRSSK9F1LY'
  },

  // Fotos do site. Deixe null enquanto a foto não existir em /public/assets/img:
  // o site mostra um bloco de marca no lugar, sem gerar requisições 404.
  IMAGES: {
    logo: '/assets/img/logo.png',
    hero: null, // ex: '/assets/img/hero-bg.jpg'
    beachTennis: null, // ex: '/assets/img/beach-tennis.jpg'
    futevolei: null, // ex: '/assets/img/futevolei.jpg'
    voleiPraia: null // ex: '/assets/img/volei-praia.jpg'
  }
};
