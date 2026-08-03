import { 
  Apple, Car, Cat, Dog, Fish, Gift, Heart, Rocket, Star, Sun, Smile, Pizza, IceCream, Cake, Bomb, Square, Circle, Triangle, Hexagon, Octagon
} from 'lucide-react-native';

export interface MatchingPair {
  id: string;
  iconName: string;
  iconColor: string;
  count: number;
  numberOption: number;
}

export interface ActivityContent {
  gameMode: 'MULTIPLE_CHOICE' | 'MATCHING';
  question: string;
  iconName?: string;  
  iconColor?: string; 
  iconCount?: number; 
  options?: (number | string)[];
  correctAnswer?: number | string;
  matchingPairs?: MatchingPair[];
}

export interface Activity {
  id: number;
  type: string;
  level: number;
  content: string; 
}

export const LucideActivityIcons: Record<string, React.ComponentType<any>> = {
  Apple, Car, Cat, Dog, Fish, Gift, Heart, Rocket, Star, Sun, Smile, Pizza, IceCream, Cake, Bomb, Square, Circle, Triangle, Hexagon, Octagon
};

export const LOCAL_ACTIVITIES: Record<number, Activity[]> = {
  1: [
    // ==========================================================
    // 🟢 JORNADA DOS NÚMEROS: CONTAGEM (MULTÍPLA ESCOLHA)
    // ==========================================================
    { id: 101, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas maçãs vermelhas você vê?", iconName: "Apple", iconColor: "#FF3B30", iconCount: 3, options: [2, 3, 4], correctAnswer: 3 }) },
    { id: 102, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Conte os peixinhos na tela:", iconName: "Fish", iconColor: "#00E676", iconCount: 2, options: [1, 4, 2], correctAnswer: 2 }) },
    { id: 103, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas estrelas estão brilhando?", iconName: "Star", iconColor: "#FFD147", iconCount: 5, options: [4, 5, 6], correctAnswer: 5 }) },
    { id: 104, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Vamos contar os foguetes?", iconName: "Rocket", iconColor: "#FF9100", iconCount: 1, options: [1, 3, 2], correctAnswer: 1 }) },
    { id: 105, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos corações temos aqui?", iconName: "Heart", iconColor: "#F44336", iconCount: 4, options: [3, 4, 5], correctAnswer: 4 }) },
    { id: 106, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas fatias de pizza?", iconName: "Pizza", iconColor: "#FF9800", iconCount: 6, options: [5, 6, 7], correctAnswer: 6 }) },
    { id: 107, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Conte os sorvetes!", iconName: "IceCream", iconColor: "#E91E63", iconCount: 2, options: [1, 2, 3], correctAnswer: 2 }) },
    { id: 108, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos cachorrinhos brincando?", iconName: "Dog", iconColor: "#8D6E63", iconCount: 4, options: [4, 5, 6], correctAnswer: 4 }) },
    { id: 109, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos carros na pista?", iconName: "Car", iconColor: "#2196F3", iconCount: 5, options: [3, 4, 5], correctAnswer: 5 }) },
    { id: 110, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos gatinhos fofos?", iconName: "Cat", iconColor: "#795548", iconCount: 7, options: [6, 7, 8], correctAnswer: 7 }) },
    { id: 111, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Olha o Sol! Quantos tem?", iconName: "Sun", iconColor: "#FFC107", iconCount: 1, options: [1, 2, 3], correctAnswer: 1 }) },
    { id: 112, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos bolos de aniversário?", iconName: "Cake", iconColor: "#9C27B0", iconCount: 3, options: [2, 3, 4], correctAnswer: 3 }) },
    { id: 113, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos presentes mágicos?", iconName: "Gift", iconColor: "#00BCD4", iconCount: 8, options: [7, 8, 9], correctAnswer: 8 }) },
    { id: 114, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Conte as carinhas felizes!", iconName: "Smile", iconColor: "#4CAF50", iconCount: 9, options: [8, 9, 10], correctAnswer: 9 }) },
    { id: 115, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas bombinhas para estourar?", iconName: "Bomb", iconColor: "#607D8B", iconCount: 4, options: [2, 4, 6], correctAnswer: 4 }) },

    // ==========================================================
    // 🟡 JORNADA DOS NÚMEROS: CONTAGEM (LIGAR / MATCHING)
    // ==========================================================
    { id: 116, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Ligue os objetos aos números certos!", matchingPairs: [ { id: "m1", iconName: "Star", iconColor: "#FFD147", count: 2, numberOption: 2 }, { id: "m2", iconName: "Rocket", iconColor: "#FF9100", count: 4, numberOption: 4 }, { id: "m3", iconName: "Fish", iconColor: "#00E676", count: 1, numberOption: 1 } ] }) },
    { id: 117, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Associe as quantidades corretas!", matchingPairs: [ { id: "m4", iconName: "Apple", iconColor: "#FF3B30", count: 3, numberOption: 3 }, { id: "m5", iconName: "Car", iconColor: "#2196F3", count: 5, numberOption: 5 }, { id: "m6", iconName: "Dog", iconColor: "#8D6E63", count: 2, numberOption: 2 } ] }) },
    { id: 118, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Ligue as comidinhas aos números!", matchingPairs: [ { id: "m7", iconName: "Pizza", iconColor: "#FF9800", count: 6, numberOption: 6 }, { id: "m8", iconName: "IceCream", iconColor: "#E91E63", count: 4, numberOption: 4 }, { id: "m9", iconName: "Cake", iconColor: "#9C27B0", count: 1, numberOption: 1 } ] }) },
    { id: 119, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Vamos ligar os presentes?", matchingPairs: [ { id: "m10", iconName: "Gift", iconColor: "#00BCD4", count: 7, numberOption: 7 }, { id: "m11", iconName: "Smile", iconColor: "#4CAF50", count: 3, numberOption: 3 }, { id: "m12", iconName: "Sun", iconColor: "#FFC107", count: 5, numberOption: 5 } ] }) },
    { id: 120, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Quais os números certinhos?", matchingPairs: [ { id: "m13", iconName: "Bomb", iconColor: "#607D8B", count: 4, numberOption: 4 }, { id: "m14", iconName: "Heart", iconColor: "#F44336", count: 8, numberOption: 8 }, { id: "m15", iconName: "Cat", iconColor: "#795548", count: 6, numberOption: 6 } ] }) },
    { id: 121, type: 'COUNTING', level: 1, content: JSON.stringify({ gameMode: 'MATCHING', question: "Ligue cada caixinha ao seu número!", matchingPairs: [ { id: "m16", iconName: "Apple", iconColor: "#FF3B30", count: 9, numberOption: 9 }, { id: "m17", iconName: "Fish", iconColor: "#00E676", count: 2, numberOption: 2 }, { id: "m18", iconName: "Star", iconColor: "#FFD147", count: 5, numberOption: 5 } ] }) },

    // ==========================================================
    // 🔵 JORNADA DAS OPERAÇÕES: ADIÇÃO E SUBTRAÇÃO
    // ==========================================================
    { id: 122, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Se você tem 2 maçãs e ganha mais 1, com quantas fica?", iconName: "Apple", iconColor: "#FF3B30", iconCount: 3, options: [2, 3, 4], correctAnswer: 3 }) },
    { id: 123, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Você tinha 3 estrelas e deu 1. Quantas sobraram?", iconName: "Star", iconColor: "#FFD147", iconCount: 2, options: [1, 2, 3], correctAnswer: 2 }) },
    { id: 124, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "2 gatinhos + 2 gatinhos é igual a?", iconName: "Cat", iconColor: "#795548", iconCount: 4, options: [3, 4, 5], correctAnswer: 4 }) },
    { id: 125, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Temos 5 peixes. 2 foram nadar longe. Quantos ficaram?", iconName: "Fish", iconColor: "#00E676", iconCount: 3, options: [2, 3, 4], correctAnswer: 3 }) },
    { id: 126, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quanto é 1 foguete mais 1 foguete?", iconName: "Rocket", iconColor: "#FF9100", iconCount: 2, options: [1, 2, 3], correctAnswer: 2 }) },
    { id: 127, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Você tinha 4 fatias de pizza e comeu 2. Sobraram...", iconName: "Pizza", iconColor: "#FF9800", iconCount: 2, options: [1, 2, 3], correctAnswer: 2 }) },
    { id: 128, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "3 corações + 3 corações é igual a?", iconName: "Heart", iconColor: "#F44336", iconCount: 6, options: [5, 6, 7], correctAnswer: 6 }) },
    { id: 129, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Seu cachorro tinha 6 ossos, escondeu 1. Com quantos ficou?", iconName: "Dog", iconColor: "#8D6E63", iconCount: 5, options: [4, 5, 6], correctAnswer: 5 }) },
    { id: 130, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quanto é 4 carros + 1 carro?", iconName: "Car", iconColor: "#2196F3", iconCount: 5, options: [4, 5, 6], correctAnswer: 5 }) },
    { id: 131, type: 'OPERATIONS', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Você tem 7 presentes. Abriu 2. Quantos faltam abrir?", iconName: "Gift", iconColor: "#00BCD4", iconCount: 5, options: [5, 6, 7], correctAnswer: 5 }) },

    // ==========================================================
    // 🟣 JORNADA DA LÓGICA: SEQUÊNCIAS (NOVO!)
    // ==========================================================
    { id: 132, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número falta?\n\n1, __, 3", options: [2, 4, 5], correctAnswer: 2 }) },
    { id: 133, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete a sequência:\n\n3, 4, 5, __", options: [5, 6, 7], correctAnswer: 6 }) },
    { id: 134, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Que número vem antes?\n\n__, 2, 3, 4", options: [0, 1, 5], correctAnswer: 1 }) },
    { id: 135, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Preencha o espaço vazio:\n\n5, __, 7, 8", options: [4, 6, 9], correctAnswer: 6 }) },
    { id: 136, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contagem regressiva! O que falta?\n\n9, 8, __, 6", options: [5, 7, 10], correctAnswer: 7 }) },
    { id: 137, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Pulando de 2 em 2:\n\n2, 4, __, 8", options: [5, 6, 7], correctAnswer: 6 }) },
    { id: 138, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número completa a fila?\n\n7, 8, 9, __", options: [10, 11, 12], correctAnswer: 10 }) },
    { id: 139, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Descubra o número escondido:\n\n__, 5, 6, 7", options: [2, 3, 4], correctAnswer: 4 }) },
    { id: 140, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contando para trás! Qual é o próximo?\n\n5, 4, 3, __", options: [1, 2, 4], correctAnswer: 2 }) },
    { id: 141, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números pares:\n\n__, 4, 6, 8", options: [1, 2, 3], correctAnswer: 2 }) },
    { id: 142, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números ímpares:\n\n1, 3, __, 7", options: [4, 5, 6], correctAnswer: 5 }) },
    { id: 143, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual é o vizinho que falta?\n\n6, __, 8", options: [5, 7, 9], correctAnswer: 7 }) },
    { id: 144, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Vamos descer a escada dos números:\n\n10, 9, 8, __", options: [6, 7, 8], correctAnswer: 7 }) },
    { id: 145, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Que número vem depois do zero?\n\n0, __, 2, 3", options: [1, 4, 5], correctAnswer: 1 }) },
    { id: 146, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Olhe bem e complete:\n\n8, __, 10", options: [7, 9, 11], correctAnswer: 9 }) },
    // Adicione estes objetos no final da sua lista dentro de LOCAL_ACTIVITIES[1]:
{ id: 501, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número falta?\n\n1, __, 3", options: [2, 4, 5], correctAnswer: 2 }) },
{ id: 502, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete a sequência:\n\n3, 4, 5, __", options: [5, 6, 7], correctAnswer: 6 }) },
{ id: 503, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Que número vem antes?\n\n__, 2, 3, 4", options: [0, 1, 5], correctAnswer: 1 }) },
{ id: 504, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Preencha o espaço vazio:\n\n5, __, 7, 8", options: [4, 6, 9], correctAnswer: 6 }) },
{ id: 505, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contagem regressiva! O que falta?\n\n5, 4, __, 2", options: [1, 3, 6], correctAnswer: 3 }) },
{ id: 506, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Pulando de 2 em 2:\n\n2, 4, __, 8", options: [5, 6, 7], correctAnswer: 6 }) },
{ id: 507, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número completa a fila?\n\n7, 8, 9, __", options: [10, 11, 12], correctAnswer: 10 }) },
{ id: 508, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Descubra o número escondido:\n\n__, 5, 6, 7", options: [2, 3, 4], correctAnswer: 4 }) },
{ id: 509, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contando para trás! Qual é o próximo?\n\n4, 3, 2, __", options: [0, 1, 5], correctAnswer: 1 }) },
{ id: 510, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual é o vizinho que falta?\n\n6, __, 8", options: [5, 7, 9], correctAnswer: 7 }) },
{ id: 511, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números pares:\n\n__, 4, 6, 8", options: [1, 2, 3], correctAnswer: 2 }) },
{ id: 512, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números ímpares:\n\n1, 3, __, 7", options: [4, 5, 6], correctAnswer: 5 }) },
{ id: 513, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Vamos descer a escada dos números:\n\n10, 9, 8, __", options: [6, 7, 8], correctAnswer: 7 }) },
{ id: 514, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Que número vem depois do zero?\n\n0, __, 2, 3", options: [1, 4, 5], correctAnswer: 1 }) },
{ id: 515, type: 'SEQUENCE', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Olhe bem e complete:\n\n8, __, 10", options: [7, 9, 11], correctAnswer: 9 }) },
// Adicione estes objetos no final da sua lista dentro de LOCAL_ACTIVITIES[1]:
{ id: 601, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MAIOR?", options: [3, 7, 5], correctAnswer: 7 }) },
{ id: 602, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MENOR?", options: [2, 6, 4], correctAnswer: 2 }) },
{ id: 603, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MAIOR?", options: [9, 1, 4], correctAnswer: 9 }) },
{ id: 604, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MENOR?", options: [8, 5, 10], correctAnswer: 5 }) },
{ id: 605, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é IGUAL a 5?", options: [3, 5, 8], correctAnswer: 5 }) },
{ id: 606, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quem tem mais? 8 doces ou 4 doces?", options: [8, 4], correctAnswer: 8 }) },
{ id: 607, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quem tem menos? 2 bolas ou 6 bolas?", options: [2, 6], correctAnswer: 2 }) },
{ id: 608, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é maior que 7?", options: [5, 7, 9], correctAnswer: 9 }) },
{ id: 609, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é menor que 3?", options: [1, 3, 5], correctAnswer: 1 }) },
{ id: 610, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Escolha o MAIOR número da lista:", options: [1, 3, 2], correctAnswer: 3 }) },
{ id: 611, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Escolha o MENOR número da lista:", options: [10, 6, 9], correctAnswer: 6 }) },
{ id: 612, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Se o João tem 6 carrinhos e a Maria tem 9, quem tem MAIS?", options: ["João", "Maria"], correctAnswer: "Maria" }) },
{ id: 613, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Se a caixa A tem 4 maçãs e a caixa B tem 2, qual tem MENOS?", options: ["Caixa A", "Caixa B"], correctAnswer: "Caixa B" }) },
{ id: 614, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número fica bem no MEIO entre o 1 e o 3?", options: [0, 2, 4], correctAnswer: 2 }) },
{ id: 615, type: 'COMPARISON', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número não é igual a 4?", options: [4, 4, 9], correctAnswer: 9 }) },
// ==========================================================
    // 🔵 JORNADA DAS FORMAS (SHAPES) - IDs Livres na Faixa 700
    // ==========================================================
    { id: 701, type: 'SHAPES', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual destas formas é um CÍRCULO?", iconName: 'Circle', iconColor: '#FF5E5E', iconCount: 1, options: ["Quadrado", "Círculo", "Triângulo"], correctAnswer: "Círculo" }) },
    { id: 702, type: 'SHAPES', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas pontas (lados) tem um TRIÂNGULO?", iconName: 'Triangle', iconColor: '#20D672', iconCount: 1, options: [2, 3, 4], correctAnswer: 3 }) },
    { id: 703, type: 'SHAPES', level: 1, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual forma parece uma caixa de presente?", iconName: 'Square', iconColor: '#00C3FF', iconCount: 1, options: ["Círculo", "Triângulo", "Quadrado"], correctAnswer: "Quadrado" }) },
    { id: 704, type: 'SHAPES', level: 1, content: JSON.stringify({
        gameMode: 'MATCHING',
        question: "Ligue a forma ao número de pontas que ela tem!",
        matchingPairs: [
            { id: 'f1', iconName: 'Triangle', iconColor: '#20D672', count: 1, numberOption: 3 },
            { id: 'f2', iconName: 'Square', iconColor: '#00C3FF', count: 1, numberOption: 4 },
            { id: 'f3', iconName: 'Hexagon', iconColor: '#B95DFF', count: 1, numberOption: 6 }
        ]
    })},
    { id: 705, type: 'SHAPES', level: 1, content: JSON.stringify({
        gameMode: 'MATCHING',
        question: "Ligue a quantidade correta de formas!",
        matchingPairs: [
            { id: 'f4', iconName: 'Circle', iconColor: '#FF5E5E', count: 1, numberOption: 1 },
            { id: 'f5', iconName: 'Triangle', iconColor: '#20D672', count: 2, numberOption: 2 },
            { id: 'f6', iconName: 'Square', iconColor: '#FFB700', count: 3, numberOption: 3 }
        ]
    })},
    { id: 801, type: 'SHAPES', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual forma tem 4 lados (pontas) iguais?", iconName: 'Square', iconColor: '#00C3FF', iconCount: 1, options: ["Triângulo", "Quadrado", "Círculo"], correctAnswer: "Quadrado" }) },
    { id: 802, type: 'SHAPES', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas pontas tem um HEXÁGONO?", iconName: 'Hexagon', iconColor: '#B95DFF', iconCount: 1, options: [5, 6, 8], correctAnswer: 6 }) },
    { id: 803, type: 'SHAPES', level: 2, content: JSON.stringify({ 
        gameMode: 'MATCHING', 
        question: "Ligue a forma ao número de pontas (lados) dela!", 
        matchingPairs: [ 
            { id: 'f2_1', iconName: 'Square', iconColor: '#FFB700', count: 1, numberOption: 4 }, 
            { id: 'f2_2', iconName: 'Triangle', iconColor: '#20D672', count: 1, numberOption: 3 }, 
            { id: 'f2_3', iconName: 'Octagon', iconColor: '#FF5E5E', count: 1, numberOption: 8 } 
        ] 
    }) },
    { id: 804, type: 'SHAPES', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual forma é redondinha e NÃO tem nenhuma ponta?", iconName: 'Circle', iconColor: '#FF5E5E', iconCount: 1, options: ["Quadrado", "Círculo", "Hexágono"], correctAnswer: "Círculo" }) },
  ],
  2: [
    // CONTAGEM
    { id: 201, type: 'COUNTING', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas estrelas cintilantes?", iconName: "Star", iconColor: "#FFD147", iconCount: 8, options: [7, 8, 9], correctAnswer: 8 }) },
    { id: 202, type: 'COUNTING', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Conte os presentes coloridos:", iconName: "Gift", iconColor: "#00BCD4", iconCount: 12, options: [10, 12, 14], correctAnswer: 12 }) },
    { id: 203, type: 'COUNTING', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantas carinhas felizes?", iconName: "Smile", iconColor: "#4CAF50", iconCount: 10, options: [9, 10, 11], correctAnswer: 10 }) },
    { id: 204, type: 'COUNTING', level: 2, content: JSON.stringify({ gameMode: 'MATCHING', question: "Ligue os grandes grupos aos números!", matchingPairs: [ { id: "m2_1", iconName: "Apple", iconColor: "#FF3B30", count: 7, numberOption: 7 }, { id: "m2_2", iconName: "Car", iconColor: "#2196F3", count: 9, numberOption: 9 }, { id: "m2_3", iconName: "Dog", iconColor: "#8D6E63", count: 10, numberOption: 10 } ] }) },
    
    // OPERAÇÕES
    { id: 205, type: 'OPERATIONS', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quanto é 5 maçãs + 3 maçãs?", iconName: "Apple", iconColor: "#FF3B30", iconCount: 8, options: [7, 8, 9], correctAnswer: 8 }) },
    { id: 206, type: 'OPERATIONS', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Você tinha 10 pizzas e deu 4. Quantas sobraram?", iconName: "Pizza", iconColor: "#FF9800", iconCount: 6, options: [5, 6, 7], correctAnswer: 6 }) },
    { id: 207, type: 'OPERATIONS', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "4 gatinhos + 5 gatinhos é igual a?", iconName: "Cat", iconColor: "#795548", iconCount: 9, options: [8, 9, 10], correctAnswer: 9 }) },
    { id: 208, type: 'OPERATIONS', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Tinha 8 foguetes, 3 voaram pro espaço. Ficaram...", iconName: "Rocket", iconColor: "#FF9100", iconCount: 5, options: [4, 5, 6], correctAnswer: 5 }) },

    // SEQUÊNCIA
    { id: 209, type: 'SEQUENCE', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete a sequência:\n\n8, 9, 10, __", options: [11, 12, 13], correctAnswer: 11 }) },
    { id: 210, type: 'SEQUENCE', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Que número vem antes?\n\n__, 13, 14, 15", options: [11, 12, 16], correctAnswer: 12 }) },
    { id: 211, type: 'SEQUENCE', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Pulando de 2 em 2:\n\n6, 8, __, 12", options: [9, 10, 11], correctAnswer: 10 }) },
    { id: 212, type: 'SEQUENCE', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contagem regressiva!\n\n15, 14, __, 12", options: [11, 13, 16], correctAnswer: 13 }) },

    // COMPARAÇÃO
    { id: 213, type: 'COMPARISON', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MAIOR?", options: [11, 14, 9], correctAnswer: 14 }) },
    { id: 214, type: 'COMPARISON', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é o MENOR?", options: [15, 12, 18], correctAnswer: 12 }) },
    { id: 215, type: 'COMPARISON', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quem tem mais? 12 sorvetes ou 9 sorvetes?", options: [12, 9], correctAnswer: 12 }) },
    { id: 216, type: 'COMPARISON', level: 2, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número é maior que 10 e menor que 12?", options: [9, 11, 13], correctAnswer: 11 }) }
  ],

  // ==========================================================
  // 🚀 NÍVEL 3: AVANÇADO (Números até 20, operações duplas)
  // ==========================================================
  3: [
    // CONTAGEM
    { id: 301, type: 'COUNTING', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Um desafio de mestre! Quantos corações?", iconName: "Heart", iconColor: "#F44336", iconCount: 15, options: [14, 15, 16], correctAnswer: 15 }) },
    { id: 302, type: 'COUNTING', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quantos peixes no fundo do mar?", iconName: "Fish", iconColor: "#00E676", iconCount: 18, options: [17, 18, 19], correctAnswer: 18 }) },
    { id: 303, type: 'COUNTING', level: 3, content: JSON.stringify({ gameMode: 'MATCHING', question: "Ligue os enormes grupos aos números!", matchingPairs: [ { id: "m3_1", iconName: "Star", iconColor: "#FFD147", count: 12, numberOption: 12 }, { id: "m3_2", iconName: "Rocket", iconColor: "#FF9100", count: 15, numberOption: 15 }, { id: "m3_3", iconName: "Bomb", iconColor: "#607D8B", count: 20, numberOption: 20 } ] }) },

    // OPERAÇÕES
    { id: 304, type: 'OPERATIONS', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quanto é 10 + 5?", iconName: "Gift", iconColor: "#00BCD4", iconCount: 15, options: [14, 15, 16], correctAnswer: 15 }) },
    { id: 305, type: 'OPERATIONS', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Você tem 15 e perde 5. Com quanto fica?", iconName: "Apple", iconColor: "#FF3B30", iconCount: 10, options: [9, 10, 11], correctAnswer: 10 }) },
    { id: 306, type: 'OPERATIONS', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quanto é 12 cachorros + 4 cachorros?", iconName: "Dog", iconColor: "#8D6E63", iconCount: 16, options: [15, 16, 18], correctAnswer: 16 }) },
    { id: 307, type: 'OPERATIONS', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Se você tem 20 bombas e estoura 10. Sobram...", iconName: "Bomb", iconColor: "#607D8B", iconCount: 10, options: [8, 10, 12], correctAnswer: 10 }) },

    // SEQUÊNCIA
    { id: 308, type: 'SEQUENCE', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números grandões:\n\n16, 17, 18, __", options: [19, 20, 21], correctAnswer: 19 }) },
    { id: 309, type: 'SEQUENCE', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Contando de trás para frente:\n\n20, 19, __, 17", options: [16, 18, 21], correctAnswer: 18 }) },
    { id: 310, type: 'SEQUENCE', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número falta pulando de 2 em 2?\n\n14, 16, __, 20", options: [17, 18, 19], correctAnswer: 18 }) },
    { id: 311, type: 'SEQUENCE', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Complete os números ímpares grandes:\n\n11, 13, __, 17", options: [14, 15, 16], correctAnswer: 15 }) },

    // COMPARAÇÃO
    { id: 312, type: 'COMPARISON', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual é o MAIOR de todos?", options: [16, 19, 13], correctAnswer: 19 }) },
    { id: 313, type: 'COMPARISON', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual é o MENOR de todos?", options: [20, 17, 14], correctAnswer: 14 }) },
    { id: 314, type: 'COMPARISON', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Quem tem menos? 18 carros ou 15 carros?", options: [18, 15], correctAnswer: 15 }) },
    { id: 315, type: 'COMPARISON', level: 3, content: JSON.stringify({ gameMode: 'MULTIPLE_CHOICE', question: "Qual número fica bem no meio entre 10 e 20?", options: [12, 15, 18], correctAnswer: 15 }) }
  ]
};