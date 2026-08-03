import React, { useState } from "react"; 
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from "expo-router";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft, Plus, Settings } from "lucide-react-native"; 
import BottomNavBar from "../components/BottomNavBar";
import SettingsModal from "../components/SettingsModal";

// 👇 Importando utilitários de cor e de tamanho de fonte
import { getActiveThemeColor, getFontScale } from '../constants/themeUtils'; 

export default function NumbersJourneyMenu() {
  const { profile } = useAuth();
  const router = useRouter();
  
  // Cores dinâmicas
  const themeColor = profile?.themeColor || "#00C3FF";
  const currentBgColor = getActiveThemeColor(profile);
  const fontScale = getFontScale(profile); // 👈 Puxando a escala da fonte

  // Cálculo de contraste para os ícones no cabeçalho
  const safeColorUpper = currentBgColor.toUpperCase();
  const isLightBg =
    safeColorUpper === "#FFD147" ||
    safeColorUpper === "#FAFAFA" ||
    safeColorUpper === "#FFFFFF" ||
    safeColorUpper === "#FFF0B3";
  const dynamicTextColor = isLightBg ? "#333333" : "#FFFFFF";

  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const missions = [
    {
      id: "contagem",
      title: "MISSÕES DE CONTAGEM",
      image: require("../../assets/missoes/contagem.jpg"), 
      type: "COUNTING", 
    },
    {
      id: "operacoes",
      title: "MISSÕES DE OPERAÇÕES",
      image: require("../../assets/missoes/operacoes.jpg"), 
      type: "OPERATIONS", 
    },
    {
      id: "sequencia",
      title: "MISSÕES DE SEQUÊNCIA",
      image: require("../../assets/missoes/sequencia.png"), 
      type: "SEQUENCE", 
    },
    {
      id: "comparacao",
      title: "MISSÕES DE COMPARAÇÃO",
      image: require("../../assets/missoes/comparacao.jpg"), 
      type: "COMPARISON", 
    }
  ];

  const handlePlayMission = (missionType: string) => {
    router.push({
      pathname: "/play-mission" as any,
      params: { type: missionType }
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: currentBgColor }]}>
      
      <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.yellowCircleButton} onPress={() => router.back()}>
            <ArrowLeft color="#FFF" size={24} strokeWidth={4} />
          </TouchableOpacity>
          <View style={[styles.capsuleTitle, { backgroundColor: themeColor }]}>
            {/* 👇 Fonte adaptativa no título */}
            <Text style={[styles.capsuleText, { fontSize: 16 * fontScale }]}>
              JORNADA DOS NÚMEROS
            </Text>
          </View>
          
          <TouchableOpacity style={styles.gearButton} onPress={() => setIsSettingsVisible(true)}>
            {/* 👇 Cor do ícone adaptativa para não sumir no fundo claro */}
            <Settings color={dynamicTextColor} size={28} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {missions.map((mission, index) => (
            <View key={mission.id} style={[styles.journeyCard, index === 0 && styles.firstCardSpacing]}>
              <View style={[styles.cardRibbon, { backgroundColor: themeColor }]}>
                {/* 👇 Fonte adaptativa na fita */}
                <Text style={[styles.cardRibbonText, { fontSize: 15 * fontScale }]}>
                  {mission.title}
                </Text>
                <View style={styles.plusCircle}>
                  <Plus color={themeColor} size={14} strokeWidth={4} />
                </View>
              </View>
              <View style={styles.illustrationContainer}>
                <Image source={mission.image} style={styles.illustrationImage} resizeMode="contain" />
              </View>
              <TouchableOpacity
                style={[styles.playButton, { backgroundColor: themeColor, borderBottomColor: themeColor }]}
                onPress={() => handlePlayMission(mission.type)}
                activeOpacity={0.8}
              >
                {/* 👇 Fonte adaptativa no botão */}
                <Text style={[styles.playButtonText, { fontSize: 16 * fontScale }]}>INICIAR MISSÃO</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <BottomNavBar />

        <SettingsModal 
          visible={isSettingsVisible} 
          onClose={() => setIsSettingsVisible(false)} 
        />

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, 
  headerRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === "android" ? 40 : 10, 
    marginBottom: 15 
  },
  yellowCircleButton: { 
    backgroundColor: "#FFD147", 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    justifyContent: "center", 
    alignItems: "center", 
    borderWidth: 2, 
    borderColor: "#FFF", 
    elevation: 4 
  },
  capsuleTitle: { 
    paddingVertical: 8, 
    paddingHorizontal: 20, 
    borderRadius: 12, 
    borderWidth: 3, 
    borderColor: "#FFF", 
    justifyContent: "center", 
    alignItems: "center" 
  },
  capsuleText: { 
    color: "#FFF", 
    fontWeight: "900", 
    letterSpacing: 0.5 
  },
  gearButton: { 
    width: 44, 
    height: 44, 
    justifyContent: "center", 
    alignItems: "center" 
  }, 
  scrollContent: { 
    paddingHorizontal: 25, 
    paddingBottom: 110, 
    alignItems: "center" 
  }, 
  firstCardSpacing: { marginTop: 15 },
  journeyCard: { 
    width: "100%", 
    backgroundColor: "#FFF", 
    borderRadius: 35, 
    borderWidth: 4, 
    borderColor: "#FFD147", 
    padding: 16, 
    alignItems: "center", 
    marginBottom: 35, 
    elevation: 6 
  },
  cardRibbon: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    width: "100%", 
    paddingVertical: 10, 
    paddingHorizontal: 16, 
    borderRadius: 14, 
    marginBottom: 15 
  },
  cardRibbonText: { 
    color: "#FFF", 
    fontWeight: "900", 
    letterSpacing: 0.3 
  }, 
  plusCircle: { 
    backgroundColor: "#FFF", 
    width: 20, 
    height: 20, 
    borderRadius: 10, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  illustrationContainer: { 
    width: "100%", 
    height: 130, 
    backgroundColor: "#FFF", 
    borderRadius: 16, 
    borderWidth: 3, 
    borderColor: "#FFD147", 
    justifyContent: "center", 
    alignItems: "center", 
    overflow: "hidden", 
    marginBottom: 15 
  },
  illustrationImage: { width: "95%", height: "95%" },
  playButton: { 
    width: "65%", 
    paddingVertical: 10, 
    borderRadius: 20, 
    alignItems: "center", 
    justifyContent: "center", 
    borderBottomWidth: 5 
  }, 
  playButtonText: { 
    color: "#FFF", 
    fontWeight: "900", 
    letterSpacing: 0.5 
  },
});