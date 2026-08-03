import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Play } from 'lucide-react-native';
import { useAuth } from '../contexts/AuthContext';
import { getActiveThemeColor } from '../constants/themeUtils';

export default function ShapesJourney() {
  const router = useRouter();
  const { profile } = useAuth();
  
  // Vai buscar a cor de fundo favorita da criança
  const currentBgColor = getActiveThemeColor(profile);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color="#0094FF" size={28} strokeWidth={3} />
        </TouchableOpacity>
      </View>

      {/* CONTEÚDO CENTRAL */}
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Image 
            source={require('../../assets/formas.jpg')} 
            style={styles.journeyImage} 
            resizeMode="contain" 
          />
        </View>

        <Text style={styles.title}>Mundo das Formas</Text>
        <Text style={styles.subtitle}>
          Vamos descobrir os quadrados, círculos e triângulos mágicos!
        </Text>

        {/* BOTÃO JOGAR (AQUI ESTÁ A MAGIA: Envia para o PlayMission com type = SHAPES) */}
        <TouchableOpacity 
          style={styles.playButton} 
          activeOpacity={0.8}
          onPress={() => router.push({ pathname: '/play-mission', params: { type: 'SHAPES' } } as any)}
        >
          <Play color="#FFF" size={32} fill="#FFF" style={styles.playIcon} />
          <Text style={styles.playButtonText}>COMEÇAR AVENTURA</Text>
        </TouchableOpacity>
      </View>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 10 },
  backButton: { backgroundColor: '#FFF', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 4 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30, paddingBottom: 50 },
  iconContainer: { width: 220, height: 220, backgroundColor: '#FFF', borderRadius: 110, justifyContent: 'center', alignItems: 'center', marginBottom: 30, borderWidth: 6, borderColor: '#FFD147', elevation: 10, overflow: 'hidden' },
  journeyImage: { width: '80%', height: '80%' },
  title: { fontSize: 32, fontWeight: '900', color: '#FFF', textAlign: 'center', marginBottom: 10, textShadowColor: 'rgba(0,0,0,0.2)', textShadowOffset: { width: 1, height: 2 }, textShadowRadius: 3 },
  subtitle: { fontSize: 18, color: '#FFF', textAlign: 'center', marginBottom: 40, fontWeight: '600', opacity: 0.9, lineHeight: 24 },
  playButton: { backgroundColor: '#FFD147', flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 35, borderRadius: 35, borderWidth: 3, borderColor: '#FFF', borderBottomWidth: 8, borderBottomColor: '#DDAA11', elevation: 5 },
  playIcon: { marginRight: 10 },
  playButtonText: { color: '#FFF', fontSize: 20, fontWeight: '900', letterSpacing: 1 },
});