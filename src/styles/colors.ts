/**
 * Kids Club - Paleta de Cores Oficial
 * Cores extraídas da logo para manter consistência visual
 */

export const colors = {
  // Cores primárias da logo (vibrantes)
  pink: '#FF1B8D',      // K - Rosa/Magenta vibrante
  cyan: '#00D9FF',      // i - Ciano elétrico
  orange: '#FFB84D',    // D - Laranja (com gradiente para amarelo)
  lime: '#B4E800',      // S - Verde-limão vibrante
  purple: '#A020F0',    // club - Roxo elétrico

  // Cores secundárias (para variações)
  pinkLight: '#FF3B7F',
  cyanLight: '#5DD9E8',
  limeLight: '#A8E063',
  purpleLight: '#B565D8',

  // Cores de apoio
  yellow: '#FFD700',    // Para gradiente do D
  orangeDark: '#FF8C00', // Para gradiente do D
} as const;

// Classes Tailwind prontas para uso
export const gradients = {
  pinkPurple: 'from-[#FF1B8D] to-[#A020F0]',
  cyanLime: 'from-[#00D9FF] to-[#B4E800]',
  orangePink: 'from-[#FFB84D] to-[#FF1B8D]',
  purpleCyan: 'from-[#A020F0] to-[#00D9FF]',
  rainbow: 'from-[#FF1B8D] via-[#00D9FF] via-[#FFB84D] via-[#B4E800] to-[#A020F0]',
} as const;
