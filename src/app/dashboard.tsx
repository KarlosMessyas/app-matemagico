import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 Usando a versão segura para o layout
import { useRouter } from "expo-router";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft, Settings, Plus } from "lucide-react-native";
import BottomNavBar from "../components/BottomNavBar"; 
import SettingsModal from "../components/SettingsModal";

// 👇 Utilitários mágicos de acessibilidade
import { getActiveThemeColor, getFontScale } from '../constants/themeUtils';

interface JourneyItem {
  id: string;
  title: string;
  image: any;
  route: string;
}

export default function Dashboard() {
  const { profile, signOut } = useAuth();
  const router = useRouter();

  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  // 👇 Cores e Fontes dinâmicas puxadas diretamente do perfil
  const currentBgColor = getActiveThemeColor(profile);
  const fontScale = getFontScale(profile);
  const themeColor = profile?.themeColor || "#00C3FF"; // A cor vibrante para botões e fitas

  const safeColorUpper = currentBgColor.toUpperCase();
  const isLightBg =
    safeColorUpper === "#FFD147" ||
    safeColorUpper === "#FAFAFA" ||
    safeColorUpper === "#FFFFFF" ||
    safeColorUpper === "#FFF0B3";
  const dynamicTextColor = isLightBg ? "#333333" : "#FFFFFF"; // Contraste inteligente para o fundo

  const journeys: JourneyItem[] = [
    {
      id: "numeros",
      title: "JORNADA DOS NÚMEROS",
      image: require("../../assets/numeros.jpg"), 
      route: "/numbers-journey", 
    },
    {
      id: "formas",
      title: "JORNADA DAS FORMAS",
      image: require("../../assets/formas.jpg"), 
      route: "/shapes-journey",
    },
    {
      id: "aritmetica",
      title: "JORNADA DA ARITMÉTICA",
      image: require("../../assets/simbolos.png"), 
      route: "/arithmetic-journey",
    },
  ];

  const handleExitDashboard = () => {
    Alert.alert("Sair do Jogo?", "Você quer deslogar e voltar para a tela inicial?", [
      { text: "Continuar Jogando", style: "cancel" },
      { text: "Sim, Sair", onPress: async () => { if (signOut) await signOut(); router.replace("/" as any); } },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.yellowCircleButton} onPress={handleExitDashboard}>
          <ArrowLeft color="#FFF" size={24} strokeWidth={4} />
        </TouchableOpacity>

        <View style={[styles.capsuleTitle, { backgroundColor: themeColor }]}>
          {/* 👇 Fonte adaptativa no título */}
          <Text style={[styles.capsuleText, { fontSize: 16 * fontScale }]}>
            ESCOLHA SUA JORNADA
          </Text>
        </View>
        
        <TouchableOpacity style={styles.gearButton} onPress={() => setIsSettingsVisible(true)}>
          {/* 👇 Ícone de engrenagem respeitando o contraste com o fundo */}
          <Settings color={dynamicTextColor} size={28} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {journeys.map((journey, index) => {
          const isFirstCard = index === 0;
          return (
            <View key={journey.id} style={[styles.journeyCard, isFirstCard && styles.firstCardSpacing]}>
              <View style={[styles.cardRibbon, { backgroundColor: themeColor }]}>
                {/* 👇 Fonte adaptativa no título da jornada */}
                <Text style={[styles.cardRibbonText, { fontSize: 15 * fontScale }]}>
                  {journey.title}
                </Text>
                <View style={styles.plusCircle}>
                  <Plus color={themeColor} size={14} strokeWidth={4} />
                </View>
              </View>

              <View style={styles.illustrationContainer}>
                <Image source={journey.image} style={styles.illustrationImage} resizeMode="contain" />
              </View>

              <TouchableOpacity
                style={[styles.playButton, { backgroundColor: themeColor, borderBottomColor: themeColor }]}
                onPress={() => router.push(journey.route as any)}
                activeOpacity={0.8}
              >
                {/* 👇 Fonte adaptativa no botão */}
                <Text style={[styles.playButtonText, { fontSize: 18 * fontScale }]}>EXPLORAR</Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>

      {/* Menu Inferior */}
      <BottomNavBar />

      {/* Modal de Configurações */}
      <SettingsModal 
        visible={isSettingsVisible} 
        onClose={() => setIsSettingsVisible(false)} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, 
  headerRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === "android" ? 20 : 10, 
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
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3
  },
  capsuleTitle: { 
    paddingVertical: 8, 
    paddingHorizontal: 20, 
    borderRadius: 12, 
    borderWidth: 3, 
    borderColor: "#FFF", 
    justifyContent: "center", 
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2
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
    paddingBottom: 100, // Espaço para não encavalar no BottomNavBar
    alignItems: "center" 
  }, 
  firstCardSpacing: { marginTop: 35 },
  journeyCard: { 
    width: "100%", 
    backgroundColor: "#FFF", 
    borderRadius: 35, 
    borderWidth: 4, 
    borderColor: "#FFD147", 
    padding: 16, 
    alignItems: "center", 
    marginBottom: 35, 
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5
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