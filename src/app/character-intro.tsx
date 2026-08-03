import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Image, Alert, Platform, ScrollView 
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 Proteção contra a barra de status/notch
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { ArrowLeft, Settings } from 'lucide-react-native';
import { Button3D } from '@/components/ui/Button3D';

// 👇 Nossas ferramentas de acessibilidade
import { getActiveThemeColor, getFontScale } from '../constants/themeUtils'; 

export default function CharacterIntro() {
  const { profile, refreshProfile } = useAuth();
  const router = useRouter();
  const { characterId } = useLocalSearchParams<{ characterId: string, category: string }>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 👇 Cores e escalas adaptativas
  const currentBgColor = getActiveThemeColor(profile);
  const fontScale = getFontScale(profile);
  const safeColorUpper = currentBgColor.toUpperCase();
  
  const isLightBg = 
    safeColorUpper === '#FFD147' || 
    safeColorUpper === '#FAFAFA' || 
    safeColorUpper === '#FFFFFF' || 
    safeColorUpper === '#FFF0B3';
    
  const dynamicTextColor = isLightBg ? '#333333' : '#FFFFFF';

  // 1. MAPEAMENTO DAS IMAGENS
  const characterImages: Record<string, any> = {
    'Senhor Quadrado': require('../../assets/senhorQuadrado 1.png'),
    'Senhor Triângulo': require('../../assets/senhorTriângulo 1.png'),
    'Senhor Círculo': require('../../assets/senhorCírculo 1.png'),
    'Senhor Octógono': require('../../assets/senhorOctógono 1.png'),
    'Senhora Retângulo': require('../../assets/senhoraRetângulo 1.png'),
    'Senhor Pentágono': require('../../assets/senhorpentagono 1.png'),
  };

  const characterInfo: Record<string, string> = {
    'Senhor Quadrado': 'Ele é corajoso, super divertido e vai te ajudar a vencer todos os desafios de matemática!',
    'Senhor Triângulo': 'Ele é muito veloz e adora desvendar mistérios geométricos pelo mapa!',
    'Senhor Círculo': 'Ele é super alegre, adora dar cambalhotas e sempre tem uma dica amiga!',
    'Senhor Octógono': 'Ele é firme, forte e protege seus amigos de qualquer resposta errada!',
    'Senhora Retângulo': 'Ela é inteligentíssima, organizada e adora criar pontes geométricas!',
    'Senhor Pentágono': 'Ele é curioso, adora explorar estrelas e contar histórias fascinantes!',
  };

  const handleStartJourney = async () => {
    if (!profile) return;
    setIsSubmitting(true);
    try {
      const payload = {
        userId: profile.userId,
        level: profile.level,
        age: profile.age,
        autismLevel: profile.autismLevel,
        hyperfocus: profile.hyperfocus,
        avatar: characterId, 
        themeColor: profile.themeColor,
        fontSize: profile.fontSize,
        soundSensitivity: profile.soundSensitivity,
        colorSensitivity: profile.colorSensitivity,
      };

      await api.put(`/profiles/${profile.id}`, payload);
      await refreshProfile();
      router.replace('/dashboard' as any);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não conseguimos carregar a sua jornada. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      {/* ScrollView adicionado para garantir que nada corte caso a fonte "GRANDE" seja escolhida */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft color="#FF9F00" size={24} strokeWidth={3} />
          </TouchableOpacity>
        </View>

        {/* Título adaptativo */}
        <Text style={[styles.welcomeText, { color: dynamicTextColor, fontSize: 18 * fontScale, lineHeight: 24 * fontScale }]}>
          Muito bem, deixe-me apresentá-los!
        </Text>

        <View style={styles.mainCard}>
          <View style={styles.imageContainer}>
            <Image 
              source={characterImages[characterId as string] || require('../../assets/logoVertical.png')} 
              style={styles.charImage} 
              resizeMode="contain" 
            />
          </View>

          {/* Textos com a escala fontScale aplicada */}
          <Text style={[styles.introText, { fontSize: 18 * fontScale }]}>
            Esse é o {characterId?.split(' ')[0]}
          </Text>
          
          <Text style={[styles.charName, { fontSize: 32 * fontScale }]}>
            {characterId}
          </Text>
          
          <Text style={[styles.description, { fontSize: 16 * fontScale, lineHeight: 22 * fontScale }]}>
            {characterInfo[characterId as string] || 'Ele está muito ansioso para começar essa aventura com você!'}
          </Text>

          <View style={{ width: '100%', marginTop: 10 }}>
            <Button3D title="INICIAR A JORNADA" onPress={handleStartJourney} isLoading={isSubmitting} />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingBottom: 40, // Espaço extra no fim do scroll
  },
  headerRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20 },
  backButton: { backgroundColor: '#FFF', width: 45, height: 45, borderRadius: 23, justifyContent: 'center', alignItems: 'center', elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3 },
  logoTop: { width: 120, height: 60 },
  gearButton: { width: 45, height: 45, justifyContent: 'center', alignItems: 'center' },
  welcomeText: { fontWeight: '900', textAlign: 'center', marginBottom: 20, paddingHorizontal: 20 },
  mainCard: { width: '100%', backgroundColor: '#FFF', borderRadius: 40, borderWidth: 4, borderColor: '#FFD147', padding: 25, alignItems: 'center', elevation: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8 },
  imageContainer: { width: '75%', aspectRatio: 1, marginBottom: 10 },
  charImage: { width: '100%', height: '100%' },
  introText: { fontWeight: 'bold', color: '#00C3FF', marginBottom: 5 },
  charName: { fontWeight: '900', color: '#0094FF', marginBottom: 15, textAlign: 'center' },
  description: { color: '#00C3FF', textAlign: 'center', fontWeight: 'bold', marginBottom: 25, paddingHorizontal: 10 },
});