export interface Service {
  title: string;
  description: string;
  /** File name in public/Assets/Imgs/Services */
  image: string;
}

export const services: Service[] = [
  { title: 'Muddring', description: 'Muddrar med en gripskoppa.', image: 'muddring.webp' },
  { title: 'Pålning', description: 'Pålar med det material du önskar.', image: 'polning.webp' },
  { title: 'Bogsering', description: 'Bogsering och sjötransport.', image: 'bogsering.webp' },
  {
    title: 'Sonar',
    description: 'Sonarkörning för bottenkartering, sök efter vrak och grund.',
    image: 'sonar.webp',
  },
  {
    title: 'Sprängning',
    description: 'Spränger och spräcker sten ovan och under vatten.',
    image: 'sprangning.webp',
  },
  { title: 'Dykning', description: 'Dykbesiktning och bärgning.', image: 'dykning.webp' },
  { title: 'Ekolodsmätning', description: 'Mäter djupet runt t.ex. din brygga.', image: 'sonar.webp' },
  {
    title: 'Tillstånd',
    description: 'Behjälplig i ansökningsförfarande eller fullständig handläggning.',
    image: 'tillstond.webp',
  },
  { title: 'Sjötransport', description: 'Max 16 ton.', image: 'transport.webp' },
  { title: 'Sjötaxi', description: 'Sjötaxi på Hjälmaren. Max 8 pers.', image: 'taxi.webp' },
  { title: 'Annat', description: 'Beskriv ditt behov.', image: 'annat.webp' },
];
