export interface CharacterOption {
  id: string;
  name: string;
  image: any;
}

export const CHARACTERS_DATA: Record<string, CharacterOption[]> = {
  "Formas Mágicas": [
    { id: "Senhor Quadrado", name: "Senhor\nQuadrado", image: require("../../assets/senhorQuadrado 1.png") },
    { id: "Senhor Triângulo", name: "Senhor\nTriângulo", image: require("../../assets/senhorTriângulo 1.png") },
    { id: "Senhor Octógono", name: "Senhor\nOctógono", image: require("../../assets/senhorOctógono 1.png") },
    { id: "Senhor Círculo", name: "Senhor\nCírculo", image: require("../../assets/senhorCírculo 1.png") },
    { id: "Senhora Retângulo", name: "Senhora\nRetângulo", image: require("../../assets/senhoraRetângulo 1.png") },
    { id: "Senhor Pentágono", name: "Senhor\nPentágono", image: require("../../assets/senhorpentagono 1.png") },
  ],
  "Animais Divertidos": [
    { id: "Leãozinho", name: "Leãozinho\nCorajoso", image: require("../../assets/logoVertical.png") },
    { id: "Ursinho", name: "Ursinho\nPardo", image: require("../../assets/logoVertical.png") },
  ],
  "Heróis Fantásticos": [],
  "Transportes Encantados": [],
  "Dinossauros Amigos": [],
  "Elementos Animados": [],
};

// 🔥 FUNÇÃO MÁGICA: Busca a imagem do herói independente da categoria
export const getCharacterImageById = (characterId: string | undefined | null) => {
  if (!characterId) return null;
  
  for (const category in CHARACTERS_DATA) {
    const character = CHARACTERS_DATA[category].find((char) => char.id === characterId);
    if (character) {
      return character.image;
    }
  }
  return null;
};