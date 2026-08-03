import React, { useState, useEffect, useRef } from 'react'; 
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // 👈 Atualizado para evitar o aviso
import { Home, Settings, PlusCircle, Square, Star } from 'lucide-react-native';
import { PieChart } from 'react-native-gifted-charts';
import { useAuth } from '../contexts/AuthContext';

import BottomNavBar from '../components/BottomNavBar'; 
import SettingsModal from '../components/SettingsModal'; 

// 👇 Importando a função global para pegar a imagem do herói e a cor
import { getCharacterImageById } from '../constants/charactersData'; 
import { getActiveThemeColor } from '../constants/themeUtils'; // 👈 Importação da cor dinâmica

export default function ProgressScreen() {
  const { progress, profile } = useAuth(); 
  
  // 👇 Pegando a cor dinâmica baseada no perfil
  const currentBgColor = getActiveThemeColor(profile);
  
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  // 🦸‍♂️ Buscando o herói
  const selectedHeroKey = profile?.avatar;
  const heroSource = getCharacterImageById(selectedHeroKey);

  // 🎈 Animação flutuante para o mascote
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -6, duration: 1500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1500, useNativeDriver: true })
      ])
    ).start();
  }, [floatAnim]);

  // 1. Somar todos os acertos e todas as jogadas de todas as categorias
  const totalCorrect = 
    progress.stats.COUNTING.correct + 
    progress.stats.OPERATIONS.correct + 
    progress.stats.SEQUENCE.correct + 
    progress.stats.COMPARISON.correct +
    (progress.stats.SHAPES?.correct || 0);

  const totalPlayed = 
    progress.stats.COUNTING.played + 
    progress.stats.OPERATIONS.played + 
    progress.stats.SEQUENCE.played + 
    progress.stats.COMPARISON.played +
    (progress.stats.SHAPES?.played || 0);

  // 2. Calcular os erros totais
  const totalErrors = Math.max(0, totalPlayed - totalCorrect);

  // 3. Calcular as porcentagens reais
  const porcentagemAcertos = totalPlayed > 0 ? Math.round((totalCorrect / totalPlayed) * 100) : 0;
  const porcentagemErros = totalPlayed > 0 ? Math.round((totalErrors / totalPlayed) * 100) : 0;

  // 4. Se a criança ainda não jogou nada, colocamos um dado fantasma cinza para o gráfico não quebrar
  const pieData = totalPlayed === 0 
    ? [{ value: 1, color: '#E0E0E0' }] 
    : [
        { value: totalCorrect, color: '#4CAF50' }, // Verde (Conseguimos)
        { value: totalErrors, color: '#FFCA28' },  // Amarelo (Vamos melhorar)
      ];

  return (
    // 👇 Aplicando a cor dinâmica no container principal
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PROGRESSO</Text>
        <TouchableOpacity style={styles.iconButton} onPress={() => setIsSettingsVisible(true)}>
          <Settings color="#FFF" size={28} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SUBTITLE BUTTON */}
        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitleText}>SEU PROGRESSO</Text>
        </View>

        {/* CARD DE ESTRELAS E NÍVEL */}
        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15}}>
          <View style={[styles.subtitleContainer, {flex: 1, marginRight: 10, backgroundColor: '#FFCA28'}]}>
             <Text style={styles.subtitleText}>⭐ {progress.stars} Estrelas</Text>
          </View>
          <View style={[styles.subtitleContainer, {flex: 1, marginLeft: 10, backgroundColor: '#FF9800'}]}>
             <Text style={styles.subtitleText}>🚀 Nível {profile?.level || 1}</Text>
          </View>
        </View>

        {/* CARD PRINCIPAL */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>JORNADA DOS NÚMEROS</Text>
            <TouchableOpacity>
              <PlusCircle color="#FFF" size={24} fill="#2196F3" />
            </TouchableOpacity>
          </View>

          {/* MASCOTE ANIMADO COM BALÃO DE FALA */}
          <Animated.View style={[styles.mascotContainer, { transform: [{ translateY: floatAnim }] }]}>
            <View style={styles.avatarWrapper}>
              {heroSource ? (
                <Image source={heroSource} style={styles.avatarImage} resizeMode="contain" />
              ) : (
                <View style={[styles.avatarImage, { backgroundColor: '#FFD147', justifyContent: 'center', alignItems: 'center' }]}>
                  <Star color="#FFF" size={32} fill="#FFF" />
                </View>
              )}
            </View>

            <View style={styles.speechBubble}>
              <View style={styles.speechBubbleTriangle} />
              <Text style={styles.mascotText}>Vamos ver como{"\n"}estamos?</Text>
            </View>
          </Animated.View>

          {/* GRÁFICO DE ROSCA */}
          <View style={styles.chartContainer}>
            <PieChart
              donut
              innerRadius={60}
              radius={90}
              data={pieData}
              centerLabelComponent={() => {
                return (
                  <View style={{justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={{fontSize: 22, color: '#333', fontWeight: 'bold'}}>
                      {totalPlayed}
                    </Text>
                    <Text style={{fontSize: 12, color: '#777'}}>Missões</Text>
                  </View>
                );
              }}
            />
            {/* Rótulos flutuantes ocultados se não houver jogadas */}
            {totalPlayed > 0 && (
              <>
                <Text style={styles.labelSuccess}>Conseguimos{"\n"}{porcentagemAcertos}%</Text>
                <Text style={styles.labelWarning}>Precisamos{"\n"}melhorar{"\n"}{porcentagemErros}%</Text>
              </>
            )}
          </View>

          {/* LEGENDA */}
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <Square color="#4CAF50" fill="#4CAF50" size={20} />
              <Text style={styles.legendText}>
                {String(totalCorrect).padStart(2, '0')} - Conseguimos
              </Text>
            </View>
            <View style={styles.legendItem}>
              <Square color="#FFCA28" fill="#FFCA28" size={20} />
              <Text style={styles.legendText}>
                {String(totalErrors).padStart(2, '0')} - Vamos melhorar
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>

      <BottomNavBar />

      <SettingsModal 
        visible={isSettingsVisible} 
        onClose={() => setIsSettingsVisible(false)} 
      />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // A cor de fundo fixa foi removida daqui, pois agora é injetada dinamicamente via style array no componente
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  iconButton: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100, 
  },
  subtitleContainer: {
    backgroundColor: '#1E88E5',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    marginVertical: 15,
  },
  subtitleText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    margin: -20, 
    marginBottom: 20,
    padding: 15,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mascotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  avatarWrapper: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#FFF',
    padding: 3,
    elevation: 4,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    backgroundColor: 'transparent',
  },
  speechBubble: {
    backgroundColor: '#F2F9FF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E0F0FF',
    position: 'relative',
  },
  speechBubbleTriangle: {
    position: 'absolute',
    left: -10,
    top: 20,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderTopColor: 'transparent',
    borderBottomWidth: 8,
    borderBottomColor: 'transparent',
    borderRightWidth: 10,
    borderRightColor: '#E0F0FF',
  },
  mascotText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0094FF',
    textAlign: 'center',
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 20,
    position: 'relative',
  },
  labelSuccess: {
    position: 'absolute',
    right: 0,
    top: 40,
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '700',
  },
  labelWarning: {
    position: 'absolute',
    left: 0,
    bottom: 20,
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '700',
  },
  legendContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  }
});