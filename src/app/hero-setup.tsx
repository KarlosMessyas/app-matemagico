import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 Adicionado para garantir a segurança da barra de status
import { useRouter } from "expo-router";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft } from "lucide-react-native";

// 👇 Importando os nossos utilitários mágicos de acessibilidade
import { getActiveThemeColor, getFontScale } from '../constants/themeUtils';

interface HeroOption {
  id: string;
  title: string;
  image: any;
}

export default function HeroSetup() {
  const { profile } = useAuth();
  const router = useRouter();
  const [selectedHero, setSelectedHero] = useState<string>("Formas Mágicas");

  // 👇 Cores e Fontes dinâmicas puxadas diretamente do perfil da criança
  const currentBgColor = getActiveThemeColor(profile);
  const fontScale = getFontScale(profile);

  // Mantendo a cor do botão com o tema original vibrante para dar destaque lúdico
  const themeColor = profile?.themeColor || "#00C3FF";

  const safeColorUpper = currentBgColor.toUpperCase();
  const isLightBg =
    safeColorUpper === "#FFD147" ||
    safeColorUpper === "#FAFAFA" ||
    safeColorUpper === "#FFFFFF" ||
    safeColorUpper === "#FFF0B3"; // Adicionado suporte para o pastel de amarelo
  const dynamicTextColor = isLightBg ? "#333333" : "#FFFFFF";

  const heroOptions: HeroOption[] = [
    {
      id: "Formas Mágicas",
      title: "Formas\nMágicas",
      image: require("../../assets/formasMagicas.png"),
    },
    {
      id: "Animais Divertidos",
      title: "Animais\nDivertidos",
      image: require("../../assets/animaisDivertidos.jpg"),
    },
    {
      id: "Heróis Fantásticos",
      title: "Heróis\nFantásticos",
      image: require("../../assets/heroisFantasticos.jpg"),
    },
    {
      id: "Transportes Encantados",
      title: "Transportes\nEncantados",
      image: require("../../assets/transportesEncantados.jpg"),
    },
    {
      id: "Dinossauros Amigos",
      title: "Dinossauros\nAmigos",
      image: require("../../assets/dinossaurosAmigos.jpg"),
    },
    {
      id: "Elementos Animados",
      title: "Elementos\nAnimados",
      image: require("../../assets/elementosMagicos.png"),
    },
  ];

  const handleConfirmHero = () => {
    if (!profile) {
      Alert.alert("Erro", "Perfil não encontrado.");
      return;
    }
    router.push({
      pathname: "/character-setup" as any,
      params: { category: selectedHero },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft color="#FF9F00" size={24} strokeWidth={3} />
          </TouchableOpacity>
        </View>

        {/* 👇 Aplicando fontScale no subtítulo */}
        <Text style={[styles.subTitle, { color: dynamicTextColor, fontSize: 16 * fontScale, lineHeight: 22 * fontScale }]}>
          Quase lá, vamos para um passo muito importante!
        </Text>

        <View style={styles.ribbonContainer}>
          <View style={styles.ribbon}>
            {/* 👇 Aplicando fontScale no título do Ribbon */}
            <Text style={[styles.ribbonText, { fontSize: 16 * fontScale }]}>QUAL O ESTILO DO SEU HERÓI?</Text>
          </View>
        </View>

        <View style={styles.mainCard}>
          <View style={styles.grid}>
            {heroOptions.map((hero) => {
              const isSelected = selectedHero === hero.id;
              return (
                <TouchableOpacity
                  key={hero.id}
                  style={[styles.gridItem, isSelected && styles.gridItemActive]}
                  onPress={() => setSelectedHero(hero.id)}
                >
                  <View
                    style={[
                      styles.imageWrapper,
                      isSelected && { borderColor: themeColor, backgroundColor: `${themeColor}15`, borderWidth: 3 }, // Efeito translúcido com a cor do tema
                    ]}
                  >
                    <Image
                      source={hero.image}
                      style={styles.heroImage}
                      resizeMode="contain"
                    />
                  </View>
                  
                  {/* 👇 Aplicando fontScale nos títulos dos cards */}
                  <Text
                    style={[
                      styles.heroTitle,
                      isSelected && { color: themeColor, fontWeight: "900" },
                      { fontSize: 13 * fontScale, lineHeight: 16 * fontScale }
                    ]}
                  >
                    {hero.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* 👇 Botão de confirmação respeitando a cor do tema e o tamanho de fonte */}
          <TouchableOpacity
            style={[styles.confirmButton, { backgroundColor: themeColor, borderBottomColor: themeColor }]}
            onPress={handleConfirmHero}
          >
            <Text style={[styles.confirmButtonText, { fontSize: 16 * fontScale }]}>PENSE COM CARINHO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  headerRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },
  backButton: {
    backgroundColor: "#FFF",
    width: 45,
    height: 45,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  subTitle: {
    fontWeight: "bold",
    textAlign: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  ribbonContainer: { width: "100%", alignItems: "center", marginBottom: 20 },
  ribbon: {
    backgroundColor: "#FF9F00",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 15,
    borderBottomWidth: 4,
    borderBottomColor: "#CC7A00",
  },
  ribbonText: {
    color: "#FFF",
    fontWeight: "900",
    textAlign: "center",
  },
  mainCard: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 30,
    padding: 20,
    borderWidth: 3,
    borderColor: "#FFD147",
    alignItems: "center",
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 5,
  },
  gridItem: { width: "48%", alignItems: "center", marginBottom: 15 },
  gridItemActive: { transform: [{ scale: 1.03 }] },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#FFF",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FFD147",
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: { width: "100%", height: "100%" },
  heroTitle: {
    fontWeight: "bold",
    color: "#00C3FF",
    textAlign: "center",
    marginTop: 8,
  },
  confirmButton: {
    width: "100%",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 4,
    marginTop: 10,
  },
  confirmButtonText: {
    color: "#FFF",
    fontWeight: "900",
    letterSpacing: 0.5,
  },
});