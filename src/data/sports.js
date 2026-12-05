import { CONFIG } from '../config.js';

/* Conteúdo das abas de modalidades da Arena. */
export const SPORTS = [
  {
    id: 'beachtennis',
    name: 'Beach Tennis',
    icon: 'fa-solid fa-table-tennis-paddle-ball',
    badge: 'Locação & Day Use',
    description: 'O esporte que é a cara do verão! Reúna seus amigos para partidas dinâmicas e divertidas em quadras com areia tratada e estrutura completa.',
    checklist: [
      'Locação avulsa por hora para você e seu grupo jogar.',
      'Opção de Day Use para curtir a estrutura o dia todo.',
      'Quadras iluminadas para partidas diurnas e noturnas.'
    ],
    cta: 'Reservar Quadra ou Day Use',
    image: CONFIG.IMAGES.beachTennis,
    imageAlt: 'Quadra de Beach Tennis do La Playa Club',
    overlay: { icon: 'fa-solid fa-clock', text: 'Locação Avulsa & Day Use' }
  },
  {
    id: 'futevolei',
    name: 'Futevôlei',
    icon: 'fa-solid fa-futbol',
    badge: 'Aulas Exclusivas & Locação',
    description: 'A essência do esporte brasileiro na areia! Oferecemos <strong>Aulas Exclusivas com professores qualificados</strong> para todos os níveis, além de locação avulsa de quadras e Day Use.',
    checklist: [
      '<strong>Aulas com Professores</strong> (do iniciante ao avançado).',
      'Treinos de passe, recepção, ataque e condicionamento físico.',
      'Locação avulsa de quadras e Day Use com a galera.'
    ],
    cta: 'Agendar Aula Experimental de Futevôlei',
    image: CONFIG.IMAGES.futevolei,
    imageAlt: 'Futevôlei na areia do La Playa Club',
    overlay: { icon: 'fa-solid fa-fire', text: 'Aulas Diárias + Locação' }
  },
  {
    id: 'voleipraia',
    name: 'Vôlei de Praia',
    icon: 'fa-solid fa-volleyball',
    badge: 'Locação & Day Use',
    description: 'Saque, levantamento e ataques no sol ou sob os refletores noturnos! O clássico vôlei de praia para duplas ou quartetos com rede ajustável.',
    checklist: [
      'Locação avulsa de quadras oficiais por hora.',
      'Day Use para juntar a turma e jogar o dia inteiro.',
      'Iluminação noturna de alta precisão.'
    ],
    cta: 'Reservar Quadra ou Day Use',
    image: CONFIG.IMAGES.voleiPraia,
    imageAlt: 'Quadra de Vôlei de Praia do La Playa Club',
    overlay: { icon: 'fa-solid fa-sun', text: 'Locação Avulsa & Day Use' }
  }
];
