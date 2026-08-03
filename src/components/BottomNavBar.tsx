import React from "react";
import { View, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { useRouter } from "expo-router";
import { TrendingUp, Home, BookOpen, User } from "lucide-react-native";
import { useAuth } from "../contexts/AuthContext";

export default function BottomNavBar() {
  const router = useRouter();
  const { profile } = useAuth();
  const themeColor = profile?.themeColor || "#00C3FF";

  return (
    <View style={styles.bottomNavBar}>
      {/* Botão 1: Progresso / Status */}
      <TouchableOpacity 
        style={[styles.navTab, { backgroundColor: themeColor }]}
        onPress={() => router.push("/progress-screen")} // Rota de exemplo
      >
        <TrendingUp color="#FFF" size={26} strokeWidth={2.5} />
      </TouchableOpacity>

      {/* Botão 2: Home / Dashboard */}
      <TouchableOpacity 
        style={[styles.navTab, styles.tabYellow]}
        onPress={() => router.push("/dashboard")} // Rota de exemplo
      >
        <Home color="#FFF" size={26} strokeWidth={2.5} />
      </TouchableOpacity>

      {/* Botão 3: Biblioteca / Histórias */}
      <TouchableOpacity 
        style={[styles.navTab, styles.tabGreen]}
        onPress={() => router.push("/numbers-journey")} // Rota de exemplo
      >
        <BookOpen color="#FFF" size={26} strokeWidth={2.5} />
      </TouchableOpacity>

      {/* Botão 4: Perfil do Usuário */}
      <TouchableOpacity 
        style={[styles.navTab, styles.tabOrange]}
        onPress={() => router.push("/profile-setup")} // Rota de exemplo
      >
        <User color="#FFF" size={26} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNavBar: { 
    position: "absolute", 
    bottom: 0, 
    left: 0, 
    right: 0, 
    height: Platform.OS === "ios" ? 85 : 65, 
    backgroundColor: "#FFF", 
    flexDirection: "row", 
    justifyContent: "space-around", 
    alignItems: "flex-start", 
    paddingTop: 10, 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    paddingHorizontal: 10,
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  navTab: { 
    width: 50, 
    height: 45, 
    borderRadius: 12, 
    justifyContent: "center", 
    alignItems: "center", 
    elevation: 2 
  }, 
  tabYellow: { backgroundColor: "#FFD147" }, 
  tabGreen: { backgroundColor: "#00E676" }, 
  tabOrange: { backgroundColor: "#FF9100" },
});