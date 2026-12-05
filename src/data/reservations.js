/* Regras do modal de agendamento e mensagens do WhatsApp. */

export const SERVICE_OPTIONS = [
  { value: 'Beach Tennis', label: 'Beach Tennis (Locação / Day Use)' },
  { value: 'Futevôlei', label: 'Futevôlei (Aulas / Locação / Day Use)' },
  { value: 'Vôlei de Praia', label: 'Vôlei de Praia (Locação / Day Use)' },
  { value: 'Na Areia Bar', label: 'Na Areia Bar (Reserva de Mesa)' },
  { value: 'Outro assunto', label: 'Outro assunto' }
];

export const REQUEST_TYPES = [
  { value: 'Aula Experimental de Futevôlei', label: 'Aula Experimental de Futevôlei' },
  { value: 'Locação de Horário de Quadra', label: 'Locação de Horário de Quadra' },
  { value: 'Day Use', label: 'Day Use' },
  { value: 'Reserva de Mesa', label: 'Reserva de Mesa no Bar' },
  { value: 'Dúvidas Gerais', label: 'Dúvidas Gerais' }
];

/**
 * Cada botão "Reservar/Agendar" do site aponta para um preset (data-preset).
 * O preset define título e pré-seleção do formulário; '' obriga o usuário a escolher.
 */
export const RESERVATION_PRESETS = {
  'Geral':          { title: 'Agendar no La Playa Club',              service: '',               type: '' },
  'Beach Tennis':   { title: 'Reservar Beach Tennis',                 service: 'Beach Tennis',   type: 'Locação de Horário de Quadra' },
  'Futevôlei':      { title: 'Agendar Aula Experimental de Futevôlei', service: 'Futevôlei',      type: 'Aula Experimental de Futevôlei' },
  'Vôlei de Praia': { title: 'Reservar Vôlei de Praia',               service: 'Vôlei de Praia', type: 'Locação de Horário de Quadra' },
  'Locação Avulsa': { title: 'Locação Avulsa de Quadra',              service: '',               type: 'Locação de Horário de Quadra' },
  'Day Use':        { title: 'Day Use no La Playa Club',              service: '',               type: 'Day Use' },
  'Reserva no Bar': { title: 'Reserva de Mesa no Na Areia Bar',       service: 'Na Areia Bar',   type: 'Reserva de Mesa' }
};

/** Mensagens rápidas do popover flutuante do WhatsApp. */
export const QUICK_MESSAGES = [
  { id: 'aula', label: '⚽ Agendar Aula de Futevôlei', message: 'Olá! Gostaria de agendar uma *Aula Experimental de Futevôlei* no La Playa Club. Quais os horários disponíveis?' },
  { id: 'quadra', label: '⏳ Reservar Horário / Day Use', message: 'Olá! Gostaria de consultar os horários e valores para *Locação Avulsa de Quadra ou Day Use* pé na areia.' },
  { id: 'bar', label: '🍹 Reservar Mesa / Na Areia Bar', message: 'Olá! Gostaria de informações sobre *Reserva de Mesa* no Na Areia Bar.' },
  { id: 'evento', label: '🎂 Eventos e Festas Privadas', message: 'Olá! Gostaria de um orçamento para um *Evento Privado / Aniversário* no La Playa Club.' }
];

export function buildReservationMessage({ service, type, name }) {
  const lines = [
    'Olá! Vi o site do La Playa Club e gostaria de informações.',
    `📌 *Assunto:* ${type}`,
    `🎾 *Modalidade/Serviço:* ${service}`
  ];
  if (name) lines.push(`👤 *Meu Nome:* ${name}`);
  lines.push(type === 'Reserva de Mesa'
    ? 'Como funciona a reserva e quais datas estão disponíveis?'
    : 'Como funcionam os horários e valores disponíveis?');
  return lines.join('\n');
}

export function buildEventMessage({ type, people, name, date }) {
  const lines = [
    'Olá! Gostaria de um orçamento para realizar um Evento Privado no La Playa Club / Na Areia Bar.',
    `🎉 *Tipo de Evento:* ${type}`,
    `👥 *Estimativa de Convidados:* ${people}`
  ];
  if (date) lines.push(`📅 *Data desejada:* ${date.split('-').reverse().join('/')}`);
  lines.push(`👤 *Responsável:* ${name}`);
  lines.push('Poderiam me enviar informações sobre datas e opções de cardápio?');
  return lines.join('\n');
}
