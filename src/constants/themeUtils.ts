// Mapeamento de cores fortes para tons pastéis
export const getPastelColor = (color: string): string => {
  const pastels: { [key: string]: string } = {
    '#00C3FF': '#BAF0FF', // Azul claro
    '#FFD147': '#FFF0B3', // Amarelo claro
    '#34C759': '#C7F0D1', // Verde claro
    '#FF3B30': '#FFC7C4', // Vermelho claro
    '#FF2D55': '#FFC4D1', // Rosa claro
    '#AF52DE': '#E1C4F0', // Roxo claro
    '#FF69B4': '#FFD1E8', // Rosa suave
    '#C8A2C8': '#E8DCE8', // Lilás suave
    '#8B4513': '#D4BAA3', // Marrom suave
  };
  return pastels[color] || color;
};

// Função mágica que qualquer tela do seu app vai usar
export const getActiveThemeColor = (profile: any): string => {
  const defaultColor = '#00C3FF'; // Cor padrão do app
  if (!profile) return defaultColor;

  const baseColor = profile.themeColor || defaultColor;
  
  // Se o usuário tiver sensibilidade a cores fortes, retorna o pastel. Se não, a cor normal.
  return profile.colorSensitivity ? getPastelColor(baseColor) : baseColor;
};

export const getFontScale = (profile: any): number => {
  // Se a criança ou os pais escolherem GRANDE, aumentamos a fonte em 25% (1.25). 
  // Caso contrário, mantém o tamanho original (1).
  return profile?.fontSize === 'GRANDE' ? 1.25 : 1;
};