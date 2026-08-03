import React, { useState, useEffect, useRef } from 'react'; 
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, ScrollView, Animated, Image } from 'react-native'; 
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../contexts/AuthContext'; 
import { ArrowLeft, Settings, Star } from 'lucide-react-native'; 

import { LOCAL_ACTIVITIES, Activity, ActivityContent, LucideActivityIcons, MatchingPair } from '../constants/activitiesData';
import FeedbackModal from '../components/FeedbackModal'; 
import SettingsModal from '../components/SettingsModal'; 
import api from '../services/api';
// 🎨 Paleta de cores lúdicas para os botões de opção
const OPTION_COLORS = ['#FF5E5E', '#00C3FF', '#FFB700', '#20D672', '#B95DFF', '#FF8A00'];
const OPTION_SHADOWS = ['#D13B3B', '#0094FF', '#D19600', '#18A859', '#8C3CD1', '#D16D00'];

// 🌟 Importando a função global para buscar a imagem do herói
import { getCharacterImageById } from '../constants/charactersData'; 

const ACTIVITIES_PER_SESSION = 5;

// Frases de incentivo que mudam a cada rodada
const MOTIVATIONAL_PHRASES = [
  "Você consegue!",
  "Isso aí!",
  "Muito bem!",
  "Você é incrível!",
  "Vamos lá!"
];

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function PlayMission() {
  const { profile, registerMissionResult } = useAuth(); 
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();

  const [activities, setActivities] = useState<Activity[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedGroup, setSelectedGroup] = useState<MatchingPair | null>(null);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [completedPairs, setCompletedPairs] = useState<string[]>([]); 

  const [wrongAttempts, setWrongAttempts] = useState(0);

  const [modalVisible, setModalVisible] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const safeColor = (profile?.themeColor || '#00C3FF').toUpperCase();
  const currentLevel = profile?.level || 1;

  // 🎈 Animação flutuante para o mascote
  const floatAnim = useRef(new Animated.Value(0)).current;

  // 🦸‍♂️ CORREÇÃO AQUI: Alinhado com a interface Profile que usa apenas 'avatar'
  const selectedHeroKey = profile?.avatar;
  const heroSource = getCharacterImageById(selectedHeroKey);

  useEffect(() => {
    // Faz o mascote flutuar para cima e para baixo infinitamente
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -8, duration: 1500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1500, useNativeDriver: true })
      ])
    ).start();
  }, [floatAnim]);

  useEffect(() => {
    loadActivities();
  }, [profile, type]);

  useEffect(() => {
    if (selectedGroup && selectedNumber !== null) {
      if (selectedGroup.numberOption === selectedNumber) {
        const newCompleted = [...completedPairs, selectedGroup.id];
        setCompletedPairs(newCompleted);
        setSelectedGroup(null);
        setSelectedNumber(null);

        try {
          const currentActivity = activities[currentIndex];
          const parsed: ActivityContent = JSON.parse(currentActivity.content);
          if (parsed.matchingPairs && newCompleted.length === parsed.matchingPairs.length) {
            setIsSuccess(true);
            setModalVisible(true);
          }
        } catch (e) {}
      } else {
        setWrongAttempts(prev => prev + 1);
        setIsSuccess(false);
        setModalVisible(true);
        setSelectedGroup(null);
        setSelectedNumber(null);
      }
    }
  }, [selectedGroup, selectedNumber]);

  const loadActivities = () => {
    if (!profile || !type) {
      return;
    }
    
    setIsLoading(true);
    const allLocal = LOCAL_ACTIVITIES[currentLevel] || [];
    const filteredByType = allLocal.filter(act => act.type === type);

    const shuffled = shuffleArray(filteredByType);
    const sessionActivities = shuffled.slice(0, ACTIVITIES_PER_SESSION);

    setActivities(sessionActivities);
    setCompletedPairs([]);
    setCurrentIndex(0);
    setWrongAttempts(0); 
    setIsLoading(false);
  };

  const handleMultipleChoiceAnswer = (selectedOption: string | number, correctAnswer: string | number) => {
    if (selectedOption === correctAnswer) {
      setIsSuccess(true);
      setModalVisible(true);
    } else {
      setWrongAttempts(prev => prev + 1);
      setIsSuccess(false);
      setModalVisible(true);
    }
  };

  const salvarProgressoNoBanco = async () => {
    if (!profile || activities.length === 0) return;
    
    const tipoDaMissao = activities[0].type; 
    
    const mapaDeIdsDoBanco: Record<string, number> = {
      'COUNTING': 1000,   
      'OPERATIONS': 2000, 
      'SEQUENCE': 3000,   
      'COMPARISON': 4000,
      'SHAPES': 5000  
    };

    const idCorretoParaOBanco = mapaDeIdsDoBanco[tipoDaMissao];
    if (!idCorretoParaOBanco) return;

    const totalAtividades = activities.length;
    const acertos = Math.max(0, totalAtividades - wrongAttempts); 
    const erros = wrongAttempts;
    const pontuacao = acertos * 10; 

    const resultadoTexto = `Concluiu a missão de ${tipoDaMissao}`;

    try {
      await api.post('/progress/answer', {
        studentId: profile.id, 
        activityId: idCorretoParaOBanco, 
        answer: resultadoTexto, 
        timeSpentInSeconds: 120,
        correctAnswers: acertos,
        wrongAnswers: erros,
        score: pontuacao 
      });

      await registerMissionResult(tipoDaMissao, totalAtividades, acertos);
      
      console.log(`Progresso local e API sincronizados com sucesso!`);
    } catch (error) {
      console.error("Erro ao salvar progresso geral:", error);
    }
  };

  const handleModalAction = () => {
    setModalVisible(false);
    if (isSuccess) {
      nextActivity();
    }
  };

  const nextActivity = () => {
    setCompletedPairs([]);
    setSelectedGroup(null);
    setSelectedNumber(null);

    if (currentIndex < activities.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      salvarProgressoNoBanco();

      Alert.alert('Missão Cumprida! 🏆', 'Você foi incrível nessa rodada! Quer jogar de novo para descobrir novos desafios?', [
        { text: 'Voltar ao Menu', onPress: () => router.back() }
      ]);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', backgroundColor: safeColor }]}>
        <ActivityIndicator size="large" color="#FFF" />
      </View>
    );
  }

  if (activities.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', backgroundColor: safeColor }]}>
        <Text style={styles.errorText}>Nenhuma atividade encontrada! 😢</Text>
        <Text style={styles.errorSubText}>Buscando Tipo: "{type}" | Nível: {currentLevel}</Text>
        <TouchableOpacity style={[styles.backButton, { marginTop: 30 }]} onPress={() => router.back()}>
          <ArrowLeft color="#FF9F00" size={24} strokeWidth={3} />
        </TouchableOpacity>
      </View>
    );
  }

  const currentActivity = activities[currentIndex];
  let parsedContent: ActivityContent;
  
  try {
    parsedContent = JSON.parse(currentActivity.content);
  } catch (e) {
    parsedContent = { gameMode: 'MULTIPLE_CHOICE', question: 'Erro ao processar.', options: [], correctAnswer: 0 };
  }

  const mode = parsedContent.gameMode || 'MULTIPLE_CHOICE';
  
  const currentPhrase = MOTIVATIONAL_PHRASES[currentIndex % MOTIVATIONAL_PHRASES.length];

  return (
    <View style={[styles.container, { backgroundColor: safeColor }]}>
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.actionButton} onPress={() => router.back()}>
          <ArrowLeft color="#FF9F00" size={24} strokeWidth={3} />
        </TouchableOpacity>
        
        <Text style={styles.progressText}>Rodada: {currentIndex + 1} / {activities.length}</Text>
        
        <TouchableOpacity style={styles.actionButton} onPress={() => setIsSettingsVisible(true)}>
          <Settings color="#FF9F00" size={24} strokeWidth={3} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollCardContainer} showsVerticalScrollIndicator={false}>
        
        {/* MASCOTE FLUTUANTE INCENTIVADOR */}
        <Animated.View style={[styles.mascotContainer, { transform: [{ translateY: floatAnim }] }]}>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>{currentPhrase}</Text>
            <View style={styles.speechBubbleTriangle} />
          </View>
          
          <View style={styles.avatarWrapper}>
            {heroSource ? (
              <Image source={heroSource} style={styles.avatarImage} resizeMode="contain" />
            ) : (
              <View style={[styles.avatarImage, { backgroundColor: '#FFD147', justifyContent: 'center', alignItems: 'center' }]}>
                <Star color="#FFF" size={32} fill="#FFF" />
              </View>
            )}
          </View>
        </Animated.View>

        <View style={styles.card}>
          <Text style={styles.questionText}>{parsedContent.question}</Text>
          
          {mode === 'MULTIPLE_CHOICE' && (
            <View style={{ width: '100%', alignItems: 'center' }}>
              {parsedContent.iconName && (parsedContent.iconCount || 0) > 0 && (
                <View style={styles.vectorObjectsContainer}>
                  {Array.from({ length: parsedContent.iconCount || 0 }).map((_, index) => {
                    const Component = LucideActivityIcons[parsedContent.iconName!];
                    return (
                      <View key={index} style={styles.iconWrapper}>
                        <Component color={parsedContent.iconColor || '#000'} size={46} strokeWidth={2.5} />
                      </View>
                    );
                  })}
                </View>
              )}

              <View style={styles.optionsContainer}>
                {parsedContent.options?.map((option, index) => {
                  // Escolhe uma cor diferente para cada botão baseado no índice
                  const colorIndex = index % OPTION_COLORS.length;
                  const mainColor = OPTION_COLORS[colorIndex];
                  const shadowColor = OPTION_SHADOWS[colorIndex];
                  
                  // Alterna a inclinação para dar um ar descontraído (um pra cá, um pra lá)
                  const tilt = index % 2 === 0 ? '-3deg' : '4deg';

                  return (
                    <TouchableOpacity 
                      key={index} 
                      style={[
                        styles.optionButton,
                        { 
                          backgroundColor: mainColor,
                          borderBottomColor: shadowColor,
                          transform: [{ rotate: tilt }] // Aplica a rotação divertida
                        }
                      ]}
                      onPress={() => handleMultipleChoiceAnswer(option, parsedContent.correctAnswer!)}
                      activeOpacity={0.6}
                    >
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {mode === 'MATCHING' && parsedContent.matchingPairs && (
            <View style={styles.matchingGameContainer}>
              <Text style={styles.tipText}>👉 Clique em uma caixa de desenhos e depois no número correto!</Text>
              
              <View style={styles.matchingColumnsRow}>
                <View style={styles.matchingColumn}>
                  {parsedContent.matchingPairs.map((pair) => {
                    const IconComponent = LucideActivityIcons[pair.iconName];
                    const isCompleted = completedPairs.includes(pair.id);
                    const isSelected = selectedGroup?.id === pair.id;

                    return (
                      <TouchableOpacity
                        key={pair.id}
                        disabled={isCompleted}
                        style={[
                          styles.matchingGroupCard,
                          isSelected && styles.matchingGroupCardSelected,
                          isCompleted && styles.matchingCardCompleted
                        ]}
                        onPress={() => setSelectedGroup(pair)}
                      >
                        {isCompleted ? (
                          <Text style={styles.completedCheckText}>✅ Feito!</Text>
                        ) : (
                          <View style={styles.matchingIconsGrid}>
                            {Array.from({ length: pair.count }).map((_, i) => (
                              <IconComponent key={i} color={pair.iconColor} size={24} strokeWidth={2.5} />
                            ))}
                          </View>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.matchingColumn}>
                  {parsedContent.matchingPairs.map((pair) => {
                    const isNumberCompleted = parsedContent.matchingPairs?.some(
                      p => p.numberOption === pair.numberOption && completedPairs.includes(p.id)
                    );
                    const isSelected = selectedNumber === pair.numberOption;

                    return (
                      <TouchableOpacity
                        key={pair.id + '-num'}
                        disabled={isNumberCompleted}
                        style={[
                          styles.matchingNumberCard,
                          isSelected && styles.matchingNumberCardSelected,
                          isNumberCompleted && styles.matchingCardCompleted
                        ]}
                        onPress={() => setSelectedNumber(pair.numberOption)}
                      >
                        <Text style={[styles.matchingNumText, isNumberCompleted && { color: '#AAA' }]}>
                          {pair.numberOption}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          )}

        </View>
      </ScrollView>

      <FeedbackModal 
        visible={modalVisible}
        isSuccess={isSuccess}
        onStop={() => {
          setModalVisible(false);
          router.back();
        }}
        onAction={handleModalAction}
      />

      <SettingsModal 
        visible={isSettingsVisible} 
        onClose={() => setIsSettingsVisible(false)} 
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  actionButton: { backgroundColor: '#FFF', width: 45, height: 45, borderRadius: 23, justifyContent: 'center', alignItems: 'center', elevation: 4 },
  progressText: { fontSize: 18, fontWeight: '900', color: '#FFF' },
  scrollCardContainer: { flexGrow: 1, justifyContent: 'center', paddingBottom: 30 },
  
  mascotContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    marginBottom: -20, 
    zIndex: 10, 
    marginLeft: 15,
  },
  speechBubble: {
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 25,
    marginRight: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  speechText: {
    color: '#0094FF',
    fontWeight: '900',
    fontSize: 15,
  },
  speechBubbleTriangle: {
    position: 'absolute',
    right: -8,
    bottom: 12,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderTopColor: 'transparent',
    borderBottomWidth: 8,
    borderBottomColor: 'transparent',
    borderLeftWidth: 10,
    borderLeftColor: '#FFF',
  },
  avatarWrapper: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#FFF',
    padding: 3,
    elevation: 5,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    backgroundColor: 'transparent', 
  },

  card: { backgroundColor: '#FFF', borderRadius: 30, padding: 20, paddingTop: 35, elevation: 5, alignItems: 'center', borderWidth: 4, borderColor: '#FFD147' },
  questionText: { fontSize: 22, fontWeight: '900', color: '#0094FF', textAlign: 'center', marginBottom: 25, lineHeight: 30 },
  
  vectorObjectsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 12, backgroundColor: '#F2F9FF', width: '100%', padding: 15, borderRadius: 20, marginBottom: 25, borderWidth: 2, borderColor: '#E0F0FF' },
  iconWrapper: { backgroundColor: '#FFF', padding: 8, borderRadius: 12, elevation: 2, borderWidth: 2, borderColor: '#D0E8FF' },
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 18, width: '100%', marginTop: 10 },
  
  optionButton: { 
    minWidth: 90, 
    minHeight: 90, 
    borderRadius: 25, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 0, 
    borderBottomWidth: 8, // Cria o efeito 3D de "bloco de montar"
    elevation: 4,
  },
  
  optionText: { 
    fontSize: 34, // Letra um pouco maior
    fontWeight: '900', 
    color: '#FFF',
    // Sombreado no texto para ele "pular" da tela
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  
  matchingGameContainer: { width: '100%', marginTop: 5 },
  tipText: { fontSize: 13, fontWeight: '700', color: '#777', textAlign: 'center', marginBottom: 20 },
  matchingColumnsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 20 },
  matchingColumn: { flex: 1, flexDirection: 'column', gap: 15 },
  matchingGroupCard: { backgroundColor: '#F4F9FF', minHeight: 90, borderRadius: 20, borderWidth: 3, borderColor: '#BCD6FF', justifyContent: 'center', alignItems: 'center', padding: 10, elevation: 2 },
  matchingGroupCardSelected: { borderColor: '#00C3FF', backgroundColor: '#E1F5FE', borderWidth: 4 },
  matchingIconsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8 },
  matchingNumberCard: { backgroundColor: '#FFF', minHeight: 90, borderRadius: 20, borderWidth: 3, borderColor: '#FFD147', justifyContent: 'center', alignItems: 'center', elevation: 2 },
  matchingNumberCardSelected: { borderColor: '#FF9100', backgroundColor: '#FFF8E1', borderWidth: 4 },
  matchingCardCompleted: { backgroundColor: '#E8F5E9', borderColor: '#81C784', opacity: 0.8 },
  completedCheckText: { color: '#2E7D32', fontWeight: '900', fontSize: 15 },
  matchingNumText: { fontSize: 32, fontWeight: '900', color: '#0094FF' },
  
  errorText: { fontSize: 22, fontWeight: '900', color: '#FFF', textAlign: 'center', marginBottom: 10 },
  errorSubText: { fontSize: 15, fontWeight: '700', color: '#FFF', opacity: 0.9, textAlign: 'center' },
  backButton: { backgroundColor: '#FFF', width: 45, height: 45, borderRadius: 23, justifyContent: 'center', alignItems: 'center', elevation: 4 },
});