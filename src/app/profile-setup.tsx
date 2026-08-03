import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TextInput, Switch, 
  ScrollView, Alert, TouchableOpacity, Platform, Image 
} from 'react-native';
import { Button3D } from '@/components/ui/Button3D';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAuth } from '../contexts/AuthContext';
import { useAudio } from '../contexts/AudioContext'; 
import api from '../services/api';
import BottomNavBar from '../components/BottomNavBar';
import { getPastelColor } from '../constants/themeUtils';

export default function ProfileSetup() {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const { pauseMusic, playMusic } = useAudio(); 
  const router = useRouter();

  const [age, setAge] = useState('');
  const [level, setLevel] = useState(1);
  const [autismLevel, setAutismLevel] = useState(1);
  const [hyperfocus, setHyperfocus] = useState('');
  const [avatar, setAvatar] = useState('Formas Mágicas');
  const [themeColor, setThemeColor] = useState('#00C3FF'); 
  const [fontSize, setFontSize] = useState('MÉDIO');
  const [soundSensitivity, setSoundSensitivity] = useState(false);
  const [colorSensitivity, setColorSensitivity] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (profile) {
      setAge(String(profile.age));
      setLevel(profile.level);
      setAutismLevel(profile.autismLevel);
      setHyperfocus(profile.hyperfocus);
      setAvatar(profile.avatar);
      setThemeColor(profile.themeColor || '#00C3FF'); 
      setFontSize(profile.fontSize);
      setSoundSensitivity(profile.soundSensitivity);
      setColorSensitivity(profile.colorSensitivity);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!user) {
      Alert.alert('Erro', 'Usuário não autenticado.');
      return;
    }

    const parsedAge = parseInt(age, 10);
    if (isNaN(parsedAge) || parsedAge <= 0) {
      Alert.alert('Erro', 'Por favor, informe uma idade válida.');
      return;
    }

    if (!hyperfocus.trim()) {
      Alert.alert('Erro', 'Por favor, informe o hiperfoco da criança.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        userId: user.id,
        level,
        age: parsedAge,
        autismLevel,
        hyperfocus: hyperfocus.trim(),
        avatar,
        themeColor,
        fontSize,
        soundSensitivity,
        colorSensitivity,
      };

      if (profile) {
        await api.put(`/profiles/${profile.id}`, payload);
      } else {
        await api.post('/profiles', payload);
      }

      await refreshProfile();
      
      Alert.alert('Sucesso', 'Informações salvas! Agora, vamos escolher o seu herói!', [
        { text: 'Vamos lá!', onPress: () => router.replace('/hero-setup' as any) }
      ]);
    } catch (error: any) {
      console.error(error);
      Alert.alert('Erro', error.response?.data?.message || 'Ocorreu um erro ao salvar o perfil.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = async () => {
    if (profile) {
      router.replace('/dashboard' as any);
    } else {
      if (signOut) {
        await signOut();
      }
      router.replace('/' as any);
    }
  };

  const handleToggleSound = async (value: boolean) => {
    setSoundSensitivity(value);
    if (value) {
      if (pauseMusic) await pauseMusic();
      Alert.alert('Som Ajustado', 'A música e sons altos foram desativados para maior conforto sensorial. 🎧');
    } else {
      if (playMusic) await playMusic();
    }
  };

  const funColors = [
    '#00C3FF', '#FFD147', '#34C759', 
    '#FF3B30', '#FF2D55', '#AF52DE', 
    '#FF69B4', '#C8A2C8', '#8B4513'
  ];

  const activeBackgroundColor = colorSensitivity ? getPastelColor(themeColor) : themeColor;
  
  // 👇 Calculando a escala dinamicamente para o preview em tempo real
  const fontScale = fontSize === 'GRANDE' ? 1.25 : 1;

  return (
    <View style={[styles.container, { backgroundColor: activeBackgroundColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/logoVertical.png')} style={styles.logo} resizeMode="contain" />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            {/* Multiplicando os tamanhos de fonte base pelo fontScale */}
            <Text style={[styles.cardHeaderText, { fontSize: 16 * fontScale }]}>Vamos nos conhecer melhor?</Text>
          </View>

          <TextInput 
            style={[styles.blueInput, { fontSize: 16 * fontScale }]}
            placeholder="Qual a sua idade?"
            placeholderTextColor="rgba(255, 255, 255, 0.9)"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />

          <TextInput 
            style={[styles.blueInput, { fontSize: 16 * fontScale }]}
            placeholder="Qual o seu hiperfoco? (Ex: Dinossauros)"
            placeholderTextColor="rgba(255, 255, 255, 0.9)"
            value={hyperfocus}
            onChangeText={setHyperfocus}
          />

          <Text style={[styles.sectionTitle, { fontSize: 12 * fontScale }]}>NÍVEL INICIAL DE MATEMÁTICA</Text>
          <View style={styles.buttonGroup}>
            {[1, 2, 3].map((num) => (
              <TouchableOpacity key={num} style={[styles.ludicButton, level === num && styles.activeLudicButton]} onPress={() => setLevel(num)}>
                <Text style={[styles.ludicButtonText, level === num && styles.activeLudicText, { fontSize: 13 * fontScale }]}>Nível {num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { fontSize: 12 * fontScale }]}>NÍVEL DE SUPORTE (TEA)</Text>
          <View style={styles.buttonGroup}>
            {[1, 2, 3].map((num) => (
              <TouchableOpacity key={num} style={[styles.ludicButton, autismLevel === num && styles.activeLudicButton]} onPress={() => setAutismLevel(num)}>
                <Text style={[styles.ludicButtonText, autismLevel === num && styles.activeLudicText, { fontSize: 13 * fontScale }]}>Grau {num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.sectionTitleColor, { fontSize: 14 * fontScale }]}>QUAL COR VOCÊ MAIS GOSTA?</Text>
          <View style={styles.colorGrid}>
            {funColors.map((color) => {
              const displayColor = colorSensitivity ? getPastelColor(color) : color;
              return (
                <TouchableOpacity 
                  key={color} 
                  style={[styles.colorCircle, { backgroundColor: displayColor }, themeColor === color && styles.colorCircleActive]}
                  onPress={() => setThemeColor(color)}
                />
              )
            })}
          </View>

          <Text style={[styles.sectionTitle, { fontSize: 12 * fontScale }]}>TAMANHO DA FONTE</Text>
          <View style={styles.buttonGroup}>
            {['MÉDIO', 'GRANDE'].map((size) => (
              <TouchableOpacity key={size} style={[styles.ludicButton, fontSize === size && styles.activeLudicButton]} onPress={() => setFontSize(size)}>
                <Text style={[styles.ludicButtonText, fontSize === size && styles.activeLudicText, { fontSize: 13 * fontScale }]}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { fontSize: 14 * fontScale }]}>Sensibilidade a sons altos?</Text>
            <Switch 
              value={soundSensitivity} 
              onValueChange={handleToggleSound} 
              trackColor={{ false: '#E5E5EA', true: '#FF9F00' }} 
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { fontSize: 14 * fontScale }]}>Sensibilidade a cores fortes?</Text>
            <Switch 
              value={colorSensitivity} 
              onValueChange={setColorSensitivity} 
              trackColor={{ false: '#E5E5EA', true: '#FF9F00' }} 
            />
          </View>

          <View style={{ marginTop: 15 }}>
            <Button3D title="CONTINUAR" onPress={handleSave} isLoading={isSubmitting} />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleBack}>
          <Text style={[styles.logoutText, { color: activeBackgroundColor === '#FFD147' || activeBackgroundColor === '#FFF0B3' ? '#999' : '#FFF', fontSize: 14 * fontScale }]}>
            {profile ? 'Cancelar e Voltar' : 'Sair'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {profile && <BottomNavBar />}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === 'ios' ? 60 : 40, 
    paddingBottom: 110, 
    alignItems: 'center' 
  },
  logoContainer: { alignItems: 'center', marginBottom: 20 },
  logo: { width: 180, height: 120 },
  card: { width: '100%', backgroundColor: Colors.white, borderRadius: 25, borderWidth: 2, borderColor: '#FFD147', padding: 20, elevation: 3 },
  cardHeader: { backgroundColor: '#FF9F00', borderRadius: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 12, marginBottom: 25 },
  cardHeaderText: { color: '#FFF', fontWeight: '900' },
  iconPlusContainer: { backgroundColor: '#FFF', width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center', position: 'absolute', right: 15 },
  iconPlus: { color: '#FF9F00', fontSize: 20, fontWeight: 'bold', marginTop: -2 },
  blueInput: { backgroundColor: '#00C3FF', borderRadius: 30, padding: 15, paddingHorizontal: 25, color: '#FFF', fontWeight: 'bold', marginBottom: 15 },
  sectionTitle: { fontWeight: '900', color: '#00C3FF', marginTop: 10, marginBottom: 10, textAlign: 'center' },
  sectionTitleColor: { fontWeight: '900', color: '#0094FF', marginTop: 15, marginBottom: 15, textAlign: 'center' },
  buttonGroup: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, flexWrap: 'wrap', gap: 8 },
  ludicButton: { flex: 1, minWidth: '30%', backgroundColor: '#F0F8FF', borderWidth: 2, borderColor: '#00C3FF', borderRadius: 20, paddingVertical: 10, alignItems: 'center' },
  activeLudicButton: { backgroundColor: '#00C3FF' },
  ludicButtonText: { color: '#00C3FF', fontWeight: 'bold' },
  activeLudicText: { color: '#FFF' },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 15, marginBottom: 20 },
  colorCircle: { width: 40, height: 40, borderRadius: 20 },
  colorCircleActive: { borderWidth: 4, borderColor: '#333' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5, paddingHorizontal: 5 },
  switchLabel: { color: '#666', fontWeight: 'bold' },
  logoutButton: { marginTop: 20, alignItems: 'center' },
  logoutText: { fontWeight: 'bold', textDecorationLine: 'underline' }
});