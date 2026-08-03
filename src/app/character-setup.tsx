import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 Atualizado para evitar avisos de layout
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft, Settings } from "lucide-react-native";

// Importando a fonte global de dados e utilitários
import { CHARACTERS_DATA } from "../constants/charactersData"; 
import { getActiveThemeColor, getFontScale } from '../constants/themeUtils'; // 👈 Seus utilitários de acessibilidade

export default function CharacterSetup() {
  const { profile } = useAuth();
  const router = useRouter();
  const { category } = useLocalSearchParams<{ category: string }>();
  const [selectedCharacter, setSelectedCharacter] = useState<string>("");

  // 👇 Cores e Fontes dinâmicas vindas das preferências da criança
  const currentBgColor = getActiveThemeColor(profile);
  const fontScale = getFontScale(profile);
  const themeColor = profile?.themeColor || "#00C3FF";

  const safeColorUpper = currentBgColor.toUpperCase();
  const isLightBg = 
    safeColorUpper === "#FFD147" || 
    safeColorUpper === "#FAFAFA" || 
    safeColorUpper === "#FFFFFF" ||
    safeColorUpper === "#FFF0B3"; // Suporte para o tom pastel de amarelo
  const dynamicTextColor = isLightBg ? "#333333" : "#FFFFFF";

  // Usando os dados importados da categoria escolhida
  const currentCharacters = CHARACTERS_DATA[category || "Formas Mágicas"] || CHARACTERS_DATA["Formas Mágicas"];

  const handleNextStep = () => {
    if (!selectedCharacter) {
      Alert.alert("Escolha seu herói!", "Toque no personagem que irá te acompanhar!");
      return;
    }
    router.push({
      pathname: "/character-intro" as any,
      params: { characterId: selectedCharacter, category },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBgColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft color="#FF9F00" size={24} strokeWidth={3} />
          </TouchableOpacity>
          <Image source={require("../../assets/logoVertical.png")} style={styles.logoTop} resizeMode="contain" />
          <TouchableOpacity style={styles.gearButton}>
            <Settings color={dynamicTextColor} size={24} />
          </TouchableOpacity>
        </View>

        {/* SUBTÍTULO COM ESCALA */}
        <Text style={[styles.subTitle, { color: dynamicTextColor, fontSize: 16 * fontScale, lineHeight: 22 * fontScale }]}>
          Último passo antes de iniciar a jornada!
        </Text>

        {/* RIBBON */}
        <View style={styles.ribbonContainer}>
          <View style={styles.ribbon}>
            <Text style={[styles.ribbonText, { fontSize: 16 * fontScale }]}>ESCOLHA O SEU HERÓI!</Text>
          </View>
        </View>

        {/* CARD PRINCIPAL COM GRID DE PERSONAGENS */}
        <View style={styles.mainCard}>
          <View style={styles.grid}>
            {currentCharacters.map((char) => {
              const isSelected = selectedCharacter === char.id;
              return (
                <TouchableOpacity
                  key={char.id}
                  style={[styles.gridItem, isSelected && styles.gridItemActive]}
                  onPress={() => setSelectedCharacter(char.id)}
                >
                  {/* Container da imagem se adapta visualmente à cor escolhida no perfil */}
                  <View style={[
                    styles.imageWrapper, 
                    isSelected && { borderColor: themeColor, backgroundColor: `${themeColor}15`, borderWidth: 2, borderRadius: 20 }
                  ]}>
                    <Image source={char.image} style={styles.charImage} resizeMode="contain" />
                  </View>
                  
                  {/* Nome do personagem com escala de fonte */}
                  <Text style={[
                    styles.charName, 
                    isSelected && { color: themeColor, fontWeight: "900" },
                    { fontSize: 14 * fontScale }
                  ]}>
                    {char.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* BOTÃO DE CONFIRMAÇÃO DINÂMICO */}
          <TouchableOpacity
            style={[
              styles.confirmButton, 
              selectedCharacter ? { backgroundColor: themeColor, borderBottomColor: themeColor } : styles.disabledButton
            ]}
            onPress={handleNextStep}
            disabled={!selectedCharacter}
          >
            <Text style={[styles.confirmButtonText, { fontSize: 12 * fontScale }]}>
              ELE IRÁ TE ACOMPANHAR DURANTE A JORNADA!
            </Text>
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
  logoTop: { width: 120, height: 60 },
  gearButton: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  subTitle: {
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  ribbonContainer: { width: "100%", alignItems: "center", marginBottom: 20 },
  ribbon: {
    backgroundColor: "#FF9F00",
    paddingVertical: 12,
    paddingHorizontal: 40,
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
  gridItemActive: { transform: [{ scale: 1.02 }] },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1.1,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  charImage: { width: "90%", height: "90%" },
  charName: {
    fontWeight: "bold",
    color: "#00C3FF",
    textAlign: "center",
    marginTop: 5,
  },
  confirmButton: {
    width: "100%",
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 4,
    marginTop: 10,
  },
  disabledButton: { backgroundColor: "#A0E6FF", borderBottomColor: "#70C3E3" },
  confirmButtonText: {
    color: "#FFF",
    fontWeight: "900",
    textAlign: "center",
  },
});